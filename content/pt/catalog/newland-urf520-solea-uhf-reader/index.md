---
title: "Leitor industrial UHF RFID Newland URF520 Solea (4 portas, PoE+, IP53)"
slug: "newland-urf520-solea-uhf-reader"
description: "Leitor industrial UHF RFID de 4 portas baseado no chip Impinj E710, com suporte PoE/PoE+, GPIO optoisolado, cache edge de 1000 tags e deteção automática de falha de antena."
translationKey: "newland-urf520-solea-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "URF520-SOLEA-4CH"
manufacturer: "Newland AIDC EMEA"
availability: "order"
image: "/uploads/catalog/newland-urf520-solea-uhf-reader/Image01.webp"
showPrice: false
price: 890
currency: "EUR"
priceUnit: "/ un."
commentsMode: "all"
math: true
highlights:
  - "Núcleo RF Impinj E710 · sensibilidade do recetor < -84 dBm · até 900 tags/s"
  - "4 portas TNC com deteção automática de presença e estado da antena"
  - "Alimentação flexível: CC 9–24 V, PoE (802.3af) ou PoE+ (802.3at), consumo de 10,5 W"
  - "Cache EPC integrada para 1000 tags com filtragem de duplicados no edge"
  - "Chassis em liga de alumínio IP53 · operação de -20…+60 °C · sensor de temperatura ambiente"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP53"
  - "Impinj E710"
  - "Filtragem Edge"
specs:
  - group: "Arquitetura RF"
    label: "Banda de frequência"
    value: "ETSI: 865–868 · FCC: 902–928 · SRRC: 920–925"
    unit: "MHz"
  - group: "Arquitetura RF"
    label: "Potência de saída"
    value: "5 … 33 (passo de ±1)"
    unit: "dBm"
  - group: "Arquitetura RF"
    label: "Sensibilidade do recetor"
    value: "< -84"
    unit: "dBm"
  - group: "Arquitetura RF"
    label: "Protocolos de interface aérea"
    value: "EPC C1 Gen2 (ISO/IEC 18000-6C)"
  - group: "Arquitetura RF"
    label: "Portas de antena"
    value: "4 × TNC (50 Ω) com deteção de presença"
  - group: "Arquitetura RF"
    label: "Alcance nominal de leitura"
    value: "> 14 (com antena de 8 dBi, tag ALN9740)"
    unit: "m"
  - group: "Arquitetura RF"
    label: "Taxa máxima de leitura"
    value: "≥ 900"
    unit: "tags/s"
  - group: "Arquitetura RF"
    label: "Modo de frequência"
    value: "FHSS (salto de frequência) ou FF (frequência fixa)"
  - group: "Processamento de dados"
    label: "Modos de leitura"
    value: "Tempo real (contínuo) ou por disparo (Trigger)"
  - group: "Processamento de dados"
    label: "Cache de tags"
    value: "1000 (filtragem de duplicados no dispositivo)"
  - group: "Processamento de dados"
    label: "Deteção de temperatura ambiente"
    value: "Sensor integrado de temperatura ambiental"
  - group: "Interfaces e alimentação"
    label: "Rede"
    value: "RJ-45 (10/100 Mbps) · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Interfaces e alimentação"
    label: "Interfaces série"
    value: "RS-232 · RS-485"
  - group: "Interfaces e alimentação"
    label: "USB"
    value: "USB-B (2.0 Full Speed)"
  - group: "Interfaces e alimentação"
    label: "GPIO"
    value: "4 × IN (optocoupler) · 4 × OUT (relé)"
  - group: "Interfaces e alimentação"
    label: "Entrada CC"
    value: "9 … 24 (nominal 12 V / 3 A)"
    unit: "VDC"
  - group: "Interfaces e alimentação"
    label: "Consumo de energia"
    value: "10,5"
    unit: "W"
  - group: "Mecânico e ambiental"
    label: "Invólucro"
    value: "Liga de alumínio (dissipação térmica eficiente)"
  - group: "Mecânico e ambiental"
    label: "Proteção contra intrusão"
    value: "IP53"
  - group: "Mecânico e ambiental"
    label: "Temperatura de operação"
    value: "-20 … +60"
    unit: "°C"
  - group: "Mecânico e ambiental"
    label: "Temperatura de armazenamento"
    value: "-40 … +85"
    unit: "°C"
  - group: "Mecânico e ambiental"
    label: "Humidade"
    value: "5–95 (sem condensação)"
    unit: "%"
  - group: "Mecânico e ambiental"
    label: "Dimensões (L×A×P)"
    value: "227 × 166 × 42 (com suporte: 256 × 166 × 42)"
    unit: "mm"
  - group: "Mecânico e ambiental"
    label: "Peso"
    value: "1,5"
    unit: "kg"
documents:
  - title: "Newland URF520 Solea — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/newland-urf520-solea-uhf-reader/urf520-solea.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Visão geral de engenharia e função no sistema

O Newland URF520 Solea é um leitor UHF industrial compacto baseado no chip Impinj E710, otimizado para caixas de autoatendimento, portas de cais de armazém e linhas de transporte. Suporta ligação simultânea de até 4 antenas via interfaces TNC, permitindo cobertura multizona a partir de um único controlador. A cache hardware integrada para 1000 EPCs filtra duplicados no edge, reduzindo a carga na rede a montante. Entradas GPIO optoisoladas e saídas por relé permitem integração direta com fotocélulas, laços indutivos e colunas sinalizadoras sem necessidade de PLCs intermédios.

## Balanço de ligação RF e calibração de potência

O alcance de >14 m é especificado para espaço aberto usando uma antena de 8 dBi e uma tag ALN9740. Nas regiões ETSI, os limites regulamentares fixam a potência radiada em 2 W ERP (≈ 33 dBm ERP ou 35,15 dBm EIRP face a um dipolo). Para uma antena de polarização circular com ganho de 8 dBiC (ganho linear efetivo ≈ 5,5–6 dBi), a potência TX conduzida máxima permitida deve ser reduzida para ≈ 27,5–28 dBm para cumprir os limites EIRP. Nas regiões FCC/SRRC, é permitida a saída conduzida integral de 33 dBm (2 W).

## Modos de leitura e filtragem no edge

- **Modo em tempo real:** Varrimento contínuo com envio imediato de dados via TCP-IP ou portas série.
- **Modo por disparo (Trigger):** A leitura ativa-se apenas mediante sinal externo (ex.: interrupção de cortina de luz), assegurando alinhamento temporal preciso do evento.
- **Cache local:** A memória interna armazena até 1000 EPCs únicos, suprimindo leituras repetidas da mesma tag dentro do campo da antena e poupando CPU e largura de banda do host.

## Matriz de alimentação e interfaces

| Fonte de alimentação | Especificação | Nota |
| --- | --- | --- |
| PoE+ (802.3at) | Até 30 W via RJ-45 | Recomendado para cablagem simplificada (dados + energia num só cabo) |
| PoE (802.3af) | Até 15,4 W via RJ-45 | Totalmente suportado graças ao baixo consumo do equipamento (10,5 W) |
| Adaptador CC | 9–24 VDC (12 V / 3 A nominal) | Alimentação redundante ou principal via bloco de terminais |

A matriz GPIO 4 IN / 4 OUT é totalmente optoisolada, protegendo a lógica do leitor contra ruído elétrico industrial e picos de tensão de máquinas externas.

## Perguntas frequentes (FAQ)

**O URF520 deteta antenas desligadas ou avariadas?**
Sim. O equipamento deteta automaticamente a presença e o estado operacional de cada antena ligada. Caso ocorra rutura de cabo, oxidação de contacto ou desajuste de impedância, o sistema sinaliza imediatamente uma falha, evitando rastreios manuais de cabos.

**Como o URF520 lida com duplicados durante leitura contínua?**
A cache hardware de 1000 tags filtra leituras repetidas diretamente no leitor. Apenas tags novas ou com alteração de estado são reencaminhadas pela rede, poupando largura de banda e recursos do servidor.

**O dispositivo pode ser alimentado apenas via PoE sem fonte externa?**
Sim. O consumo típico é de 10,5 W, enquadrando-se folgadamente no orçamento de 802.3af (15,4 W) e facilmente em 802.3at (PoE+, 30 W). Uma entrada CC separada só é necessária para redundância ou em locais sem switch PoE.
