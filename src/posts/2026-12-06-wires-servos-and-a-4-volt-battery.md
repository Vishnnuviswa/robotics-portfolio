---
title: "Eight wires, eight servos, and a battery that reads 4 volts"
date: 2026-12-06
description: "All eight signal wires soldered, all eight servos plugged in, and a battery pack that only reads about 4 volts."
draft: false
---
A long day.

**Servos into the frame.** Over the day I fitted the servos into the printed frame.

{% figure "sesame-servos-on-frame.jpg", "Black printed Sesame leg and frame parts with servos fitted, laid out on a dark tray", "Servos fitted to the printed parts." %}
{% figure "sesame-body-with-servos.jpg", "A black printed Sesame body frame held in a hand, with servos at the corners", "The body frame with servos fitted." %}

**Eight signal wires.** I soldered thin wires from the header columns to the ESP32-S3 pads 1, 2, 4, 5, 6, 7, 8 and 9. There are still stray strands to trim and bare copper to cover. That is on my list.

{% figure "sesame-s3-header-wires-tidy.jpg", "A tiny ESP32 board with thin coloured wires soldered to its pads, running to a perfboard header block", "The board wired to the header block." %}

**All eight servos connected.** Late in the evening I plugged all eight in. A tip: my MG90S servos use a yellow signal wire, not orange like the guide. Yellow goes on the signal row, red in the middle, brown on the outer row for ground.

{% figure "sesame-header-servo-plugs.jpg", "A hand holding the perfboard header with servo plugs on its pins", "Servo plugs on the header." %}

**Power.** I soldered the battery wires to the buck converter's input pads and its LED lit up. Then my meter read 0.00 at the output. The probes may not have been touching properly, so I am checking that.

{% figure "sesame-buck-battery-on-mat.jpg", "A blue battery pack, a switch and a small blue buck converter board on a blue mat, joined by wires", "The battery, switch and buck converter on my bench." %}
{% figure "sesame-multimeter-zero.jpg", "A yellow multimeter showing 00.0, held in a hand with a red lead plugged in", "Zero volts on my multimeter." %}

Then I measured the battery at the buck input: **4.02 V**. That is close to what you would expect from a 3.7 V single-cell pack, so the two 14500 cells may be wired side by side (in parallel) rather than in series. I have not measured at the pack's own plug yet, so this is unconfirmed.

**Next:**
- Beep-test the joints, with no power connected.
- Find a safe 5 V supply, maybe a 5 V 3 A adapter through a USB-C breakout.
- Centre the servos, wire the OLED and edit the firmware.
