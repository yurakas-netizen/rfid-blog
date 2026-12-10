---
title: "Leitores industriais RAIN RFID de 4 portas série Impinj R700 (PoE/PoE+, IP50)"
slug: "impinj-r700-series-uhf-reader"
description: "Leitores empresariais (R700v1, R700v2, R720) com suporte EPC Gen2v2 e Impinj Gen2X™, processamento edge em Linux, alimentação PoE/PoE+ e taxa de leitura até 1.100 tags/s."
translationKey: "impinj-r700-series-uhf-reader"
date: 2026-11-30T09:00:00Z
weight: 10
catalogType: "reader"
sku: "IPJ-R700-341 / IPJ-R700-341-B / IPJ-R720-343"
manufacturer: "Impinj"
availability: "order"
image: "/uploads/catalog/impinj-r700-series-uhf-reader/Image01_1.webp"
showPrice: false
currency: "EUR"
commentsMode: "all"
math: true
highlights:
  - "Suporte para EPCglobal UHF Gen2 v2 / ISO 18000-63 e protocolo Impinj Gen2X™"
  - "4 portas RP-TNC monostáticas (50 Ω) · taxa de leitura até 1.100 tags/s"
  - "Alimentação flexível: PoE (802.3af) ou PoE+ (802.3at) com negociação LLDP"
  - "SO Linux embarcado com suporte nativo REST API, LLRP e MQTT"
  - "Chassis em alumínio fundido, grau IP50, resistência a choques e vibrações MIL-STD-810G"
tags:
  - "UHF RFID"
  - "PoE+"
  - "IP50"
  - "Gen2X"
  - "Processamento Edge"
specs:
  - group: "Arquitetura RF"
    label: "Bandas de frequência"
    value: "ETSI: 865–868, 915–921 · FCC: 902–928 · Japão: 916.7–920.9"
    unit: "MHz"
  - group: "Arquitetura RF"
    label: "Potência de saída TX conduzida"
    value: "10 … 33 (passo de 0,25 dB, dependente da região)"
    unit: "dBm"
  - group: "Arquitetura RF"
    label: "Sensibilidade do recetor"
    value: "-93 (CISC típico 90% PSR), Ideal: -94"
    unit: "dBm"
  - group: "Arquitetura RF"
    label: "Protocolos de interface aérea"
    value: "EPCglobal UHF Gen2 v2 · ISO/IEC 18000-63 · Impinj Gen2X™"
  - group: "Arquitetura RF"
    label: "Portas de antena"
    value: "4 × RP-TNC monostáticas (50 Ω)"
  - group: "Arquitetura RF"
    label: "Taxa máxima de leitura"
    value: "até 1.100"
    unit: "tags/s"
  - group: "Computação e memória"
    label: "Processador"
    value: "R700v1/v2: Dual-Core 1 GHz · R720: Quad-Core 1,4 GHz ARM"
  - group: "Computação e memória"
    label: "Memória"
    value: "1 GB Flash · 1 GB RAM (LPDDR4 1,6 GHz no R700v2)"
  - group: "Computação e memória"
    label: "Partição de aplicações (CAP)"
    value: "256 MB (R700v1/R720) · 768 MB (R700v2)"
  - group: "Computação e memória"
    label: "Sistema operativo"
    value: "Linux seguro (kernel 6.6 ou 5.10) com firmware Impinj Octane"
  - group: "Alimentação e interfaces"
    label: "Rede e alimentação"
    value: "Ethernet 10/100/1000 BASE-T · PoE (802.3af) / PoE+ (802.3at)"
  - group: "Alimentação e interfaces"
    label: "Conectividade USB"
    value: "3 × Type-A Host · 1 × Micro USB Device"
  - group: "Alimentação e interfaces"
    label: "GPIO optoisolado"
    value: "2 × IN · 3 × OUT (Phoenix Contact 9 pinos 3,81 mm)"
  - group: "Mecânico e ambiental"
    label: "Proteção contra intrusão"
    value: "IP50 (Alumínio fundido)"
  - group: "Mecânico e ambiental"
    label: "Temperatura de operação"
    value: "-20 … +55 (a 31,5 dBm) / -20 … +50 (a 33 dBm)"
    unit: "°C"
  - group: "Mecânico e ambiental"
    label: "Dimensões e peso"
    value: "21,4 × 14,9 × 3,0 (sem suportes) · 0,96"
    unit: "cm / kg"
documents:
  - title: "Impinj R700 Series — Datasheet (v2.4)"
    docType: "datasheet"
    file: "/uploads/catalog/impinj-r700-series-uhf-reader/Impinj-R700-Series-RAIN-RFID-Readers-Datasheet-1-.pdf"
    version: "v2.4"
    lang: "EN"
linkedArticles:
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Visão geral de engenharia e função no sistema

A série Impinj R700 (R700v1, R700v2, R720) reúne leitores RAIN RFID empresariais de 4 portas concebidos para implementações IoT de elevado desempenho. Construídos com avançados núcleos RF compatíveis com EPC Gen2v2 e Impinj Gen2X™, debitam até 1.100 leituras/segundo com sensibilidade típica de receção de -93 dBm. O SO Linux embarcado proporciona um ambiente seguro e atualizável para processamento de dados no edge com suporte nativo MQTT, REST API e LLRP, dispensando middleware pesado.

## Balanço de ligação RF e calibração de potência

A potência máxima de transmissão conduzida é de 33 dBm (2 W) com alimentação PoE+. Nas regiões ETSI, o limite radiado regulamentar é de 2 W ERP (≈ 35,15 dBm EIRP face a um dipolo). Ao utilizar uma antena de polarização circular de 8 dBiC (ganho linear efetivo ≈ 5,5–6 dBi), a potência conduzida deve ser reduzida para ≈ 29 dBm de modo a cumprir os limites EIRP. Nas regiões FCC/SRRC, é permitida a saída conduzida integral de 33 dBm.

## Matriz de alimentação e GPIO

| Modelo | PoE (802.3af) | PoE+ (802.3at) | Nota |
| --- | --- | --- | --- |
| R700v1 | Suportado (máx. 30 dBm) | Suportado (máx. 33 dBm) | Negociação LLDP |
| R700v2 | Não suportado | Obrigatório (máx. 33 dBm) | Requer PoE+ em todos os modos |
| R720 | Suportado (máx. 20 dBm) | Suportado (máx. 33 dBm) | Negociação LLDP |

O GPIO (2 IN / 3 OUT) é totalmente optoisolado. Conetor: Phoenix Contact de 9 pinos, passo 3,81 mm. As entradas aceitam 3–30 V (Nível lógico 1) e as saídas permitem comutação até 1,5 A (Source/Sink).

## Perguntas frequentes (FAQ)

**O leitor pode ser alimentado via PoE padrão (802.3af)?**
Sim, nos modelos R700v1 e R720, mas a potência máxima de transmissão fica limitada (30 dBm e 20 dBm, respetivamente). O modelo R700v2 exige PoE+ para qualquer operação.

**O que oferece o suporte Impinj Gen2X™?**
Trata-se de uma evolução do padrão RAIN que acelera o inventário, aumenta o alcance de leitura e gere de forma eficiente grandes populações de tags, operando sem conflitos em conjunto com tags Gen2 padrão.

**Quanta memória interna está disponível no equipamento para aplicações personalizadas?**
A partição Custom Application Partition (CAP) disponibiliza 256 MB no R700v1/R720 e 768 MB no R700v2, permitindo implementar lógica robusta de processamento edge diretamente no leitor.
