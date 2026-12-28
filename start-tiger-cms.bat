@echo off
title Tiger Gym Equipment Supplier - Local Website & Admin CMS Server
echo Starting Tiger Gym Equipment Supplier Website & Admin CMS...
echo Website: http://127.0.0.1:8765/light_version/
echo Admin:   http://127.0.0.1:8765/light_version/admin
start "" http://127.0.0.1:8765/light_version/admin
python "%~dp0server.py"
pause
