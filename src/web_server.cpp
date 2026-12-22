
#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <WebSocketsServer.h>
#include <SPIFFS.h>

#include "config.h"
#include "web_server.h"

WebServer server(WEB_SERVER_PORT);
WebSocketsServer webSocket(WEBSOCKET_PORT);

void webSocketEvent(
    uint8_t client,
    WStype_t type,
    uint8_t * payload,
    size_t length
) {
    if (type == WStype_CONNECTED) {
        Serial.println("Browser terhubung!");
        webSocket.sendTXT(client, "ESP32 READY");
    }

    else if (type == WStype_DISCONNECTED) {
        Serial.println("Browser terputus!");
    }

    else if (type == WStype_TEXT) {
        String message((char*)payload, length);

        Serial.print("Data dari HP: ");
        Serial.println(message);

        webSocket.sendTXT(client, "ACK: " + message);
    }
}

void initWebServer() {

    server.on("/", HTTP_GET, []() {
        File file = SPIFFS.open("/index.html", "r");

        if (!file) {
            server.send(404, "text/plain", "index.html tidak ditemukan");
            return;
        }

        server.streamFile(file, "text/html");
        file.close();
    });

    server.serveStatic("/css/", SPIFFS, "/css/");
    server.serveStatic("/js/", SPIFFS, "/js/");

    server.begin();

    webSocket.begin();
    webSocket.onEvent(webSocketEvent);

    Serial.println("HTTP Server aktif!");
    Serial.println("WebSocket aktif!");
}

void handleWebServer() {
    server.handleClient();
    webSocket.loop();
}
