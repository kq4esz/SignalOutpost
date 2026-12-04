# Current DM-32UV firmware

- Board: Baofeng DM-32UV (`dm32`)
- Firmware version: `v26.12.4`
- CPS display name: Signal Outpost — DM-32UV — v26.12.4 FM Radio UI
- Image: `signal-outpost-dm32uv-v26.12.4-fm-radio-ui.bin`
- Build ID: `b4c6d8b1-dirty`
- Variant: `dm32-sstv-aprs-hotspot-sfr`
- Image size: 722,096 bytes
- Image SHA-256: `9d366a845b09dd838407da389e5171dd7b2c9b14f6250a9d79770bef679a8935`
- Codec: not included; this is application firmware only
- Flash route: RadioFoundry stub

This build refines the FM Radio screen with a prominent tuned frequency, band scale, signal status, station/RDS text, and mono/stereo state.

The CPS checks the image against its matching manifest before flashing. Use the stub route on a radio already running
compatible Signal Outpost firmware; the stub writes the application image while keeping the codec slot intact. Back up
the codeplug first and keep the radio powered and connected until flashing finishes. Keep a known-good recovery path.

No stock firmware or codec binary is included in this package.
