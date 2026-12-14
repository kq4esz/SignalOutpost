# Signal Outpost DM-32UV firmware v1.0.1

- CPS display name: `Signal Outpost — DM-32UV — v1.0.1`
- Image: `signal-outpost-dm32-v1.0.1.bin`
- Image size: 722,928 bytes
- Image SHA-256: `c376b8bb4f142ba94136535387e87950a6904842588336e4b8b4835135109c7c`
- Build ID: `b4c6d8b1-dirty`
- Variant: `dm32-sstv-aprs-hotspot-sfr-wake2`
- Codec: not included; application image only
- Flash route: Signal Outpost CPS stub

This firmware sends two BS_Dwn_Act bursts during DMR repeater wake attempts. It retains DMR, P25, NXDN, YSF, APRS, SSTV, GPS, and satellite TLE features. The application image does not modify the bootloader or codec slot.

Initial radio testing showed improved DMR repeater access. Continued field testing is in progress. Back up the codeplug and do not disconnect power or the programming cable during flashing.
