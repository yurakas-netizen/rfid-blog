---
title: "Leitor fixo UHF RFID Brady FR22 (4 portas, PoE/PoE+, Linux)"
slug: "brady-fr22-fixed-uhf-rfid-reader"
description: "Leitor fixo modular industrial RAIN UHF RFID de 4 portas com potência TX conduzida de +30/+33 dBm, sensibilidade de receção até -84 dBm, taxa de leitura de 1.000 tags/s, IEEE 802.3af/at PoE+, Linux com Docker e antena direcional opcional."
translationKey: "brady-fr22-fixed-uhf-rfid-reader"
date: 2026-12-03T06:49:00Z
weight: 19
catalogType: "reader"
sku: "B-FR22-EU-4P"
manufacturer: "Brady Corporation"
availability: "order"
image: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ un."
commentsMode: "all"
math: true
highlights:
  - "4 portas de antena SMA externas (50 Ω) com antena phased-array integrada orientável por software opcional (SKU FR22+1)"
  - "Potência TX conduzida até +30 dBm (ETSI 865–868 MHz) e +33 dBm (FCC 902–928 MHz) em passos de 1 dB com pico de 1.000 tags/s"
  - "Computador edge Linux embarcado com suporte para contentores Docker, MQTT, APIs REST, LLRP e Nordic ID NUR API"
  - "Alimentação industrial flexível: IEEE 802.3af PoE, IEEE 802.3at PoE+ ou fonte CC de gama alargada 12–24 VDC"
  - "Barramento de expansão modular com módulos acopláveis 4G LTE / GPS ou interfaces industriais RS-232 / CAN"
tags:
  - "UHF RFID"
  - "Brady"
  - "Nordic ID"
  - "PoE+"
  - "Linux Edge"
  - "Docker"
specs:
  - group: "Características RF"
    label: "Banda de frequência (ETSI / FCC)"
    value: "865.6–867.6 / 902–928"
    unit: "MHz"
  - group: "Características RF"
    label: "Potência de saída TX conduzida"
    value: "0 … +30.0 (ETSI) / 0 … +33.0 (FCC) · passo de 1 dB"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidade máxima de receção"
    value: "-84"
    unit: "dBm"
  - group: "Características RF"
    label: "Taxa máxima de leitura de tags"
    value: "até 1.000"
    unit: "tags/s"
  - group: "Características RF"
    label: "Protocolos de interface aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Características RF"
    label: "Portas de antena e opção integrada"
    value: "4 × SMA Fêmea (50 Ω) + Antena integrada opcional (4+1)"
  - group: "Computação e software Edge"
    label: "Sistema operativo e contentores"
    value: "Linux embarcado · Runtime Docker · Interface web de gestão"
  - group: "Computação e software Edge"
    label: "Protocolos de integração"
    value: "LLRP · MQTT · HTTP/REST · Nordic ID NUR API"
  - group: "Alimentação e interfaces"
    label: "Conectividade de rede e local"
    value: "Ethernet 10/100Base-T (RJ45) · Wi-Fi (802.11a/b/g/n) · Bluetooth 4.2 · USB"
  - group: "Alimentação e interfaces"
    label: "Opções de alimentação"
    value: "IEEE 802.3af PoE · IEEE 802.3at PoE+ · 12 … 24 VDC"
  - group: "Alimentação e interfaces"
    label: "GPIO optoisolado"
    value: "4 × IN optoisoladas (máx. 24 VDC) · 4 × OUT optoisoladas (máx. 24 VDC / 50 mA)"
  - group: "Alimentação e interfaces"
    label: "Barramento de expansão modular"
    value: "Módulos laterais acopláveis para 4G LTE / GPS ou barramento RS-232 / CAN"
  - group: "Físico e ambiental"
    label: "Proteção contra intrusão"
    value: "IP20 (chassis base em alumínio/policarbonato)"
  - group: "Físico e ambiental"
    label: "Temperatura de operação"
    value: "-20 … +55"
    unit: "°C"
  - group: "Físico e ambiental"
    label: "Dimensões e peso"
    value: "180 × 125 × 29 · 430 g"
    unit: "mm"
documents:
  - title: "Nordic-ID-FR22-datasheet-1v5"
    docType: "datasheet"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/Nordic-ID-FR22-datasheet-1v5.pdf"
    version: "v1.0"
    lang: "EN"
  - title: "BRADY_FR22_RFID_Fixed_Reader_User_Guide"
    docType: "manual"
    file: "/uploads/catalog/brady-fr22-fixed-uhf-rfid-reader/BRADY_FR22_RFID_Fixed_Reader_User_Guide.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
  - kind: "case"
    translationKey: "rfid-logistics-implementation-guide"
---
## Visão geral de engenharia e função no sistema

O **Brady FR22** (desenvolvido sobre a plataforma industrial Nordic ID NUR2) é um leitor fixo RAIN UHF RFID compacto e modular, projetado para linhas de manufatura inteligente, portais automatizados de armazém, retalho e quiosques industriais personalizados. Com apenas **180 × 125 × 29 mm** e **430 g**, combina um motor RF Gen2v2 de **1.000 tags/s** com um computador **Linux embarcado** aberto, capaz de executar contentores **Docker** personalizados diretamente no edge.

Disponível na configuração padrão de **4 portas (`FR22`)** e na variante **4+1 (`FR22+1`)** com antena phased-array integrada orientável por software, o leitor disponibiliza ainda um barramento lateral proprietário para acoplar módulos **4G LTE / GPS** ou **RS-232 / CAN** sem gateways externos.

## Balanço de ligação RF e arquitetura de conectores SMA

Ao contrário da maioria dos leitores fixos norte-americanos que utilizam conectores RP-TNC, o Brady FR22 emprega **4 × portas coaxiais SMA Fêmea (50 Ω)** — exigindo cabos adaptadores SMA para RP-TNC ou SMA para N ao utilizar antenas painel padrão de terceiros. Sob a norma ETSI EN 302 208 (máx. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), calibre a potência TX conduzida $P_{\text{TX}}$ considerando a atenuação do cabo $L_{\text{cable}}$ e o ganho da antena circular $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Ajuste para portais ETSI:** Com um cabo LMR-240 de 3 m ($L_{\text{cable}} \approx 0,72\text{ dB}$ a 866 MHz) e uma antena de polarização circular de $8,5\text{ dBiC}$ (ganho linear efetivo $\approx 5,5\text{ dBi}$), a saída máxima ETSI de **+30,0 dBm (1 W)** do FR22 fornece $\approx 34,8\text{ dBm EIRP}$ — atingindo o limite legal de 2 W ERP com alimentação padrão **IEEE 802.3af PoE**.
* **Opção de antena integrada FR22+1:** Combina quatro portas SMA externas com uma antena multielemento incorporada controlável por software, permitindo cobertura aérea em portas individuais em conjunto com antenas laterais de zona.

## Matriz de alimentação, rede, GPIO e expansão modular

O FR22 reúne Ethernet cablada, rádios sem fios nativos, E/S optoisoladas industriais e expansão modular num único chassis de baixo perfil:

| Interface / Subsistema | Especificação técnica | Papel na integração industrial |
| :--- | :--- | :--- |
| **Ethernet e PoE / PoE+** | 10/100Base-T (RJ45) · IEEE 802.3af / 802.3at | Ligação de dados e alimentação num só cabo (PoE+ recomendado com módulos de expansão) |
| **Alimentação CC auxiliar** | Entrada em terminal industrial 12 … 24 VDC | Ligação direta a quadros PLC de 12 V / 24 V ou barramentos de AGV/empilhadores |
| **Sem fios nativo** | Wi-Fi integrado (802.11a/b/g/n) e Bluetooth 4.2 | Instalação sem cabos onde não existem pontos Ethernet |
| **GPIO optoisolado** | 4 × IN digitais (máx. 24 VDC) · 4 × OUT digitais (máx. 24 VDC / 50 mA) | Barreiras fotoelétricas, laços indutivos, colunas luminosas LED, encravamentos PLC |
| **Barramento de expansão lateral** | Interface modular acoplável | Adiciona modem **4G LTE + GNSS** ou portas série **RS-232 / CAN** |

*Nota ambiental:* O FR22 base possui grau de proteção **IP20**, sendo destinado a tetos interiores, armazéns de retalho ou quadros elétricos NEMA/IP65.

## Computação Edge e ecossistema de software

1. **Runtime de contentores Docker:** Os integradores podem implementar microserviços em Python, Node.js, C++ ou Go diretamente em contentores Docker isolados no leitor — realizando filtragem local de EPC, deteção de direção e escrita direta em bases de dados ERP/WMS.
2. **Protocolos IoT e industriais nativos:** A interface web integrada suporta publicação em broker **MQTT**, webhooks **HTTP/REST**, **EPCglobal LLRP** e a **Nordic ID NUR API** sem middleware externo.
3. **Gestão de frota:** Compatível com a plataforma cloud **Brady / Nordic ID RADEA** para telemetria remota, rotação de certificados e atualizações de firmware OTA.

## Perguntas frequentes (FAQ)

### Que tipo de cabos de antena são necessários para o Brady FR22?

O Brady FR22 utiliza conectores RF **SMA Fêmea** em vez de RP-TNC. Ao ligar antenas painel UHF RFID comerciais padrão (que normalmente terminam em conectores RP-TNC Fêmea ou Tipo N Fêmea), especifique cabos coaxiais com ficha **SMA Macho** na extremidade do leitor.

### Quando é necessário IEEE 802.3at (PoE+) em vez de PoE 802.3af padrão?

O leitor FR22 base opera à potência RF máxima com **IEEE 802.3af PoE** padrão. Contudo, se ligar módulos laterais de maior consumo (como o **modem celular 4G LTE**) ou alimentar sensores externos a partir do leitor, é necessário **IEEE 802.3at PoE+** (ou fonte externa de 12–24 VDC) para manter a reserva de potência.

### Como o Brady FR22 se compara ao Impinj R700?

Ambos os leitores executam Linux embarcado com alojamento de aplicações personalizadas, APIs MQTT/REST e LLRP. O **Impinj R700** oferece sensibilidade de receção superior de **-92/-93 dBm**, suporte Impinj Gen2X, Ethernet Gigabit e proteção IP50 para túneis de cais de alta velocidade. O **Brady FR22** destaca-se pela flexibilidade modular — oferecendo contentores **Docker** nativos, **Wi-Fi/Bluetooth** integrados, módulos acopláveis **4G LTE / CAN** e conectores **SMA** num formato mais compacto.
