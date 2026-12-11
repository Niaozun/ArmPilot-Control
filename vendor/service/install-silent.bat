@echo off
rem Silently install JxbService (called elevated by ArmPilot Control).
rem %~dp0 = this file's directory (resources\service in packaged builds).
cd /d "%~dp0"
set IU=C:\Windows\Microsoft.NET\Framework\v4.0.30319\InstallUtil.exe

rem Remove a previous registration first (error if never installed is fine).
"%IU%" /u "%~dp0WindowsService1.exe"

"%IU%" "%~dp0WindowsService1.exe"
if errorlevel 1 exit /b 10

sc failure JxbService reset= 0 actions= restart/5

net start JxbService
exit /b %ERRORLEVEL%
