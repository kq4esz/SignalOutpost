Signal Outpost CPS — offline DM-32UV and MD-UV380 programmer

WINDOWS
1. Install Signal-Outpost-CPS-1.1.7-x64-Setup.exe and open Signal Outpost CPS from the Start menu.
2. Choose serial port to select the programming cable from the native Windows port list (COM3, COM4, and so on).
3. Use Read from Radio or Write to Radio for codeplug work, choose Satellite TLE to program local orbital data, or choose Firmware to install a local DM-32UV image.

MACOS
1. Download the macOS DMG matching your Mac: arm64 for Apple silicon (M1/M2/M3/M4), or x64 for Intel.
2. Open the DMG and drag Signal Outpost CPS to Applications.
3. The preview app is not Apple-signed or notarized. On first launch, macOS may block it; after trying to open it, allow it in System Settings > Privacy & Security > Open Anyway.
4. Choose serial port to select a /dev/tty.* programming cable. If the cable does not appear, install its macOS USB-serial driver and choose Refresh list.
5. macOS updates are installed manually: download the latest DMG from GitHub Releases, quit the CPS, and replace the app in Applications.

USE
The optional Launch-Signal-Outpost-CPS.cmd browser launcher is a Web Serial fallback for Windows. Browser security can limit which ports it lists; the desktop app uses the operating system's native serial port list.

The CPS works offline. Keep the radio connected only when you are ready to read or write it. Directly opening index.html
with file:// is unsupported.

YSF PROGRAMMING
YSF is a selectable conventional channel mode alongside DMR, P25, and NXDN. Enter the channel RX/TX frequencies and
the radio name supplies the source callsign. For a repeater channel, edit the channel and enter the repeater callsign
in Mode parameters > Repeater header callsign (CSD2 downlink/uplink). That fills both repeater callsign fields in the
YSF header and marks frames for repeater routing. Leave it blank for direct/simplex use. This editor build does not
offer per-channel DG-ID or room fields. CSV import/export accepts YSF in the Mode column.

GLOBAL SCAN LIST
Open the Global Scan List tab and choose Add or remove channels to build the list. The DM-32UV supports up to 80
eligible channels in one global list. The Scan key on the radio starts or stops it; it scans in channel-number order,
returns briefly to the parked channel after a call and resumes. All-Channel Scan Skip excludes a selected channel.

FIRMWARE INSTALLATION
The Firmware tab accepts a local .bin image and an optional matching release manifest. It validates the image for the
DM-32UV and flashes it with the C-SKY stub workflow. The radio must be in the state requested by the installer; keep
the battery charged and cable connected throughout the transfer. The CPS does not build firmware or download an image.

SATELLITE TLE PROGRAMMING
The Satellite TLE tool accepts named TLE catalogs from a local file or pasted text. It validates orbital records,
then writes the checked satellites and their bundled FM frequency profiles to the radio over the selected serial port.
The list and default checks appear automatically from the included 2026-11-28 TLE snapshot (AMSAT daily bulletin;
IO-86 from SatNOGS). Load a newer local catalog when available; TLEs more than 30 days old cannot be programmed.
The radio must run firmware with the SATELLITE_TLE feature. The write replaces the radio's satellite TLE and profile
lists, but does not change codeplug channels or zones. Obtain fresh orbital data separately and load it from the
computer when the bundled snapshot is stale. This tool works offline and does not download TLEs.

OFFLINE LIMITS
DMR ID data can be loaded from a local user.csv or compatible CSV. RadioID web lookup and download links are disabled
in this offline copy. Online error reporting is not part of this CPS bundle.

BRANDING AND LICENSES
The Signal Outpost logo assets are by KQ4ESZ and their GPL-3.0 license is in LICENSES/Signal-Outpost-Branding-GPL-3.0.txt.
The editor source retains its original MIT license and attribution in LICENSES/RadioFoundry-MIT.txt and
LICENSES/RadioFoundry-AUTHORS.txt. No RadioFoundry logo is used in this interface.
