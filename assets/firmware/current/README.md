# Signal Outpost DM-32UV firmware v1.0.2

- CPS display name: `Signal Outpost — DM-32UV — v1.0.2 Run-core test build`
- Image: `signal-outpost-dm32-v1.0.2.bin`
- Image size: 754112 bytes
- Image SHA-256: `9509ba0b6180532d3850d8b3ff733df136afc242d50cd51a9db68daba5753118`
- Build ID: `b4c6d8b1-dirty`
- Variant: `dm32-sstv-aprs-hotspot-sfr`
- Codec: not included; application image only
- Flash route: Signal Outpost CPS stub

This test build includes the latest run-core fixes for DMR scan timing and APRS dual-watch progression. The host run-core suite passed. Verify behavior on a DM-32UV before relying on it in the field. The CPS stub route preserves the radio's existing codec slot.