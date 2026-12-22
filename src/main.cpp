
#include <Arduino.h>
#include <WiFi.h>
#include <SPIFFS.h>

#include "config.h"
#include "web_server.h"

void setup() {
    Serial.begin(115200);

    Serial.println();
    Serial.println("========================");
    Serial.println("     ESP32 DRONE");
    Serial.println("========================");

    // Inisialisasi SPIFFS
    if (!SPIFFS.begin(FILESYSTEM_FORMAT_IF_FAILED)) {
        Serial.println("SPIFFS gagal diinisialisasi!");
        return;
    }

    Serial.println("SPIFFS berhasil!");

    // Aktifkan WiFi Access Point
    WiFi.mode(WIFI_AP);
    WiFi.softAP(WIFI_SSID, WIFI_PASSWORD);

    Serial.println("WiFi AP aktif!");
    Serial.print("SSID: ");
    Serial.println(WIFI_SSID);

    Serial.print("IP Address: ");
    Serial.println(WiFi.softAPIP());

    // Inisialisasi server
    initWebServer();

    Serial.println("Sistem siap!");
}

void loop() {
    handleWebServer();
}
