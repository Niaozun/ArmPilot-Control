/**
 * bezier.js — port of the original `bezierTrajectory` class from me.py (PyInstaller/Python 3.10).
 * Generates human-like swipe trajectories built on n-order Bernstein polynomials
 * with random control points, plus velocity profiles (uniform / slow-fast / fast-slow / slow-fast-slow).
 */
'use strict';

function factorial(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

/** Python-style round-half-to-even with `digits` decimals. */
function pround(v, digits = 0) {
  const m = Math.pow(10, digits);
  const x = v * m;
  const fl = Math.floor(x);
  const diff = x - fl;
  let r;
  if (diff > 0.5) r = fl + 1;
  else if (diff < 0.5) r = fl;
  else r = fl % 2 === 0 ? fl : fl + 1;
  return r / m;
}

class bezierTrajectory {
  /**
   * Bernstein polynomial through `dataTrajectory` control points, evaluated by x.
   * Returns y = f(x). Mirrors me.py `_bztsg`.
   */
  _bztsg(dataTrajectory) {
    const n = dataTrajectory.length;
    const x0 = dataTrajectory[0][0];
    const xn = dataTrajectory[n - 1][0];
    const facts = new Array(n);
    for (let i = 0; i < n; i++) facts[i] = factorial(i);
    return (x) => {
      const denominator = xn - x0;
      const t = denominator === 0 ? 0 : (x - x0) / denominator;
      let y = 0;
      for (let s = 0; s < n; s++) {
        const coeff = facts[n - 1] / (facts[s] * facts[n - 1 - s]);
        y += dataTrajectory[s][1] * coeff * Math.pow(t, s) * Math.pow(1 - t, n - 1 - s);
      }
      return y;
    };
  }

  /**
   * Velocity profile: maps index space onto [x0, x1] following the requested `type`.
   * 0 = uniform, 1 = slow->fast, 2 = fast->slow, 3 = slow->fast->slow. Mirrors `_type`.
   */
  _type(type, x, numberList) {
    const numberListre = [];
    const pin = (x[1] - x[0]) / numberList;
    if (type === 0) {
      for (let i = 0; i < numberList; i++) numberListre.push(i * pin);
      if (pin >= 0) numberListre.reverse();
    } else if (type === 1) {
      for (let i = 0; i < numberList; i++) numberListre.push(1 * Math.pow(i * pin, 2));
      numberListre.reverse();
    } else if (type === 2) {
      for (let i = 0; i < numberList; i++) numberListre.push(1 * Math.pow(i * pin - x[1], 2));
    } else if (type === 3) {
      const dataTrajectory = [
        [0, 0],
        [(x[1] - x[0]) * 0.8, (x[1] - x[0]) * 0.6],
        [x[1] - x[0], 0],
      ];
      const fun = this._bztsg(dataTrajectory);
      numberListre.push(0);
      for (let i = 1; i < numberList; i++) {
        numberListre.push(fun(i * pin) + numberListre[numberListre.length - 1]);
      }
      if (pin >= 0) numberListre.reverse();
    }
    const mx = Math.max(...numberListre);
    const arr = numberListre.map((v) => Math.abs(v - mx));
    const minVal = Math.min(...arr);
    const maxVal = Math.max(...arr);
    const denominator = maxVal - minVal;
    let biaoNumberList;
    if (denominator === 0) {
      biaoNumberList = arr.map(() => x[0]);
    } else {
      biaoNumberList = arr.map((v) => ((v - minVal) / denominator) * (x[1] - x[0]) + x[0]);
    }
    if (biaoNumberList.length > 0) {
      biaoNumberList[0] = x[0];
      biaoNumberList[biaoNumberList.length - 1] = x[1];
    }
    return biaoNumberList;
  }

  /**
   * Build an n-order curve between start and end with `le`-1 random control points,
   * vertically offset from the straight line by ±deviation (alternating every 2 points).
   * Mirrors `simulation`.
   */
  simulation(start, end, le, deviation, bias = 0.5) {
    start = [start[0], start[1]];
    end = [end[0], end[1]];
    const cbb = [];
    if (le !== 1) {
      const e = (1 - bias) / (le - 1);
      for (let i = 0; i < le - 1; i++) cbb.push([bias + e * i, bias + e * (i + 1)]);
    }
    const dataTrajectoryList = [start];
    let t = Math.random() < 0.5 ? -1 : 1;
    let w = 0;
    for (const i of cbb) {
      const px1 = start[0] + (end[0] - start[0]) * (Math.random() * (i[1] - i[0]) + i[0]);
      const p = [px1, this._bztsg([start, end])(px1) + t * deviation];
      dataTrajectoryList.push(p);
      w += 1;
      if (w >= 2) {
        w = 0;
        t = -1 * t;
      }
    }
    dataTrajectoryList.push(end);
    return { equation: this._bztsg(dataTrajectoryList), P: dataTrajectoryList };
  }

  /**
   * Full trajectory: `numberList` points between start and end following the velocity
   * profile, optionally oscillating around the end point `cbb` times within `yhh` mm.
   * Mirrors `trackArray`.
   */
  trackArray(start, end, numberList, le, deviation, bias, type, cbb, yhh = 10) {
    const s = [];
    const sim = this.simulation(start, end, le, deviation, bias);
    const w = sim.P;
    const fun = sim.equation;
    if (cbb !== 0) {
      const numberListOfcbb = Math.round((numberList * 0.2) / (cbb + 1));
      numberList -= numberListOfcbb * (cbb + 1);
      const xTrackArray = this._type(type, [start[0], end[0]], numberList);
      for (const i of xTrackArray) s.push([i, fun(i)]);
      const dq = yhh / cbb;
      let kg = 0;
      let ends = [end[0], end[1]];
      const slope = (end[1] - start[1]) / (end[0] - start[0]);
      const intercept = end[1] - slope * end[0];
      for (let i = 0; i < cbb; i++) {
        let d;
        if (kg === 0) {
          d = [end[0] + (yhh - dq * i), slope * (end[0] + (yhh - dq * i)) + intercept];
          kg = 1;
        } else {
          d = [end[0] - yhh - dq * i, slope * (end[0] - yhh - dq * i) + intercept];
          kg = 0;
        }
        const y = this.trackArray(ends, d, numberListOfcbb, 2, 0, 0.5, 0, 0, 10);
        s.push(...y.trackArray);
        ends = d;
      }
      const y2 = this.trackArray(ends, end, numberListOfcbb, 2, 0, 0.5, 0, 0, 10);
      s.push(...y2.trackArray);
    } else {
      const xTrackArray = this._type(type, [start[0], end[0]], numberList);
      for (const i of xTrackArray) s.push([i, fun(i)]);
    }
    return { trackArray: s, P: w };
  }
}

module.exports = { bezierTrajectory, pround };
