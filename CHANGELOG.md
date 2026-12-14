## v1.1.11 — Roll back DM-32UV test firmware

### Changed

- Reverted the current CPS firmware catalog to the previously published DM-32UV v1.0.1 while investigating a reported startup loop in v1.0.2.
- Removed v1.0.2 from the current firmware selection pending diagnosis.

### Notes

- The v1.0.2 release remains archived for investigation; do not install it while this issue is unresolved.
- v1.0.1 is an application-only image and uses the CPS stub route to preserve the radio's installed codec.
- Windows updates remain automatic; macOS users can download the v1.1.11 installer from the release page.

## v1.1.10 — DM-32UV run-core test fixes

### Added

- Published Signal Outpost DM-32UV firmware v1.0.2 with the latest run-core fixes for radio scan timing and APRS dual-watch progression.
- Added the matching firmware manifest and SHA-256 checksum so the CPS can offer and validate the image on other computers.

### Notes

- This is a test firmware build. Host run-core checks passed; verify radio behavior on the DM-32UV before relying on it in the field.
- The release contains an application image only and preserves the radio's installed codec through the CPS stub route.
- The CPS installer updates to v1.1.10; Windows continues to update automatically and macOS updates remain manual.

## v1.1.9 — DM-32UV DMR wake reliability

### Added

- Published Signal Outpost DM-32UV firmware v1.0.1 with the DMR repeater wake update and the established CPS display name.

### Changed

- The firmware selector now lists the newest release containing a valid DM-32UV image and matching manifest, so older firmware versions are no longer offered in the dropdown.
- The firmware package contains the application image only and preserves the radio's existing codec slot through the CPS stub route.

### Notes

- Initial radio testing showed improved DMR repeater access; further field testing is ongoing.
- The CPS installer updates to v1.1.9 and keeps archived CPS releases available on GitHub.

## v1.1.8 — DM-32UV FM Radio UI firmware

### Added

- Added DM-32UV firmware v26.12.4 to the CPS firmware release catalog with its matching manifest and checksum.
- The firmware installer writes the application image and preserves the radio's codec.

### Changed

- Refined the radio's FM Radio screen with a clearer frequency display, band scale, signal status, station/RDS text, and mono/stereo state.

### Notes

- Windows CPS installs continue to update automatically. macOS installers remain manual.

## v1.1.7 — Add macOS desktop support

### Added

- Added native macOS serial port discovery for USB programming cables and generalized the serial port chooser for Windows and macOS.
- Added separate macOS DMG builds for Apple silicon and Intel Macs, with the app icon and Applications install shortcut.
- Added manual Mac update access from the app menu; Windows keeps its existing automatic updater.

### Notes

- The preview macOS builds are not Apple-signed or notarized. Gatekeeper may require an approval in Privacy & Security when first opened.
- macOS updates are manual until Apple Developer ID signing is configured; Windows updates remain automatic.

## v1.1.6 — Add the menu icon firmware build

### Added

- Added the DM-32UV `v26.12.1` menu icon firmware and matching manifest to the CPS firmware releases.
- The release image contains application firmware only; the CPS stub update keeps the radio's codec.

## v1.1.5 — Fix satellite programming band check

### Fixed

- Defined the radio GET_VIEW command used to check supported bands before writing satellite TLE data.

## v1.1.4 — Grid satellite selector

### Changed

- Arranged satellite choices in a compact three-column grid on desktop, two columns on smaller screens, and one column on phones.

## v1.1.3 — Preloaded offline satellite selection

### Added

- Added an included satellite TLE snapshot so FM satellite checkboxes and the default ISS, SO-50, and AO-91 selection appear without importing a file.
- Kept local file and pasted TLE imports for refreshing the catalog, and documented the snapshot date and freshness limit.

## v1.1.2 — Offline satellite TLE programming

### Added

- Added an offline Satellite TLE tool for loading a local TLE catalog or pasted entries, selecting up to 10 supported FM satellites, and programming TLEs plus frequency profiles to DM-32UV and MD-UV380 radios.
- The CPS verifies installed satellite IDs, epochs, and frequency profiles after writing; satellite programming leaves codeplug channels and zones untouched.

## v1.1.1 — Add MD-UV380 codeplug support

### Added

- Added MD-UV380 codeplug read/write support for radios running compatible RadioFoundry firmware.
- Kept the MD-UV380 codeplug profile separate from the DM-32UV-only firmware installer.

## v1.1.0 — Publish firmware v1.0.0 and retire the old image

### Added

- Added `signal-outpost-dm32-v1.0.0.bin` with a matching release manifest for the CPS firmware selector.
- Updated the digital receive AGC response for testing; use **Settings → Sound → Digital RX AGC** to evaluate it.

### Changed

- The CPS firmware selector filters out the retired V26.11.25 firmware by filename and SHA-256, including its duplicate copies across older releases.
- The public firmware asset contains application firmware only; the stock codec remains outside the repository release.
# Release notes

## v1.0.9 — Fix published firmware list

### Fixed

- Fixed the Firmware page in the desktop CPS so it can reach the native GitHub release bridge from its embedded installer frame. Published firmware versions now load in the version selector.

## v1.0.8 — Named firmware releases and clearer flash steps

### Added

- Added a GitHub Releases firmware selector to the desktop installer. It lists unique DM-32UV images, downloads the selected image and matching manifest, and verifies the image before flashing.
- Kept local `.bin` images and optional `.json` manifests available.

### Changed

- Replaced raw flash-step translation keys with readable step names.
- Renamed the current firmware asset to `signal-outpost-dm32uv-v26.11.25-blue.bin` and added its display name to the manifest and GitHub release asset label.

## v1.0.7 — Clean up CPS header and intro

### Changed

- Removed the header status pill, redundant feature-availability copy, offline storage note, and offline-copy footer text from the CPS.

## v1.0.6 — Complete GitHub release publishing

### Fixed

- The release workflow now creates or reuses one release and publishes the CPS installer, updater manifest, block map, firmware image, manifest, checksums, and release notes together.
- Added a manual workflow option to rebuild and republish a matching version tag.

## v1.0.5 — Native Windows COM port selection

### Changed

- Replaced the browser device picker in the desktop CPS with a Windows COM port list, including device names and USB adapter details when available.
- Added a native serial transport for the selected COM port so codeplug reads/writes and firmware flashing use the same selected device.
- The chooser preselects COM4 when it is present and lets the user refresh the Windows port list.

## v1.0.4 — Improve COM port discovery

### Fixed

- Disabled Chromium's default Web Serial device blocklist in the desktop CPS so compatible USB-to-serial adapters such as COM3 can appear in the chooser.
- Added an explicit message when Windows exposes no serial ports to the CPS.

## v1.0.3 — Fix COM port chooser

### Fixed

- The COM port chooser now includes serial devices regardless of USB vendor ID, so less common programming cables are not hidden by a filter.
- The CPS shows an opening state and a visible message when the chooser is canceled or no port is selected.

## v1.0.2 — Local firmware installer and COM port selection

### Added

- Added a **Choose COM port** control to the CPS header. The selected serial device is preferred by both codeplug reads/writes and the firmware installer.
- Added a dedicated **Firmware** view with a local DM-32UV `.bin` picker and optional release-manifest verification.
- Bundled the C-SKY stub, DM-32UV flash layout, and codec-map metadata needed for offline firmware installation.
- Firmware flashing uses the existing protected-range checks and RadioFoundry stub flow; it does not request a remote build.

### Notes

- The radio still has to enter the state requested by the installer. Do not disconnect power or the programming cable during a write.
- Firmware compatibility is checked before flashing, but on-air behavior still needs radio testing.

## v1.0.1 — Signal Outpost light blue branding

### Changed

- Recolored the Signal Outpost CPS logo, application icon, and brand wordmark from green to light blue.
- Matched the radio boot logo and wordmark to the same light blue brand color, with a darker blue variant on the light display theme for contrast.
- Kept green receive and status indicators unchanged.

### Firmware

- Rebuilt the DM-32UV test image with the matching light-blue boot logo and wordmark. The image keeps the existing feature set, includes no codec, and uses the stub-entry flashing route.
- Radio operation has not been re-tested with this branding-only build.

## v1.0.0 — Signal Outpost CPS desktop preview

### Added

- Installable Windows desktop CPS with the offline Codeplug Studio, Global Scan List, and YSF repeater header fields.
- Serial-port selection inside the app so programming does not depend on a separate browser or Python server.
- GitHub release checks with a prompt before restarting to install a downloaded CPS update.
- Versioned Windows installer and auto-update metadata on GitHub Releases.
- DM-32UV experimental firmware package, manifest, and SHA-256 checksum as release downloads.

### Firmware status

- Included image: `v26.11.25-ysf-k4gv-repeater` (test build, C-SKY build ID `b4c6d8b1`).
- Conventional YSF repeater header support is included. Repeater operation has not been confirmed on air.
- The image is a stub-entry firmware image and does not include the codec slot.
- See `assets/firmware/current/README.md` and its manifest before flashing.
