@echo off
title Tiger Gym Equipment Supplier - Local Website & Admin CMS Server
echo Starting Tiger Gym Equipment Supplier Website & Admin CMS...
echo Website: http://127.0.0.1:8765/
echo Admin:   http://127.0.0.1:8765/admin
start "" http://127.0.0.1:8765/admin
python "%~dp0server.py"
pause
