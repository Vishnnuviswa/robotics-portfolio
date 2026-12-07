---
title: "Printing done, parts landed, first test upload"
date: 2026-12-04
description: "All 11 Sesame parts are printed, most electronics arrived, and the motor-tester sketch uploaded to my board."
draft: false
---
Today was a good day for Sesame.

**Printing is finished.** All 11 parts came out of my Bambu Lab A1 in black PLA and I cleaned them up: the four right legs, four left legs, the inner frame, the bottom cover and the top cover.

**Most of the electronics arrived.** One surprise: the vendor sent an ESP32-S3 Super Mini, not the S2 Mini that the Sesame guide lists. The pins are different, so I will have to change a few numbers in the firmware later.

**First test upload.** In the evening I uploaded the motor-tester sketch from the Sesame repo to the S3 board. It went through fine. I skipped the one-servo-at-a-time test for now.

I also spent time on power. The plan is a 14500 battery pack, labeled 1000 mAh (the real capacity may be lower), then an XL4015 buck converter to bring it down to about 5 V for the servos.

{% figure "sesame-perfboard-blank.jpg", "A hand holding a blank perfboard, a flat board with a grid of holes", "A blank perfboard. This will become the servo header." %}

**Next:** build the servo header on the perfboard.
