---
title: "Building the servo header on perfboard"
date: 2026-12-05
description: "Eight 3-pin headers soldered onto perfboard, with power rails, and a lesson about which pad is GPIO1."
draft: false
---
After midnight I worked on the servo header. Sesame has eight servos, and each needs three connections: signal, 5 V and ground. So I made a block of eight 3-pin headers on a small perfboard, one column per servo.

I cut my header strips into eight 3-pin pieces and pushed one into each column. Then I soldered the pins and ran one wire along a row for 5 V and another along a row for ground.

{% figure "sesame-header-pins-in.jpg", "A hand holding a small orange perfboard with a block of black header pins pushed in", "Header pins in place on the perfboard." %}
{% figure "sesame-header-solder-underside.jpg", "Underside of a small perfboard with rows of fresh solder joints, lying on a dark table with a bit of tape", "Soldering the pins from below." %}

**What went wrong:** my helper looked at my photos and spotted a possible solder blob near columns 7 and 8 that may join 5 V to ground. I have not beep-tested it yet, so this is still open. I will clean it up before I connect any power.

{% figure "sesame-header-power-rails.jpg", "Underside of the perfboard with a red wire and a yellow wire running along two rows of solder", "The 5 V and ground rails along the bottom." %}

**What I learned:** I asked whether "GPIO1" on my ESP32-S3 Super Mini is just one pad. It is. The numbers printed on the board are the GPIO numbers, so the pad marked 1 is GPIO1. For my wiring the pads are 1, 2, 4, 5, 6, 7, 8 and 9. Pad 3 gets skipped.

{% figure "sesame-esp32-s3-super-mini.jpg", "The back of a tiny ESP32-S3 Super Mini board held on a palm, with numbered pads along its edges", "My ESP32-S3 Super Mini. The printed numbers are the GPIO numbers." %}

**Next:** solder thin wires from the header to the board, and fit the servos.
