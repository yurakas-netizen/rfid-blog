---
title: "Leitor de secretária UHF RFID CAEN Slate3 (Modelo R1353I, USB-C)"
slug: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
description: "Leitor de secretária fino alimentado por USB-C RAIN UHF RFID com antena integrada de polarização circular, núcleo RF Impinj E310 (Lepton3), emulação nativa de teclado HID, entrada de disparo físico/externo e alcance até 1 m."
translationKey: "caen-slate3-r1353i-desktop-uhf-rfid-reader"
date: 2026-12-03T01:03:00Z
weight: 28
catalogType: "reader"
sku: "WR1353IEXAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ un."
commentsMode: "all"
math: true
highlights:
  - "Construído em torno do módulo UHF Lepton3 da CAEN (CI leitor Impinj E310) com antena integrada de polarização circular"
  - "Potência de saída RF ajustável de -5 a +20 dBm (ETSI ERP) / -3 a +22 dBm (FCC EIRP) para zonas controladas até 1 m"
  - "Alimentação e comunicação num único cabo USB 2.0 Type-C (5 VDC, sem fonte de alimentação externa)"
  - "Dois perfis de funcionamento: emulação de teclado USB HID sem drivers e protocolo série/API CAEN Easy2Read"
  - "Botão de disparo físico integrado, entrada jack de 3,5 mm para disparo externo, buzzer bitonal, LEDs de estado e vibração háptica"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "Leitor de Secretária"
  - "Impinj E310"
  - "USB-C"
  - "HID"
specs:
  - group: "Características RF"
    label: "Banda de frequência (ETSI / FCC)"
    value: "865.600–867.600 (4 canais) / 902–928 (50 canais)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potência de saída RF radiada"
    value: "-5 … +20 (ETSI ERP) / -3 … +22 (FCC EIRP)"
    unit: "dBm"
  - group: "Características RF"
    label: "Arquitetura do núcleo RF"
    value: "Módulo CAEN Lepton3 (CI RAIN RFID Impinj E310)"
  - group: "Características RF"
    label: "Alcance nominal de leitura"
    value: "até 1,0 (dependente da tag e potência)"
    unit: "m"
  - group: "Características RF"
    label: "Antena integrada"
    value: "Antena patch interna de polarização circular"
  - group: "Características RF"
    label: "Protocolos de interface aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2"
  - group: "Computação e software"
    label: "Perfis de operação"
    value: "Emulação de teclado USB HID · CAEN Easy2Read (USB Virtual COM)"
  - group: "Computação e software"
    label: "Configuração e SDKs"
    value: "R1353I Configuration Tool · Easy Controller · SDKs C / C# / Java / Python"
  - group: "Alimentação e interfaces"
    label: "Interface de host e alimentação"
    value: "Dispositivo USB 2.0 Type-C (alimentado por bus 5 VDC, máx. 3,5 W)"
  - group: "Alimentação e interfaces"
    label: "Disparo e feedback ao operador"
    value: "Botão integrado · Jack de disparo externo 3,5 mm · LEDs · Buzzer · Vibração"
  - group: "Físico e ambiental"
    label: "Proteção contra intrusão"
    value: "IP30 (base de secretária ultrafina em ABS/policarbonato)"
  - group: "Físico e ambiental"
    label: "Temperatura de operação"
    value: "-10 … +55"
    unit: "°C"
  - group: "Físico e ambiental"
    label: "Dimensões e peso"
    value: "178 × 140 × 17 · 220 g"
    unit: "mm"
documents:
  - title: "CAEN Slate3 (R1353I) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-slate3-r1353i-desktop-uhf-rfid-reader/CAENRFID_R1353_Slate3_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Visão geral de engenharia e função no sistema

O **CAEN Slate3 (Modelo R1353I)** é um leitor de secretária RAIN UHF RFID ultrafino (**17 mm** de altura) concebido para balcões de ponto de venda em retalho, estações de gravação de tags, balcões de empréstimo em bibliotecas e pontos de registo hospitalares. Baseado no módulo UHF **Lepton3** da CAEN (**CI leitor Impinj E310**) com antena de polarização circular integrada, assegura leituras rápidas unitárias ou em pequenos lotes até **1,0 m** através de um único cabo **USB 2.0 Type-C**, sem adaptador CC externo.

Como leitores UHF de secretária sem blindagem sofrem frequentemente de leituras indesejadas de artigos em prateleiras ou bancadas vizinhas, o Slate3 combina ampla atenuação de potência (até **-5 dBm ERP**) com um **botão tátil integrado** e um **jack de 3,5 mm para disparo externo** (pedais ou sensores óticos), garantindo que a emissão RF ocorre apenas quando um item é intencionalmente colocado sobre o tapete de leitura.

## Conformação da zona RF e atenuação de potência

Ao contrário dos leitores de portal calibrados para máximo alcance de campo distante, o Slate3 é afinado para zonas controladas de campo próximo e curto alcance em bancada:

* **Ampla gama dinâmica de atenuação:** A potência radiada é programável em passos de 1 dB de **-5 dBm a +20 dBm ERP** (ETSI `R1353IE`, 865,6–867,6 MHz) ou **-3 dBm a +22 dBm EIRP** (FCC `R1353IU`, 902–928 MHz), permitindo reduzir a bolha de leitura a poucos centímetros para codificação unitária ou expandi-la até ~1,0 m para leitura de cestos completos.
* **Polarização circular:** A antena patch interna elimina pontos mortos de orientação quando peças de vestuário, documentos ou caixas são pousados planos ou verticais sobre o leitor.

## Matriz de interfaces de hardware, disparos e feedback ao operador

Todas as comunicações com o host, alimentação e sinais de disparo externos convergem de forma limpa no chassis de secretária:

| Interface / Recurso | Especificação elétrica / protocolo | Papel na integração em balcão e posto de trabalho |
| :--- | :--- | :--- |
| **Porta USB Type-C** | USB 2.0 Device · alimentado a 5 VDC (máx. 3,5 W) | Cabo único para alimentação e dados (teclado HID ou Virtual COM) |
| **Disparo integrado** | Botão tátil na superfície superior | Controlo manual premir-para-ler / premir-para-gravar em caixas POS |
| **Jack de disparo externo** | Entrada auxiliar TRS de 3,5 mm | Liga pedais industriais ou sensores óticos de presença |
| **Feedback multimodal** | LEDs de estado + Buzzer bitonal + Motor de vibração | Alertas sonoros, visuais e táteis distintos em ambientes ruidosos |

## Perfis de operação e integração de software

1. **Emulação de teclado USB HID sem drivers:** De fábrica, o Slate3 enumera-se como um teclado USB padrão em Windows, Linux, macOS e Android — injetando strings EPC, TID ou memória de utilizador formatadas diretamente no campo de cursor ativo do ERP, WMS ou navegador, com prefixos/sufixos e temporizadores anti-duplicado configuráveis.
2. **Protocolo CAEN Easy2Read e SDKs:** Ao comutar para o perfil Virtual COM, expõe a API binária completa **Easy2Read** (com bibliotecas nativas para C, C#, Java e Python), desbloqueando comissionamento rápido de tags, escrita EPC, bloqueio por palavra-passe/kill e filtragem por RSSI.
3. **R1353I Configuration Tool e Easy Controller:** Utilitários Windows para testar operações de leitura/escrita, ajustar atenuação RF, configurar disparos e atualizar firmware via USB-C.

## Perguntas frequentes (FAQ)

### Em que difere o CAEN Slate3 (R1353I) do CAEN Hex (R1290I)?

O **Slate3 (R1353I)** é uma base de secretária dedicada **USB-C** com núcleo RF Impinj E310, emulação HID sem drivers, entradas de disparo por botão/pedal e feedback háptico. O **Hex (R1290I)** é um leitor polivalente de parede/balcão que adiciona **Ethernet com PoE**, **porta de antena externa RP-TNC**, **4 linhas GPIO optoisoladas** e **ecrã OLED**.

### O Slate3 consegue gravar e bloquear dados EPC ou é apenas de leitura?

Embora o perfil padrão **USB HID** seja apenas de leitura para injeção de teclado, a comutação para o modo série **Easy2Read** disponibiliza capacidades completas de leitura, escrita, bloqueio por palavra-passe e comando kill nos bancos EPC, TID e memória de utilizador.

### Como evitar que o Slate3 leia inventário etiquetado em prateleiras adjacentes?

É possível combinar dois controlos integrados: reduzir a potência RF radiada até **-5 dBm ERP** através do utilitário de configuração para limitar a leitura à superfície da base e configurar o leitor para emitir RF apenas quando o **botão superior** ou um **pedal externo de 3,5 mm** for acionado.
