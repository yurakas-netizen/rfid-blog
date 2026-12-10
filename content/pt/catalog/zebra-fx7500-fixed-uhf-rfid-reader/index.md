---
title: "Leitor fixo UHF RFID Zebra FX7500 (2/4 portas, IP53)"
slug: "zebra-fx7500-fixed-uhf-rfid-reader"
description: "Leitor fixo compacto RAIN UHF RFID de 2 e 4 portas com sensibilidade monostática de -82 dBm, alimentação PoE/PoE+, certificação Plenum e arquitetura Linux embarcada."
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
priceUnit: "/ un."
commentsMode: "all"
math: true
highlights:
  - "2 ou 4 portas de antena RP-TNC monostáticas (50 Ω) com sensibilidade de receção de -82 dBm e até 1.200+ tags/s (FM0)"
  - "Até +31,5 dBm de saída RF conduzida (via PoE+ 802.3at ou 12–48 VDC) e +30,0 dBm via PoE padrão (802.3af)"
  - "Processador ARM TI AM3505 (600 MHz) com 256 MB DRAM / 512 MB Flash a executar Linux embarcado"
  - "2 entradas optoisoladas e 3 saídas optoisoladas em bloco de terminais industrial"
  - "Chassis compacto certificado Plenum (IP53) com ranhuras de fixação integradas e montagem VESA 75×75 mm"
tags:
  - "UHF RFID"
  - "Zebra"
  - "PoE"
  - "Portal de Retalho"
  - "Certificação Plenum"
specs:
  - group: "Características RF"
    label: "Banda de frequência (ETSI / FCC)"
    value: "865–868 / 902–928"
    unit: "MHz"
  - group: "Características RF"
    label: "Potência TX conduzida (PoE+ / CC)"
    value: "+10.0 … +31.5"
    unit: "dBm"
  - group: "Características RF"
    label: "Potência TX conduzida (PoE 802.3af)"
    value: "+10.0 … +30.0"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidade máxima de receção"
    value: "-82 (monostática)"
    unit: "dBm"
  - group: "Características RF"
    label: "Taxa máxima de leitura de tags"
    value: "1.200+ (modo FM0)"
    unit: "tags/s"
  - group: "Características RF"
    label: "Protocolos de interface aérea"
    value: "ISO/IEC 18000-63 (EPC Class 1 Gen 2 V2)"
  - group: "Características RF"
    label: "Portas de antena"
    value: "2 ou 4 × RP-TNC Fêmea (50 Ω)"
  - group: "Computação e software"
    label: "Processador e memória"
    value: "TI AM3505 (600 MHz) · 256 MB DRAM · 512 MB Flash"
  - group: "Computação e software"
    label: "Sistema operativo e APIs"
    value: "Linux embarcado · LLRP · Zebra RFID3 API · IoT Connector (MQTT/HTTP)"
  - group: "Computação e software"
    label: "Segurança de rede"
    value: "TLS 1.2 · FIPS 140-2 · HTTPS · SSH · SNMPv3"
  - group: "Alimentação e conectividade"
    label: "Interfaces de rede e USB"
    value: "Ethernet 10/100BaseT (RJ45) · USB Host (Type-A) · USB Client (Type-B)"
  - group: "Alimentação e conectividade"
    label: "Opções de alimentação"
    value: "PoE (802.3af) · PoE+ (802.3at) · +24 VDC (gama 12–48 VDC)"
  - group: "Alimentação e conectividade"
    label: "GPIO optoisolado"
    value: "2 × IN · 3 × OUT (Bloco de terminais)"
  - group: "Físico e ambiental"
    label: "Proteção contra intrusão e classificação"
    value: "IP53 · Certificado UL 2043 Plenum Area"
  - group: "Físico e ambiental"
    label: "Temperatura de operação"
    value: "-20 … +55"
    unit: "°C"
  - group: "Físico e ambiental"
    label: "Dimensões e peso"
    value: "195,6 × 149,9 × 43,2 · 0,86 kg"
    unit: "mm"
documents:
  - title: "Zebra FX7500 — Spec Sheet (EN)"
    docType: "datasheet"
    file: "/uploads/catalog/zebra-fx7500-fixed-uhf-rfid-reader/fx7500-spec-sheet-en-us.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Visão geral de engenharia e função no sistema

O **Zebra FX7500** é um leitor RAIN UHF RFID compacto de baixo perfil projetado para armazéns de retalho, portas de loja, armários hospitalares e instalações suspensas no teto. Certificado segundo as normas **UL 2043 Plenum Area**, pode ser instalado diretamente no interior de condutas de ventilação AVAC e tetos falsos sem caixas auxiliares resistentes ao fogo.

Disponível nas configurações monostáticas de **2 portas (`FX7500-2`)** e **4 portas (`FX7500-4`)**, utiliza a mesma arquitetura de computação Linux **TI AM3505 de 600 MHz** do modelo industrial FX9600 — suportando desduplicação de tags no leitor, **Zebra IoT Connector** (MQTT/HTTP) e **LLRP**, reduzindo o volume físico e o custo por ponto de leitura.

## Escalamento de potência RF e balanço de ligação regulamentar

O FX7500 limita a sua potência de transmissão conduzida a **+31,5 dBm** (face a +33,0 dBm no FX9600) e ajusta o teto máximo consoante a fonte de alimentação ligada:

* **PoE+ (IEEE 802.3at) ou CC externa (12–48 VDC):** Fornece a gama integral de **+10,0 dBm a +31,5 dBm** em todas as portas.
* **PoE padrão (IEEE 802.3af):** Limita a saída RF conduzida máxima a **+30,0 dBm** (1 W).

Ao calibrar portais sob a norma ETSI EN 302 208 (máx. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), considere a perda de inserção do cabo coaxial $L_{\text{cable}}$ e o ganho da antena circular $G_{\text{ant}}$:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* Utilizando um cabo LMR-195 curto de 2 m ($L_{\text{cable}} \approx 0,75\text{ dB}$ a 866 MHz) com uma antena painel de polarização circular de $8,5\text{ dBiC}$ (ganho linear efetivo $\approx 5,5\text{ dBi}$), definir $P_{\text{TX}} = +30,0\text{ dBm}$ atinge o máximo ERP legal com **PoE 802.3af** padrão, sem necessidade de atualizar switches para PoE+.

## Matriz de alimentação, rede e GPIO optoisolado

Todas as ligações estão agrupadas num único lado para montagem em parede, suporte VESA ($75 \times 75\text{ mm}$) ou acima do teto:

| Interface | Tipo de conetor | Especificação elétrica / protocolo | Papel na integração |
| :--- | :--- | :--- | :--- |
| **Ethernet / PoE** | RJ45 | 10/100BaseT · IEEE 802.3af / 802.3at | Dados para host (LLRP / MQTT / REST) e alimentação PoE principal |
| **Alimentação CC aux.** | Bloco de terminais / Jack | +24 VDC nominal (12 … 48 VDC) | Alimentação externa onde não há switches PoE |
| **GPI (2 entradas)** | Bloco de terminais | Entradas optoisoladas | Sensores de movimento em portas, disparadores por barreira ótica |
| **GPO (3 saídas)** | Bloco de terminais | Saídas optoisoladas | Sinalizadores LED de porta/EAS, avisadores sonoros |
| **USB Host / Client** | USB Type-A / Type-B | USB 2.0 Host e Dispositivo | Pens Wi-Fi/Bluetooth aprovadas ou configuração local |

*Nota sobre estanqueidade:* Ao contrário do FX9600, o FX7500 omite a porta série DB9 RS-232 e reduz o GPIO para 2 entradas / 3 saídas para manter as suas dimensões compactas de $195,6 \times 149,9\text{ mm}$.

## Software Edge e gestão de frota

1. **Zebra IoT Connector:** Agente embarcado que formata leituras filtradas em payloads JSON e as transmite por **MQTT** ou **HTTP/HTTPS POST** diretamente para plataformas cloud ou brokers locais.
2. **LLRP e Zebra RFID3 SDK:** Suporte padrão EPCglobal LLRP juntamente com SDKs em C, .NET e Java para aplicações personalizadas de inventário.
3. **123RFID Desktop:** Utilitário Windows de comissionamento para afinação de potência por porta de antena, testes de taxa de leitura e atualizações de firmware.

## Perguntas frequentes (FAQ)

### Quando devo escolher o Zebra FX7500 em vez do FX9600?

Escolha o **FX7500** para lojas de retalho, escritórios, armários hospitalares e portais de teto onde tamanho reduzido, menor custo, certificação **UL 2043 Plenum** e operação com **PoE 802.3af** padrão (+30,0 dBm) sejam prioridade. Escolha o **FX9600** para portas pesadas de armazém que necessitem de 8 portas de antena, maior sensibilidade (-86 dBm vs. -82 dBm), +33,0 dBm de saída ou integração série RS-232 com PLC.

### O FX7500 funciona à potência máxima num switch PoE 802.3af padrão?

Em **PoE 802.3af** padrão, o FX7500 debita até **+30,0 dBm** (1 W) — suficiente para atingir o limite legal de 2 W ERP nas regiões ETSI quando combinado com antenas padrão de 8,5 dBiC e cabos coaxiais curtos. Atingir **+31,5 dBm** requer **802.3at PoE+** ou fonte CC externa.

### O FX7500 inclui Wi-Fi ou RS-232 integrados?

Não. De origem, a conectividade de rede é Ethernet 10/100BaseT e não possui porta série DB9. A conectividade sem fios (Wi-Fi e Bluetooth) pode ser adicionada através de adaptadores USB suportados ligados à porta USB Type-A Host.
