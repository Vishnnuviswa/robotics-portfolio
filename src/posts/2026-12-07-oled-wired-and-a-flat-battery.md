---
title: "OLED wired, firmware ready, and a battery on charge"
date: 2026-12-07
description: "I soldered the OLED face to the ESP32-S3, got the firmware ready with my pins, hit an upload snag, and started charging the battery pack."
draft: false
---
An evening session.

**The OLED face.** I soldered the little OLED screen's four wires to the ESP32-S3: green to GND, red to 3V3, yellow to pin 11 (the clock line, labelled SCK on my screen) and orange to pin 10 (the data line, SDA). The joint on pin 10 sits very close to the servo wire on pin 9, so I'll beep-test those two with my multimeter before powering anything.

**Firmware with my pins.** My board isn't the one the Sesame guide uses, so the pin numbers in the code had to change. Only three lines changed: the screen moved to pins 10 and 11, and the servo list became 1, 2, 4, 5, 6, 7, 8 and 9. I also prepared the motor tester sketch with the same servo pins. The firmware compiled fine, using 91% of the board's storage.

**The upload snag.** The upload failed with "no upload port provided", which means my laptop didn't see the board. Next I'll try a USB-C cable that carries data (some only carry power) and the board's download mode: hold BOOT, tap RST, then let go of BOOT.

**The battery.** Yesterday the pack read about 4 V. The buck converter can only step voltage down, so its output was stuck at 3.92 V however much I turned the knob. The pack's label says 14500, 1000 mAh, 3.7 V ×2, and its own charger is rated 7.4 V at 300 mA, so it should be a two-cell 7.4 V pack that was just flat. I put it on charge on a hard shelf, with the red charging light on. I won't leave it charging overnight.

**Next:**
- Measure the pack after charging. About 8.2–8.4 V means it's good. If it still reads about 4 V, a cell is dead or it's a single-cell pack.
- If the pack is good, set the buck converter to 5.1 V.
- Get the laptop to see the board and upload the firmware.
