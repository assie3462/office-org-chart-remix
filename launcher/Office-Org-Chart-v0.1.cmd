@echo off
setlocal
title Office Org Chart (v0.1.0.0)
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%EDGE%" (
  start "" "%EDGE%" --app="https://ais-dev-up42rixa2twsitqytut7rc-359012237906.asia-east1.run.app"
) else if exist "%CHROME%" (
  start "" "%CHROME%" --app="https://ais-dev-up42rixa2twsitqytut7rc-359012237906.asia-east1.run.app"
) else (
  start "" "https://ais-dev-up42rixa2twsitqytut7rc-359012237906.asia-east1.run.app"
)
endlocal