---
title: "Zebra FX7500 Fixed UHF RFID Reader (2/4-Port, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Compact 2-port and 4-port RAIN UHF RFID fixed reader with -82 dBm monostatic sensitivity, PoE/PoE+ power, Plenum rating, and embedded Linux architecture."
translationKey: "zebra-fx7500-fixed-uhf-rfid-reader"
date: 2026-11-30T18:08:00Z
weight: 25
catalogType: "reader"
sku: "FX7500-42325A50-WR"
manufacturer: "Zebra Technologies"
availability: "in_stock"
image: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/Image01_1.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ unit"
commentsMode: "all"
math: true
highlights:
  - "2 or 4 monostatic RP-TNC antenna ports (50 Ω) with -82 dBm receive sensitivity and up to 1,200+ tags/s (FM0)"
  - "Up to +31.5 dBm conducted RF output (via PoE+ 802.3at or 12–48 VDC) and +30.0 dBm via standard PoE (802.3af)"
  - "TI AM3505 (600 MHz) ARM processor with 256 MB DRAM / 512 MB Flash running embedded Linux"
  - "2 optically isolated inputs and 3 optically isolated outputs via industrial terminal block"
  - "Plenum Area Rated compact chassis (IP53) with integrated keyhole and 75×75 mm VESA mounting"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Retail Portal"
  - "Plenum Rated"
specs:
  - group: "RF Characteristics"
    label: "Frequency Band (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "RF Characteristics"
    label: "Conducted TX Power (PoE+ / DC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Conducted TX Power (802.3af PoE)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Max Receive Sensitivity"
    value: "-82 (monostatic)"
    unit: "dBm"
  - group: "RF Characteristics"
    label: "Peak Tag Read Rate"
    value: "1,200+ (FM0 mode)"
    unit: "tags/s"
  - group: "RF Characteristics"
    label: "Air Interface Protocols"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "RF Characteristics"
    label: "Antenna Ports"
    value: "2 or 4 × RP-TNC Female (50 Ω)"
  - group: "Compute & Software"
    label: "Processor & Memory"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Compute & Software"
    label: "Operating System & APIs"
    value: "Embedded Linux · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Compute & Software"
    label: "Network Security"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Power & Connectivity"
    label: "Network & USB Interfaces"
    value: "10/100BaseT Ethernet (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Power & Connectivity"
    label: "Power Supply Options"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (12–48 VDC range)"
  - group: "Power & Connectivity"
    label: "Opto-Isolated GPIO"
    value: "2 × IN · 3 × OUT (Terminal Block)"
  - group: "Physical & Environmental"
    label: "Ingress Protection & Rating"
    value: "IP53 · UL 2043 Plenum Area Rated"
  - group: "Physical & Environmental"
    label: "Operating Temperature"
    value: "-20 … +55"
    unit: "°C"
  - group: "Physical & Environmental"
    label: "Dimensions & Weight"
    value: "195.6 × 149.9 × 43.2 · 0.86 kg"
    unit: "mm"
documents:
  - title: "FXR90-RFID-Quick-Reference-Guide-EN"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/FXR90-RFID-Quick-Reference-Guide-EN.pdf"
    version: "v1.0"
    lang: "EN"
  - title: "fxr90-spec-sheet-en-us"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/fxr90-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Engineering Overview & System Role

The **Zebra FX7500** is a compact, low-profile RAIN UHF RFID reader engineered for indoor backrooms, retail doorways, healthcare supply closets, and overhead ceiling installations. Certified to **UL 2043 Plenum Area** standards, it can be mounted directly inside HVAC air-handling plenums and drop-ceiling spaces without auxiliary fire-rated enclosures.

Available in **2-port (`FX7500-2`)** and **4-port (`FX7500-4`)** monostatic configurations, it runs the same **600 MHz TI AM3505** Linux compute architecture as the industrial FX9600—supporting on-reader tag deduplication, **Zebra IoT Connector** (MQTT/HTTP), and **LLRP** while reducing hardware footprint and cost per read point.

## RF Power Scaling & Regulatory Link Budget

The FX7500 caps its conducted transmit power at **+31.5 dBm** (versus +33.0 dBm on the FX9600) and scales its maximum ceiling based on the connected power source:

* **PoE+ (IEEE 802.3at) or External DC (12–48 VDC):** Delivers the full **+10.0 dBm to +31.5 dBm** output range across all ports.
* **Standard PoE (IEEE 802.3af):** Caps maximum conducted RF output at **+30.0 dBm** (1 W).

When calibrating portals under ETSI EN 302 208 (max 2 W ERP $\approx 35.15\text{ dBm EIRP}$), factor in coax insertion loss $L_{\text{cable}}$ and circular antenna gain $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Using a short 2 m LMR-195 jumper ($L_{\text{cable}} \approx 0.75\text{ dB}$ at 866 MHz) with an $8.5\text{ dBiC}$ circularly polarized panel antenna ($\approx 5.5\text{ dBi}$ linear effective gain), setting $P_{\text{TX}} = +30.0\text{ dBm}$ achieves maximum legal ERP on standard **802.3af PoE** without requiring a PoE+ switch upgrade.

## Power, Network & Opto-Isolated GPIO Matrix

All connections are grouped along a single edge for wall, VESA ($75 \times 75\text{ mm}$), or above-ceiling mounting:

| Interface | Connector Type | Electrical / Protocol Specification | Integration Role |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Host data (LLRP / MQTT / REST) and primary PoE power |
| **Aux DC Power** | Terminal Block / Jack | +24 VDC nominal (12 … 48 VDC) | External power where PoE switches are unavailable |
| **GPI (2 Inputs)** | Terminal Block | Optically isolated inputs | Doorway motion sensors, optical beam triggers |
| **GPO (3 Outputs)** | Terminal Block | Optically isolated outputs | EAS/doorway LED indicators, audible buzzers |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host & Device | Approved Wi-Fi/Bluetooth USB dongles or local setup |

*Note on sealing:* Unlike the FX9600, the FX7500 omits the DB9 RS-232 serial port and reduces GPIO count to 2 inputs / 3 outputs to maintain its compact $195.6 \times 149.9\text{ mm}$ footprint.

## Edge Software & Fleet Management

1. **Zebra IoT Connector:** Embedded agent that formats filtered tag reads into JSON payloads and streams them over **MQTT** or **HTTP/HTTPS POST** directly to cloud platforms or local brokers.
2. **LLRP & Zebra RFID3 SDK:** Standard EPCglobal LLRP support alongside C, .NET, and Java SDKs for custom inventory applications.
3. **123RFID Desktop:** Windows commissioning utility for antenna port power profiling, tag read-rate testing, and firmware updates.

## Frequently Asked Questions (FAQ)

### When should I choose the Zebra FX7500 over the FX9600?

Choose the **FX7500** for indoor retail stores, offices, healthcare closets, and ceiling-mounted portals where compact size, lower cost, **UL 2043 Plenum** rating, and standard **802.3af PoE** operation (+30.0 dBm) are priorities. Choose the **FX9600** for heavy warehouse dock doors requiring 8 antenna ports, higher receiver sensitivity (-86 dBm vs. -82 dBm), +33.0 dBm output, or RS-232 PLC integration.

### Can the FX7500 run at full power on a standard 802.3af PoE switch?

On standard **802.3af PoE**, the FX7500 delivers up to **+30.0 dBm** (1 W)—which is already sufficient to reach the legal 2 W ERP ceiling in ETSI regions when paired with standard 8.5 dBiC antennas and short coax runs. Reaching **+31.5 dBm** requires **802.3at PoE+** or an external DC supply.

### Does the FX7500 have built-in Wi-Fi or RS-232?

No. Out of the box, network connectivity is 10/100BaseT Ethernet, and there is no DB9 serial port. Wireless connectivity (Wi-Fi and Bluetooth) can be added via supported USB dongles connected to the USB Type-A Host port.
