@echo off
set "SCRIPT_DIR=%~dp0"
set "JSS_HOME=%SCRIPT_DIR%.."
set "WORK_DIR=%JSS_HOME%\..\Scripts\catalogs"

cd /d "%WORK_DIR%"

java --enable-native-access=ALL-UNNAMED --sun-misc-unsafe-memory-access=allow -cp "%JSS_HOME%\jss-1.2.jar;%JSS_HOME%\jarlib\*" org.jss.jss "Catalogs.jss" %*   