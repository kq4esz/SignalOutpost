# Current DM-32UV firmware

- Board: Baofeng DM-32UV (`dm32`)
- Firmware version: `v26.12.1`
- CPS display name: Signal Outpost — DM-32UV — v26.12.1 Menu Icons
- Image: `signal-outpost-dm32uv-v26.12.1-menu-icons.bin`
- Build ID: `b4c6d8b1-dirty`
- Variant: `dm32-sstv-aprs-hotspot-sfr`
- Image size: 718,436 bytes
- Image SHA-256: `40b745e2989f527b5eaac12e29f6f346120da981ef75c5f16dcf7bb6e8166c31`
- Codec: not included; this is application firmware only
- Flash route: RadioFoundry stub

This build updates the menu icons to bold 20 px pixel art. Menu text, labels, numbers, and row layout are unchanged.
The build has not yet been visually confirmed on a radio.

The CPS checks the image against its matching manifest before flashing. Use the stub route on a radio already running
compatible Signal Outpost firmware; the stub writes the application image while keeping the codec slot intact. Back up
the codeplug first and keep the radio powered and connected until flashing finishes. Keep a known-good recovery path.

No stock firmware or codec binary is included in this package.
