---
title: "Leitor UHF RFID polivalente CAEN Hex (Modelo R1290I, PoE / USB)"
slug: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
description: "Leitor RAIN UHF RFID polivalente de secretária e parede com antena integrada de polarização circular, porta RP-TNC externa, ecrã OLED, conectividade PoE/USB e GPIO optoisolado."
translationKey: "caen-hex-r1290i-multipurpose-uhf-rfid-reader"
date: 2026-11-30T21:10:00Z
weight: 22
catalogType: "reader"
sku: "WR1290IEXAAA"
manufacturer: "CAEN RFID"
availability: "order"
image: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ un."
commentsMode: "all"
math: true
highlights:
  - "Antena integrada de polarização circular combinada com 1 porta RP-TNC externa para ampliar a cobertura"
  - "Potência RF programável de 8 dBm a 25 dBm ERP (ETSI) / 8,5 dBm a 25,5 dBm ERP (FCC) em passos de 1 dB"
  - "Conectividade dupla ao host: Ethernet 10/100Base-T com IEEE 802.3af PoE e USB 2.0 Hi-Speed"
  - "Ecrã OLED monocromático de estado integrado, teclado, sensor de proximidade, LEDs multicolor e avisador sonoro"
  - "4 linhas GPIO optoisoladas (2 IN / 2 OUT) para sensores de disparo externos e relés sinalizadores"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Leitor Integrado"
  - "PoE"
  - "Secretária e Parede"
specs:
  - group: "Características RF"
    label: "Banda de frequência (ETSI / FCC)"
    value: "865.600–867.600 (4 canais) / 902–928 (50 canais)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potência de saída RF radiada"
    value: "8 … 25 (ETSI) / 8,5 … 25,5 (FCC)"
    unit: "dBm ERP"
  - group: "Características RF"
    label: "Antenas"
    value: "Polarização circular integrada + 1 × RP-TNC Fêmea externa"
  - group: "Características RF"
    label: "Protocolos de interface aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2"
  - group: "Computação e interface de utilizador"
    label: "Protocolos de integração"
    value: "CAEN RFID Easy2Read (TCP/IP, USB Virtual COM) · Emulação de teclado"
  - group: "Computação e interface de utilizador"
    label: "Feedback local para operador"
    value: "Ecrã OLED · Teclado · Sensor de proximidade · 4 LEDs de estado · Buzzer"
  - group: "Alimentação e interfaces"
    label: "Interfaces de rede e USB"
    value: "Ethernet (RJ45) com IEEE 802.3af PoE · USB 2.0 Hi-Speed"
  - group: "Alimentação e interfaces"
    label: "Opções de alimentação"
    value: "IEEE 802.3af PoE ou 5 VDC via USB / Fonte externa"
  - group: "Alimentação e interfaces"
    label: "GPIO optoisolado"
    value: "2 × IN optoisoladas · 2 × OUT optoisoladas"
  - group: "Físico e ambiental"
    label: "Proteção contra intrusão"
    value: "IP30"
  - group: "Físico e ambiental"
    label: "Temperatura de operação"
    value: "-10 … +55"
    unit: "°C"
  - group: "Físico e ambiental"
    label: "Dimensões e peso"
    value: "220 × 170 × 25 · 475 g"
    unit: "mm"
documents:
  - title: "CAEN HEX (R1290I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-hex-r1290i-multipurpose-uhf-rfid-reader/Caen-R1290I-Data-Sheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Visão geral de engenharia e função no sistema

O **CAEN Hex (Modelo R1290I)** é um leitor RAIN UHF RFID polivalente e fino, projetado para pontos de leitura de curto a médio alcance — incluindo balcões de ponto de venda, armários hospitalares, estações de rastreio documental e passagens estreitas. Alojando uma **antena integrada de polarização circular** num invólucro plano de 25 mm juntamente com uma **porta RP-TNC externa**, cobre simultaneamente uma superfície principal de balcão e uma zona adjacente a partir de um único ponto PoE.

Ao contrário de leitores industriais sem interface visual, o Hex incorpora no painel frontal um **ecrã OLED, teclado, sensor de proximidade e quatro LEDs codificados por cor**, oferecendo confirmação visual e sonora imediata das leituras sem necessidade de monitor ligado.

## Cobertura de zona RF e calibração de potência

Programável em **passos de 1 dB** de **8 dBm a 25 dBm ERP** (ETSI) ou **8,5 dBm a 25,5 dBm ERP** (FCC), o Hex evita leituras parasitas em retaguardas de retalho densas e mesas de embalamento contíguas:

* **Antena circular interna:** Otimizada para zonas de leitura de campo próximo e secretária/parede até ~1,5–2 m, consoante o tamanho da tag e a atenuação configurada.
* **Porta de antena externa (RP-TNC):** Liga uma antena painel auxiliar linear ou circular para monitorizar o batente oposto da porta ou um nível de prateleira sem instalar um segundo leitor em rede.

## Matriz de alimentação, rede e interface de operador

| Interface / Recurso | Especificação | Papel na implementação |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100Base-T (RJ45) · IEEE 802.3af PoE | Dados e alimentação num único cabo para montagem fixa em parede/armário |
| **USB 2.0 Hi-Speed** | Dispositivo USB (alimentação via bus 5 VDC) | Ligação plug-and-play em posto de trabalho ou terminal POS |
| **GPIO optoisolado** | 2 × IN digitais · 2 × OUT digitais | Barreiras óticas, botoneiras, colunas sinalizadoras externas |
| **OLED e teclado** | OLED monocromático + botões táteis | Diagnóstico local de IP/estado e retorno em modo autónomo |
| **Sensor de proximidade** | Detetor ótico de presença integrado | Ativa o campo RF apenas quando um artigo ou operador se aproxima |

## Software e integração com host

1. **Protocolo CAEN Easy2Read e SDKs:** Total compatibilidade com a API unificada da CAEN em C, C#, Java e Python para integração transparente junto de leitores Quattro e Proton.
2. **Emulação de teclado HID:** Suporta injeção direta de caracteres EPC/ASCII via USB para ecrãs ERP/POS legados sem desenvolvimento de middleware.
3. **Configurador Web:** Interface HTTP integrada para ajustar níveis de potência TX, multiplexagem de antenas e regras de disparo por GPIO.

## Perguntas frequentes (FAQ)

### O CAEN Hex (R1290I) pode funcionar apenas alimentado por USB sem PoE?

Sim. Em estações de codificação de secretária ou balcões POS, o Hex funciona diretamente a partir da alimentação **USB de 5 VDC** enquanto comunica em USB 2.0. Em instalações fixas de parede ou remotas, comuta perfeitamente para **IEEE 802.3af PoE** via Ethernet.

### Como ajuda o sensor de proximidade em bancadas e quiosques?

Em instalações de secretária de leitura contínua, a emissão RF permanente pode ler acidentalmente artigos próximos ou gerar aquecimento. O **sensor de proximidade** integrado mantém o andar RF em repouso até um objeto ou mão entrar na zona de leitura, disparando a captura imediata.

### Posso ligar uma antena externa de longo alcance ao Hex?

O Hex dispõe de um conector **RP-TNC** externo em paralelo com a sua antena interna. Contudo, como a potência máxima está limitada a **25 dBm ERP** (médio alcance), portais largos de cais de carga (+31,5 dBm conduzidos) devem utilizar o **CAEN Quattro (R4321P)** ou o **Proton (R4320P)**.
