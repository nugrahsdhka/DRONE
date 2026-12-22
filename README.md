# ESP32-DRONE

Educational ESP32 drone controller project.

## Current Development

**Stage 1 — Dashboard and Communication (Completed)**

- ESP32 configured as Wi-Fi Access Point.
- Mobile browser dashboard.
- HTTP server using WebServer.
- WebSocket communication using WebSockets by Markus Sattler.
- Two virtual joysticks.
- Real-time joystick data transmission.

## Hardware

- ESP32 Dev Module
- ESP32 chip: ESP32-D0WD-V3
- Flash: 4 MB

## Network Configuration

- SSID: ESP32-DRONE
- Default IP: 192.168.4.1
- HTTP Port: 80
- WebSocket Port: 81

## Software

- PlatformIO
- Arduino Framework
- HTML
- CSS
- JavaScript
- C++

## Project Structure

- `src/`: ESP32 C++ source code.
- `include/`: Header files and configuration templates.
- `data/`: Web dashboard files.
- `platformio.ini`: PlatformIO configuration.

## Next Development

Stage 2 — Telemetry and Dashboard Improvements

- Simulated battery indicator.
- Connection status monitoring.
- Telemetry improvements.
- Flight mode interface (simulation).

## Current Status

Dashboard and WebSocket communication have been tested successfully using an ESP32 and a mobile browser.

The project is currently focused on software development and simulation.