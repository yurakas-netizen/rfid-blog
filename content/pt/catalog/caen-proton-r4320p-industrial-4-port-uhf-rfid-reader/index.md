---
title: "Leitor industrial UHF RFID de 4 portas CAEN Proton (Modelo R4320P, IP65)"
slug: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
description: "Leitor fixo industrial robusto RAIN UHF RFID de 4 portas em caixa de alumínio IP65 com +31,5 dBm de potência TX conduzida (ETSI), sensibilidade de -84 dBm, PoE ou alimentação industrial 9–36 VDC, RS-232 e Debian Linux embarcado."
translationKey: "caen-proton-r4320p-industrial-4-port-uhf-rfid-reader"
date: 2026-12-03T00:37:00Z
weight: 16
catalogType: "reader"
sku: "WR4320PXAAAA"
manufacturer: "CAEN RFID"
availability: "in_stock"
image: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Image01.webp"
showPrice: false
price: 0
currency: "EUR"
priceUnit: "/ un."
commentsMode: "all"
math: true
highlights:
  - "4 portas de antena RP-TNC monostáticas (50 Ω) que debitam até +31,5 dBm (1,4 W) de potência TX conduzida nas bandas ETSI"
  - "Chassis robusto em alumínio fundido com vedação IP65 para armazéns poeirentos, zonas de lavagem e ambientes fabris exigentes"
  - "Entrada CC industrial de gama alargada (9–36 VDC) juntamente com IEEE 802.3af PoE para empilhadores ou quadros PLC"
  - "Processador Atmel AT91SAM9G25 (ARM9 @ 400 MHz) com Debian Linux embarcado, scripting interno e suporte Java"
  - "8 linhas GPIO optoisoladas (4 IN / 4 OUT) mais porta série RS-232 para controlo direto de PLCs e linhas de automação"
tags:
  - "UHF RFID"
  - "CAEN RFID"
  - "IP65"
  - "Portal Industrial"
  - "PoE"
  - "RS-232"
specs:
  - group: "Características RF"
    label: "Banda de frequência (ETSI / FCC)"
    value: "865.600–867.600 (4 canais) / 902–928 (50 canais)"
    unit: "MHz"
  - group: "Características RF"
    label: "Potência de saída TX conduzida"
    value: "+10.0 … +31.5 (ETSI) / +10.0 … +30.0 (FCC)"
    unit: "dBm"
  - group: "Características RF"
    label: "Sensibilidade máxima de receção"
    value: "-84"
    unit: "dBm"
  - group: "Características RF"
    label: "Protocolos de interface aérea"
    value: "ISO/IEC 18000-63 · EPC Class 1 Gen 2 V2 (DRM)"
  - group: "Características RF"
    label: "Portas de antena"
    value: "4 × RP-TNC Fêmea (50 Ω)"
  - group: "Computação e software"
    label: "Processador e memória"
    value: "Atmel AT91SAM9G25 (ARM9 @ 400 MHz) · 128 MB RAM · 256 MB Flash"
  - group: "Computação e software"
    label: "Sistema operativo e aplicações locais"
    value: "Debian Linux embarcado · Motor de scripting integrado · Suporte Java"
  - group: "Computação e software"
    label: "Protocolos de integração"
    value: "CAEN RFID Easy2Read (TCP/IP, RS-232, USB) · LLRP · Web UI"
  - group: "Alimentação e interfaces"
    label: "Interfaces de rede e série"
    value: "Ethernet 10/100/1000Base-T · Série RS-232 · USB 2.0 Host"
  - group: "Alimentação e interfaces"
    label: "Opções de alimentação"
    value: "IEEE 802.3af PoE (máx. 12,95 W) ou 9 … 36 VDC (máx. 12 W)"
  - group: "Alimentação e interfaces"
    label: "GPIO optoisolado"
    value: "4 × IN optoisoladas · 4 × OUT optoisoladas (máx. 500 mA)"
  - group: "Físico e ambiental"
    label: "Proteção contra intrusão"
    value: "IP65 (invólucro em alumínio estanque a pó e jatos de água)"
  - group: "Físico e ambiental"
    label: "Temperatura de operação"
    value: "-20 … +55"
    unit: "°C"
  - group: "Físico e ambiental"
    label: "Dimensões e peso"
    value: "256 × 146 × 48 · 1,50 kg"
    unit: "mm"
documents:
  - title: "CAEN Proton (R4320P) — Datasheet"
    docType: "datasheet"
    file: "/uploads/catalog/caen-proton-r4320p-industrial-4-port-uhf-rfid-reader/Caen_R4320P_Proton_datasheet.pdf"
    version: "v1.0"
    lang: "EN"
linkedArticles:
  - kind: "comparison"
    translationKey: "rfid-readers-poe-protocols-classification"
  - kind: "guide"
    translationKey: "rfid-antenna-polarization-gain-beamwidth"
---
## Visão geral de engenharia e função no sistema

O **CAEN Proton (Modelo R4320P)** é o leitor fixo robusto de 4 portas RAIN UHF RFID de referência na gama da CAEN RFID, concebido especificamente para chãos industriais exigentes, cais de carga abertos, túneis de tapete rolante e estações embarcadas em empilhadores. Partilhando o comprovado núcleo de computação Debian Linux **ARM9 @ 400 MHz** do Quattro (R4321P), o Proton protege a eletrónica num chassis pesado em alumínio **IP65**, preparado para poeiras intensas, lavagens e temperaturas até **-20 °C**.

Além da estanqueidade ambiental, o Proton reforça as interfaces de automação industrial — duplicando as E/S optoisoladas para **4 entradas / 4 saídas**, adicionando uma porta série nativa **RS-232** para ligação direta a PLCs legados e aceitando alimentação de gama alargada **9 a 36 VDC** em paralelo com **IEEE 802.3af PoE**.

## Balanço de ligação RF e calibração de portais

Fornecendo até **+31,5 dBm (1,4 W)** de potência conduzida em regiões ETSI (+30,0 dBm FCC) e sensibilidade de receção de **-84 dBm** com filtragem Gen2 Dense Reader Mode (DRM), o Proton suporta cablagens coaxiais longas em portais de cais amplos:

$$\text{EIRP} = P_{\text{TX}} - L_{\text{cable}} - L_{\text{conn}} + G_{\text{ant}}$$

* **Configuração em portal de cais largo:** Sob a norma ETSI EN 302 208 (máx. 2 W ERP $\approx 35,15\text{ dBm EIRP}$), ao combinar 6 m de cabo coaxial LMR-240 ($L_{\text{cable}} \approx 1,45\text{ dB}$ a 866 MHz) com uma antena painel de polarização circular de $8,5\text{ dBiC}$ (ganho linear efetivo $\approx 5,5\text{ dBi}$), pode definir-se $P_{\text{TX}} = +31,0\text{ dBm}$ para alcançar o máximo ERP legal em ambos os lados de uma porta de carga de 3,5 m.
* **Multiplexagem de 4 portas de antena:** As quatro portas RP-TNC fêmea podem ser escalonadas independentemente por firmware com tempos de permanência, potências RF e perfis de sessão Gen2 (S0–S3) específicos para evitar leituras cruzadas entre zonas.

## Matriz de alimentação industrial, porta série e GPIO optoisolado

Projetado para ligar diretamente a sensores de fábrica, semáforos sinalizadores e controladores lógicos programáveis sem módulos de expansão externos:

| Interface | Especificação | Papel na integração industrial |
| :--- | :--- | :--- |
| **Ethernet / PoE** | 10/100/1000Base-T · IEEE 802.3af PoE | Rede Gigabit e alimentação PoE num único cabo |
| **Entrada CC alargada** | 9 … 36 VDC (máx. 12 W) | Ligação direta a baterias de empilhador 12 V / 24 V ou barramentos PLC |
| **GPI (4 entradas)** | Entradas digitais optoisoladas | Fotocélulas direcionais duplas, laços indutivos no piso, fins-de-curso |
| **GPO (4 saídas)** | Relés de estado sólido optoisolados (máx. 500 mA) | Colunas luminosas OK/Erro, desviadores pneumáticos, sirenes |
| **Série RS-232** | Interface série industrial | Comunicação direta ASCII/Easy2Read com PLCs legados e básculas |
| **USB 2.0 Host** | Porta host USB Type-A | Pens Wi-Fi/celulares aprovadas, leitores de códigos ou registo USB local |

## Computação Edge e ecossistema de software

1. **Debian Linux embarcado e scripting local:** Executa Linux completo em 256 MB Flash / 128 MB RAM com motor de scripting integrado e runtime Java — permitindo executar filtragem de tags, lógica direcional e reencaminhamento HTTP/TCP diretamente no leitor durante falhas de rede.
2. **Protocolo CAEN Easy2Read e SDKs:** API unificada para C, C#, Java e Python, garantindo 100% de portabilidade de código entre as famílias CAEN Quattro, Lepton4, Hex e Proton.
3. **Configurador Web e LLRP:** Interface em navegador para perfis RF, temporizações de antenas e regras GPIO, além de suporte padrão EPCglobal LLRP para middleware WMS de terceiros.

## Perguntas frequentes (FAQ)

### Quais são as principais diferenças entre o CAEN Proton (R4320P) e o Quattro (R4321P)?

Embora ambos partilhem o mesmo desempenho RF (+31,5 dBm conduzidos, -84 dBm de sensibilidade) e processador ARM9 Debian Linux, o **Proton (R4320P)** eleva a proteção de IP30 para **IP65**, amplia a temperatura mínima de operação de -10 °C para **-20 °C**, duplica o GPIO de 2-in/2-out para **4-in/4-out**, adiciona uma porta **RS-232** e aceita alimentação **9–36 VDC** em vez de 5 VDC fixos.

### O CAEN Proton pode ser montado diretamente num empilhador ou AGV?

Sim. A sua entrada de gama alargada **9–36 VDC** liga diretamente a sistemas elétricos de 12 V ou 24 V de veículos industriais sem conversores CC-CC externos, enquanto o chassis de alumínio **IP65** protege contra vibrações, poeiras e exposição exterior.

### O Proton atinge os +31,5 dBm completos quando alimentado por PoE padrão?

Sim. Tal como o Quattro e o Lepton4, o Proton debita toda a sua potência conduzida de **+31,5 dBm (1,4 W)** utilizando **IEEE 802.3af PoE** padrão (máx. 12,95 W), sem exigir um switch PoE+ 802.3at.
