---
title: "Leitor fixo UHF RFID CAEN Quattro (Modelo R4321P, 4 portas)"
slug: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
description: "Leitor fixo compacto RAIN UHF RFID de 4 portas com até +31,5 dBm de potência TX conduzida (ETSI), sensibilidade de receção de -84 dBm, IEEE 802.3af PoE, Debian Linux embarcado e GPIO optoisolado."
translationKey: "caen-quattro-r4321p-fixed-uhf-rfid-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "WR4321PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Image01.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "4 portas de antena RP-TNC monostáticas (50 Ω) com até +31,5 dBm (1,4 W) de potência TX conduzida nas bandas ETSI"
  - "Sensibilidade de receção de -84 dBm com gestão Gen2 Dense Reader Mode (DRM)"
  - "Alimentação num só cabo via IEEE 802.3af PoE (12,95 W) ou fonte externa 5 VDC (12 W)"
  - "Processador Atmel AT91SAM9G25 (ARM9 @ 400 MHz) com Debian Linux embarcado, scripting interno e suporte Java"
  - "4 linhas GPIO optoisoladas (2 IN / 2 OUT) em bloco de terminais de 10 pinos num chassis fino de 27 mm"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Leitor Fixo"
  - "PoE"
  - "Debian Linux"
  - "GPIO"
  - "IP30"
  - "Gen2v2"
specs:
  - group: "Características RF"
    label: "Banda de frequência (ETSI / FCC)"
    value: "865.600–867.600 (4 canais) / 902–928 (50 canais)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potência de saída TX conduzida"
    value: "Até +31,5 (1,4 W ETSI) / Até +30,0 (1 W FCC)"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidade máxima de receção"
    value: "-84"
    unit: "dBm"
  - group: "Computação e software"
    label: "Processador e sistema operativo"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · Debian Linux embarcado"
  - group: "Alimentação e interfaces"
    label: "Opções de alimentação"
    value: "IEEE 802.3af PoE (12,95 W) ou 5 VDC (12 W)"
  - group: "Físico e ambiental"
    label: "Dimensões e peso"
    value: "210 × 140 × 27 · 740 g"
    unit: "mm"
documents:
  - title: "CAEN Quattro (R4321P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/Caen_R4321P_Quattro_datasheet.pdf"
    lang: "EN"
  - title: "CAEN Quattro (R4321P) — Technical Information Manual (Rev. 05)"
    docType: "manual"
    file: "/uploads/catalog/caen-quattro-r4321p-fixed-uhf-rfid-reader/R4321P_Quattro_Technical-Information-Manual_Rev_05.pdf"
    version: "Rev. 05"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Visão geral de engenharia e função no sistema

O **CAEN Quattro (Modelo R4321P)** é um leitor fixo compacto de 4 portas RAIN UHF RFID projetado para portais de retalho, prateleiras inteligentes e pontos de passagem de armazém. Com um perfil fino de apenas **27 mm**, debita até **+31,5 dBm (1,4 W)** de potência conduzida em quatro portas RP-TNC monostáticas.

Equipado com um processador **ARM9 @ 400 MHz** e **Debian Linux** embarcado, o dispositivo suporta aplicações Java locais, scripting personalizado e ligação direta de periféricos USB sem necessitar de um PC externo.

## Especificações principais e interfaces

* **RF e alimentação:** Opera nas bandas ETSI/FCC com até +31,5 dBm de potência, sensibilidade de -84 dBm e alimentação padrão **IEEE 802.3af PoE** (12,95 W) ou 5 VDC.
* **Conectividade e E/S:** Integra Ethernet Gigabit, portas USB Host/Device e 2 entradas digitais optoisoladas / 2 saídas por relé de estado sólido em bloco de terminais de parafuso.
* **Ambiente:** Alojado num invólucro com classificação IP30 para operação interior de -10 °C a +55 °C.

## Perguntas frequentes (FAQ)

* **Exige PoE+ (802.3at)?** Não, a potência máxima de +31,5 dBm é atingida com **IEEE 802.3af PoE** padrão ou fonte 5 VDC.
* **Para que serve a porta USB Host?** Permite ligar periféricos externos como leitores de códigos de barras ou impressoras diretamente ao leitor baseado em Linux.
* **Como se compara ao CAEN Lepton4 (R4328P)?** Ambos partilham dimensões idênticas (210 × 140 × 27 mm), 4 portas RP-TNC e especificações PoE, enquanto o Lepton4 evolui para o chip Impinj E710 para melhorar a sensibilidade até -90 dBm.
