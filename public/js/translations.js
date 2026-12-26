/**
 * Feature: Multilingual Translations, Quick Mobility Guide & Legal Content Dictionary
 *
 * Stores all user-facing strings for the "Mobilidade em Braga" portal across
 * four languages: Portuguese (pt), English (en), Spanish (es), and French (fr).
 * Covers the document title, meta description, hero header, segmented tabs,
 * instant search prompts, PWA install & offline labels, Quick Mobility Guide
 * modal content, GPS key-spot shortcuts, soft mobility, campervan areas, live
 * traffic, multimodal planners, service card labels & subtitles, footer labels,
 * and the complete GDPR / Privacy Policy modal.
 *
 * Use cases:
 * - Switching the entire UI seamlessly between PT, EN, ES, and FR.
 * - Giving international tourists clear subtitles explaining local services.
 * - Offering an offline-readable Quick Mobility Guide in the visitor's language.
 */

import { EXTRA_TRANSLATIONS } from './translationsExtra.js';
import {
  TOURISM_TRANSLATIONS,
  TOURISM_TEXT_BINDINGS,
  TOURISM_HTML_BINDINGS
} from './translationsTourism.js';

export const TRANSLATIONS = {
  pt: {
    pageTitle: 'Mobilidade em Braga — Visit Braga',
    metaDescription: 'Planeie a sua viagem para Braga e desloque-se facilmente na cidade: comboios, autocarros, portagens, aeroporto, TUB, táxis, estacionamento, autocaravanas e Bom Jesus.',
    title: 'Mobilidade em Braga',
    description: 'Planeie a sua viagem e desloque-se na cidade:',
    quickGuideBtn: 'Guia Rápido',
    pwaInstallBtn: 'Instalar App',
    offlineBannerText: 'Modo offline — Guia rápido, linhas e contactos disponíveis.',
    btnArrive: 'Viajar para Braga',
    btnArriveSub: 'Comboios, autocarros, carro, trânsito e aeroporto',
    btnAround: 'Na Cidade',
    btnAroundSub: 'TUB, GPS pontos-chave, Bom Jesus, a pé e estacionamento',
    tabArrive: 'Viajar para Braga',
    tabAround: 'Na Cidade',
    labelBack: 'Início',
    brandHomeAria: 'Voltar ao ecrã inicial — Visit Braga',
    searchPlaceholder: 'Procurar: portagens, aeroporto, Bom Jesus, autocaravanas...',
    searchAriaLabel: 'Procurar serviços de mobilidade',
    searchClearAria: 'Limpar pesquisa',
    searchEmptyText: 'Nenhum serviço encontrado nesta secção.',
    searchSwitchBtn: 'Ver resultados na outra secção',
    langAriaLabel: 'Alterar idioma',
    externalLinkTitle: 'Abre num novo separador',

    // Headings
    trainHeading: "<i class='fas fa-train' aria-hidden='true'></i> Comboios & Planeador",
    busHeading: "<i class='fas fa-bus' aria-hidden='true'></i> Autocarros",
    tollsHeading: "<i class='fas fa-road' aria-hidden='true'></i> Automóvel & Trânsito",
    planeHeading: "<i class='fas fa-plane-departure' aria-hidden='true'></i> Avião",
    rentacarHeading: "<i class='fas fa-car' aria-hidden='true'></i> Rent-a-Car",
    carpoolHeading: "<i class='fas fa-car-side' aria-hidden='true'></i> Viagens Partilhadas",
    tubLiveHeading: "<i class='fas fa-clock' aria-hidden='true'></i> Horários TUB em Tempo Real",
    urbanHeading: "<i class='fas fa-city' aria-hidden='true'></i> Transportes Públicos",
    keySpotsHeading: "<i class='fas fa-location-crosshairs' aria-hidden='true'></i> Pontos-Chave (GPS)",
    sanctuariesHeading: "<i class='fas fa-mountain' aria-hidden='true'></i> Bom Jesus & Sameiro",
    softMobilityHeading: "<i class='fas fa-person-walking' aria-hidden='true'></i> A Pé & Bicicleta",
    taxisHeading: "<i class='fas fa-taxi' aria-hidden='true'></i> Táxis e TVDE",
    parkingHeading: "<i class='fas fa-square-parking' aria-hidden='true'></i> Estacionamento & Autocaravanas",
    evHeading: "<i class='fas fa-charging-station' aria-hidden='true'></i> Postos de Carregamento",
    fuelHeading: "<i class='fas fa-gas-pump' aria-hidden='true'></i> Postos de Combustível",

    // Contextual tips
    tipCar: 'Aceda a Braga pelas autoestradas A3 (Porto/Valença) e A11 (Guimarães/Barcelos). Consulte a secção Portagens e Pagamentos abaixo antes de viajar.',
    tollsGuideHeading: "<i class='fa-solid fa-credit-card' aria-hidden='true'></i> Portagens e Pagamentos",
    tollsGuideIntro: 'Se vai conduzir em Portugal, encontrará dois tipos de autoestradas:',
    tollsManualTitle: '1) Portagens Manuais',
    tollsManualDesc: 'São as mais tradicionais: existem cabines onde pode parar e pagar a portagem, em dinheiro ou com cartão bancário. Basta escolher sempre as faixas assinaladas como «pagamento». Caso não possua dispositivo «Via Verde», siga sempre a faixa com a barreira à saída.',
    tollsManualLaneOk: 'Faixas com barreira / Pagamento (dinheiro ou cartão)',
    tollsManualLaneWarn: 'Faixa verde «V» exclusiva para dispositivo Via Verde',
    tollsElectronicTitle: '2) Portagens Eletrónicas (ex-SCUT)',
    tollsElectronicIntroHtml: 'Aqui não há cabines, apenas pórticos que registam automaticamente a matrícula do veículo. Pode consultar o <a href="https://infraestruturas.maps.arcgis.com/apps/webappviewer/index.html?id=b2fe6aea0090417a9eb5a35799baae8e" target="_blank" rel="noopener noreferrer">mapa das autoestradas com portagem eletrónica aqui</a>. Nestes casos, o pagamento tem de ser feito de forma eletrónica ou antecipada. Para veículos estrangeiros existem várias opções:',
    tollsEasytollDescHtml: 'Associa a matrícula do carro ao seu cartão bancário. Pode aderir online antes da viagem ou logo ao entrar em Portugal através do site <a href="https://www.portugaltolls.com/" target="_blank" rel="noopener noreferrer">Portugal Tolls</a>, num dos pontos EasyToll instalados junto à fronteira (geralmente na primeira área de serviço). Pode consultar a localização dos pontos EasyToll junto à fronteira <a href="https://www.portugaltolls.com/sites/default/files/2026-02/Mapas_Geral_2026_1.pdf" target="_blank" rel="noopener noreferrer">neste mapa</a>.',
    tollsTollcardDescHtml: 'Cartão pré-pago que pode comprar online (<a href="https://www.tollcard.pt/" target="_blank" rel="noopener noreferrer">tollcard.pt</a>), em estações de serviço ou em balcões dos correios (CTT). Funciona como saldo: basta ativar com um SMS e fica associado à matrícula. Pode usar mais de um cartão na mesma matrícula. Para consultar o saldo disponível, verifique <a href="https://www.tollcard.pt/fapes/app/consultarsaldo.jsf" target="_blank" rel="noopener noreferrer">neste link</a>, colocando o número de matrícula e a sua chave de ativação.',
    tollsViaverdeDescHtml: 'Se já for utilizador deste sistema em Portugal (<a href="https://www.viaverde.pt/" target="_blank" rel="noopener noreferrer">Via Verde</a>), Espanha (Via T) ou França (Télépéage), pode circular sem preocupações. Nas portagens manuais basta usar as faixas «Via Verde» e, nas eletrónicas, o débito é feito automaticamente.',
    tollsScutSignCaption: 'Antes de chegar a uma portagem eletrónica (ex-SCUT) vai encontrar este sinal.',
    tollsTipsTitle: '3) Dicas Importantes',
    tollsTipsViaverdeHtml: 'Não utilize as faixas «Via Verde» se não tiver este dispositivo. Caso acabe por passar por uma destas faixas, poderá depois efetuar o seu pagamento sem multa num posto Via Verde, nos correios (CTT) ou em <a href="https://www.pagamentodeportagens.pt/" target="_blank" rel="noopener noreferrer">pagamentodeportagens.pt</a> até 15 dias.',
    tollsViaverdeSignCaption: 'As faixas «Via Verde» encontram-se marcadas com este símbolo verde «V», como demonstrado na imagem.',
    tollsTipsReceipt: 'Guarde sempre o comprovativo da adesão ao EasyToll ou do carregamento do TollCard.',
    tollsTipsClosing: 'Com qualquer uma das opções, a viagem até Braga e pelo resto do país torna-se prática e cómoda.',
    subgroupTollsLinks: 'Adesão e Pagamentos Online',
    subgroupTollsLinksHint: 'Portais oficiais para veículos nacionais e estrangeiros',
    tipPlane: 'O Aeroporto do Porto (OPO) fica a cerca de 45 min de Braga, com ligação direta de autocarro (GetBus) ou comboio (CP).',
    tipSanctuaries: 'A Linha 2 dos TUB liga o centro ao Elevador do Bom Jesus; a Linha 88 continua até ao Santuário do Sameiro.',
    tipWalking: 'O Centro Histórico de Braga é amplamente pedonal: a Estação CP fica a ~10 min e a Central de Autocarros a ~8 min a pé do centro.',

    // Card titles
    cp: 'CP - Comboios',
    rome2rio: 'Rome2Rio (Planeador)',
    cctb: 'Centro Coordenador',
    re: 'Rede Expressos',
    flix: 'FlixBus',
    get: 'GetBus (Aeroporto)',
    cavado: 'Cávado Mobilidade',
    ave: 'AVE Mobilidade',
    tolls: 'PT Tolls / EasyToll',
    tollcard: 'TollCard',
    viaverde: 'Via Verde Go Toll',
    tollsFines: 'Portagens em Falta',
    directionsBraga: 'Direções para Braga',
    wazeTraffic: 'Waze (Trânsito em Braga)',
    ana: 'Aeroporto do Porto',
    skyscanner: 'Skyscanner',
    googleFlights: 'Google Flights',
    rentalcars: 'Rentalcars',
    kayak: 'Kayak (Carros)',
    blablacar: 'BlaBlaCar',
    tub: 'TUB (Autocarros Urbanos)',
    tubMap: 'TUB — Mapa Interativo',
    moovit: 'Moovit (Braga)',
    spotTouristOffice: 'Posto de Turismo',
    spotTrainStation: 'Estação de Comboios (CP)',
    spotBusTerminal: 'Central de Camionagem',
    spotHistoricCenter: 'Centro Histórico / Sé',
    bomJesusElevator: 'Elevador do Bom Jesus',
    bomJesusTransit: 'Autocarro para o Bom Jesus',
    sameiroTransit: 'Autocarro para o Sameiro',
    walkingMap: 'Centro Histórico a Pé',
    cyclingNetwork: 'Rede Ciclável de Braga',
    subgroupTaxis: 'Táxis',
    subgroupTaxisHint: 'Chamada direta ou website oficial',
    subgroupTvde: 'Serviços TVDE',
    subgroupTvdeHint: 'Viagens pedidas através de aplicação móvel',
    subgroupParkingGeneral: 'Parques & Autocaravanas',
    subgroupParkingMeters: 'Parquímetros Exteriores',
    subgroupParkingMetersHint: 'Pagamento no parquímetro ou via app',
    bragataxis: 'Braga Táxis',
    economicotaxis: 'Eco-Nómico Táxis',
    taxi24: 'Taxi24',
    taxibraga: 'TaxiBraga',
    taxisandique: 'Táxis Andique',
    bolt: 'Bolt',
    pop: 'POP',
    uber: 'Uber',
    parkingCar: 'Estacionamento (Automóvel)',
    parkingBike: 'Estacionamento (Bicicletas)',
    park4night: 'Autocaravanas (Park4Night)',
    parkingMetersDesc: 'Os visitantes podem pagar o estacionamento à superfície nos parquímetros ou, de forma mais cómoda, através das apps iParque, Via Verde Estacionar ou EasyPark — iniciando, prolongando ou terminando com alguns toques no telemóvel.',
    parkingRatesTitle: 'Preços do estacionamento',
    rate15minLabel: '15 minutos',
    rate1hLabel: '1 hora',
    rate2hLabel: '2 horas',
    viaverdeEstacionar: 'Via Verde Estacionar',
    iparqueDriver: 'iParque Driver',
    mobie: 'Rede Mobi.e',
    electromaps: 'Electromaps',
    tesla: 'Tesla',
    plugshare: 'PlugShare',
    chargemap: 'Charge Map',
    opencharge: 'Open Charge',
    dgeg: 'DGEG (Combustível)',
    maisgasolina: 'Mais Gasolina',
    googleGas: 'Google Maps (Braga)',

    // Card subtitles
    subCp: 'Comboios urbanos (Porto) e Alfa Pendular',
    subRome2rio: 'Combinar voo, comboio e autocarro até Braga',
    subCctb: 'Terminal rodoviário central de Braga',
    subRe: 'Ligações nacionais de longo curso',
    subFlix: 'Rotas nacionais e internacionais',
    subGet: 'Ligação direta Aeroporto do Porto ↔ Braga',
    subCavado: 'Autocarros intermunicipais da região do Cávado',
    subAve: 'Autocarros intermunicipais da região do Ave',
    subTolls: 'Guia e adesão a portagens eletrónicas',
    subTollcard: 'Cartão pré-pago e consulta de saldo',
    subViaverde: 'Pagamento de portagens para visitantes',
    subTollsFines: 'Consulta e regularização até 15 dias',
    subDirectionsBraga: 'Traçar rota de carro no Google Maps',
    subWazeTraffic: 'Condições de trânsito e alertas em direto',
    subAna: 'Informações de voos e acessos (OPO)',
    subSkyscanner: 'Comparador de voos para o Porto',
    subGoogleFlights: 'Pesquisa de tarifas e horários de voos',
    subRentalcars: 'Comparador de aluguer de automóveis',
    subKayak: 'Pesquisa de rent-a-car em Portugal',
    subBlablacar: 'Boleias partilhadas entre cidades',
    subTub: 'Rede municipal de autocarros de Braga',
    subTubMap: 'Mapa de linhas, paragens e autocarros',
    subMoovit: 'Planeador multimodal de autocarros e comboios',
    subSpotTouristOffice: 'Av. da Liberdade · Direções GPS a pé',
    subSpotTrainStation: '~10 min a pé do centro · Direções GPS',
    subSpotBusTerminal: '~8 min a pé do centro · Direções GPS',
    subSpotHistoricCenter: 'Zona pedonal · Direções GPS a pé',
    subBomJesusElevator: 'Funicular histórico movido a água',
    subBomJesusTransit: 'TUB Linha 2 · Rotas em tempo real',
    subSameiroTransit: 'TUB Linha 88 · Rotas em tempo real',
    subWalkingMap: 'Navegação pedonal para a Praça da República',
    subCyclingNetwork: 'Ciclovias e pontos de apoio ciclável',
    subBragataxis: 'Central de táxis 24h · bragataxis.pt',
    subEconomicotaxis: 'Táxis em Braga · economicotaxis.pt',
    subTaxi24: 'Serviço de táxis 24h · Facebook',
    subTaxibraga: 'Táxis em Braga · taxibraga.pt',
    subTaxisandique: 'Táxis e transfers · taxisbraga.pt',
    subBolt: 'Serviço TVDE via aplicação · bolt.eu',
    subPop: 'Plataforma TVDE portuguesa · vaidepop.pt',
    subUber: 'Serviço TVDE via aplicação · uber.com',
    subParkingCar: 'Parques, horários, tarifas e apps de pagamento em Braga',
    subParkingBike: 'Mapa de estacionamento ciclável',
    subPark4night: 'Áreas de serviço e pernoita em Braga',
    subViaverdeEstacionar: 'Iniciar, prolongar ou terminar estacionamento na app',
    subIparqueDriver: 'Pagamento móvel de parquímetros em Braga',
    subMobie: 'Rede pública nacional de carregamento',
    subElectromaps: 'Mapa de carregadores e estado em direto',
    subTesla: 'Superchargers e carregadores Tesla',
    subPlugshare: 'Comunidade e mapa global de carregadores',
    subChargemap: 'Planeador de rotas para veículos elétricos',
    subOpencharge: 'Diretório aberto de pontos de carga',
    subDgeg: 'Comparador oficial de preços de combustível',
    subMaisgasolina: 'Postos e preços atualizados em Portugal',
    subGoogleGas: 'Postos de combustível mais próximos em Braga',

    // Quick Mobility Guide Modal
    guideModalTitle: 'Guia Rápido de Mobilidade em Braga',
    guideModalClose: 'Fechar Guia',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aeroporto do Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Opção mais rápida (Direto ~50 min):</strong> Autocarro <strong>GetBus</strong> direto do Aeroporto até à Central de Camionagem de Braga (CCTB).</li>
        <li><strong>Opção de comboio (~1h30):</strong> Apanhe o Metro do Porto (Linha E — Violeta) até <em>Campanhã</em> e siga no comboio <strong>CP Urbano</strong> direto para Braga.</li>
      </ul>

      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Como usar os Autocarros Urbanos (TUB)</h3>
      <ul>
        <li><strong>Bilhetes:</strong> Pode comprar bilhete simples a bordo (junto ao motorista) ou carregar um cartão pré-pago nos postos de venda TUB e agentes autorizados.</li>
        <li><strong>Santuários:</strong> A <strong>Linha 2</strong> liga o centro ao Elevador do Bom Jesus; a <strong>Linha 88</strong> sobe até ao Santuário do Sameiro.</li>
      </ul>

      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centro Histórico Pedonal</h3>
      <ul>
        <li><strong>Estação de Comboios (CP) → Centro:</strong> ~10 minutos a pé.</li>
        <li><strong>Central de Camionagem (CCTB) → Centro:</strong> ~8 minutos a pé.</li>
        <li><strong>Posto de Turismo (Av. da Liberdade) → Sé de Braga:</strong> ~5 minutos a pé.</li>
      </ul>

      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Conduzir e Portagens</h3>
      <p>As autoestradas A3 e A11 utilizam portagens manuais e eletrónicas. Se viajar com matrícula estrangeira, associe o cartão bancário à matrícula (PT Tolls / Via Verde Visitors) antes ou logo após entrar em Portugal.</p>

      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contactos Úteis (Disponíveis Offline)</h3>
      <ul>
        <li><strong>Posto de Turismo de Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>Emergência Europeia:</strong> <a href="tel:112">112</a></li>
      </ul>
    `,

    // iOS Install Modal
    iosModalTitle: 'Instalar no iPhone / iPad',
    iosModalClose: 'Compreendi',
    iosModalBodyHtml: `
      <p>Adicione <strong>Mobilidade em Braga</strong> ao ecrã inicial para acesso rápido e consulta offline do Guia Rápido e contactos:</p>
      <ul>
        <li><strong>1.</strong> Toque no botão <strong>Partilhar</strong> <i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> na barra do Safari.</li>
        <li><strong>2.</strong> Deslize para baixo e selecione <strong>Ecrã principal</strong> (<em>Add to Home Screen</em>).</li>
        <li><strong>3.</strong> Confirme tocando em <strong>Adicionar</strong>.</li>
      </ul>
    `,

    // Footer & Privacy Modal
    footerCopyright: '© 2026 Posto de Turismo - DAET | CM Braga',
    footerContacts: 'CONTACTOS',
    footerAddress: 'Posto de Turismo de Braga | Avenida da Liberdade, nº 1 - 4710-305 Braga',
    footerPrivacy: 'Política de Privacidade',
    modalTitle: 'Avisos Legais e Política de Privacidade',
    modalClose: 'Compreendi e Fechar',
    privacyBodyHtml: `
      <h3><i class="fa-solid fa-landmark" aria-hidden="true"></i> 1. Titularidade e Identificação da Entidade</h3>
      <p>Este portal digital de divulgação turística e mobilidade é disponibilizado e gerido pelo Município de Braga, pessoa coletiva de direito público com NIF 506 901 495 e sede na Praça do Município, 4700-435 Braga, através da Divisão de Turismo (DAET) com Posto de Turismo sito na Avenida da Liberdade, nº 1, 4710-305 Braga.</p>

      <h3><i class="fa-solid fa-copyright" aria-hidden="true"></i> 2. Propriedade Intelectual e Direitos de Autor</h3>
      <p>Todos os conteúdos disponibilizados nesta plataforma — incluindo textos, imagens, mapas, marcas (“Visit Braga”), logótipos e elementos gráficos — encontram-se protegidos pela legislação de Direitos de Autor e Direitos Conexos e de Propriedade Industrial.</p>
      <p>A visualização e utilização dos materiais são autorizadas exclusivamente para fins pessoais, educativos ou turísticos não comerciais. É proibida qualquer reprodução, alteração, redistribuição ou exploração comercial sem autorização prévia escrita do Município de Braga.</p>

      <h3><i class="fa-solid fa-user-shield" aria-hidden="true"></i> 3. Tratamento de Dados Pessoais (RGPD)</h3>
      <p>O Município de Braga assegura o rigoroso cumprimento do Regulamento Geral sobre a Proteção de Dados (Regulamento UE 2016/679) e da Lei n.º 58/2019, de 8 de agosto:</p>
      <ul>
        <li><strong>Finalidade e Minimização:</strong> O presente website tem cariz estritamente informativo e de promoção turística, não requerendo registo de utilizador nem recolhendo dados pessoais de identificação direta.</li>
        <li><strong>Dados de Acesso Técnico:</strong> Os dados técnicos de navegação (endereço IP e registos de servidor) são tratados sob o fundamento do interesse legítimo na garantia da segurança e integridade do serviço.</li>
        <li><strong>Segurança:</strong> Não partilhamos, vendemos ou cedemos dados a terceiros para efeitos de publicidade ou marketing.</li>
      </ul>

      <h3><i class="fa-solid fa-cookie-bite" aria-hidden="true"></i> 4. Lei dos Cookies e Armazenamento Local</h3>
      <p>Nos termos da Lei n.º 41/2004, com as alterações introduzidas pela Lei n.º 46/2012 (transposição da Diretiva de Privacidade Eletrónica da UE):</p>
      <ul>
        <li><strong>Armazenamento Estritamente Necessário:</strong> Utilizamos apenas armazenamento local essencial no seu dispositivo (LocalStorage e cache offline da PWA) para reter o idioma selecionado e permitir o acesso offline ao guia.</li>
        <li><strong>Sem Rastreio ou Cookies de Terceiros:</strong> Não utilizamos cookies analíticos invasivos, píxeis de conversão de redes sociais nem cookies de publicidade comportamental.</li>
        <li><strong>Gestão de Preferências:</strong> Pode a qualquer momento bloquear ou eliminar dados armazenados através das definições do seu navegador.</li>
      </ul>

      <h3><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> 5. Direitos dos Titulares dos Dados</h3>
      <p>O titular dos dados tem o direito de solicitar o acesso, retificação, oposição, limitação e apagamento de dados, nos termos legais aplicáveis, podendo também reclamar junto da CNPD – Comissão Nacional de Proteção de Dados (<a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>).</p>

      <h3><i class="fa-solid fa-address-card" aria-hidden="true"></i> 6. Contactos Oficiais e Encarregado de Proteção de Dados</h3>
      <p>Para dúvidas, esclarecimentos ou exercício dos seus direitos de privacidade:</p>
      <ul>
        <li><strong>Encarregado de Proteção de Dados (DPO):</strong> <a href="mailto:dpo@cm-braga.pt">dpo@cm-braga.pt</a></li>
        <li><strong>Posto de Turismo de Braga:</strong> Av. da Liberdade, nº 1, 4710-305 Braga | Tel: +351 253 262 550 | <a href="mailto:turismo@cm-braga.pt">turismo@cm-braga.pt</a></li>
        <li><strong>Câmara Municipal de Braga (Sede):</strong> Praça do Município, 4700-435 Braga | Tel: +351 253 616 060 | <a href="mailto:municipe@cm-braga.pt">municipe@cm-braga.pt</a></li>
      </ul>
      <p>Consulte a versão integral dos avisos legais do Município em: <a href="https://cm-braga.pt/pt/0107/avisos-legais" target="_blank" rel="noopener noreferrer">cm-braga.pt/pt/0107/avisos-legais</a></p>
    `,

    // Real-Time TUB Urban Bus Schedules
    tubLiveCardTitle: 'Horários TUB em Tempo Real',
    tubLiveCardSub: 'Próximas partidas por paragem, GPS e linhas ativas',
    tubHomeBannerTitle: 'Horários TUB em Tempo Real',
    tubHomeBannerSub: 'Próximos autocarros por paragem, GPS ou linha ativa em Braga',
    tubModalTitle: 'Horários TUB em Tempo Real',
    tubModalClose: 'Fechar',
    tubTabStops: 'Por Paragem',
    tubTabLines: 'Linhas Ativas',
    tubStopSearchPlaceholder: 'Procurar paragem TUB (ex: Central, Bom Jesus, Estação)...',
    tubLineSearchPlaceholder: 'Filtrar linha (ex: 2, 88, 24, Bom Jesus)...',
    tubNearbyBtn: 'Perto de mim',
    tubRefreshAria: 'Atualizar horários TUB',
    tubStopGpsLabel: 'Rota GPS',
    tubSourceNote: 'API Mobilidade · TUB Braga · Atualização 30s',
    tubOpenMapBtn: 'Mapa TUB',
    tubSpotCentral: 'Av. Central I',
    tubSpotCentral3: 'Av. Central III',
    tubSpotTrain: 'Estação CP',
    tubSpotBusTerminal: 'C. Camionagem',
    tubSpotBomJesus: 'Bom Jesus',
    tubSpotSameiro: 'Sameiro',
    tubSpotUminho: 'U. Minho',
    tubSpotHospital: 'Hospital',
    tubNow: 'Agora',
    tubInMinutes: 'em {min} min',
    tubAllLines: 'Todas',
    tubStatusLive: 'Tempo real',
    tubStatusScheduled: 'Previsto',
    tubStatusCancelled: 'Suprimido',
    tubLoadingDepartures: 'A carregar próximas partidas TUB...',
    tubLoadingLines: 'A carregar linhas ativas em Braga...',
    tubLoadingTrip: 'A carregar paragens do percurso...',
    tubSearchingStops: 'A procurar paragens TUB...',
    tubNoDepartures: 'Sem partidas previstas de momento para esta paragem.',
    tubNoStopsFound: 'Nenhuma paragem TUB encontrada.',
    tubNoLinesFound: 'Nenhuma linha ativa encontrada com esse filtro.',
    tubNoItinerary: 'Percurso detalhado indisponível para esta viagem.',
    tubSearchResultsTitle: 'Paragens encontradas',
    tubNearbyResultsTitle: 'Paragens mais próximas de si',
    tubActiveLinesCount: '{count} linhas em circulação agora',
    tubActiveTripsLabel: '{n} viagens ativas',
    tubBackToLines: 'Voltar às linhas',
    tubViewStopHint: 'Ver partidas desta paragem',
    tubGeoLocating: 'A localizar paragens TUB perto de si...',
    tubGeoUnavailable: 'Geolocalização não suportada neste navegador.',
    tubGeoDenied: 'Permissão de localização recusada. Utilize a pesquisa de paragens.',
    tubGeoOutsideBraga: 'A sua localização está fora de Braga. Escolha uma paragem acima.',
    tubOfflineError: 'Sem ligação à internet. Ligue-se para consultar os horários em tempo real.',
    tubErrorFetch: 'Não foi possível obter os horários TUB neste momento. Tente novamente.',
    tubTabPlanner: 'Destino',
    tubSpotBragaParque: 'Braga Parque',
    tubPlanFromLabel: 'Origem',
    tubPlanToLabel: 'Destino',
    tubPlanFromPlaceholder: 'De onde parte? (ex: Av. Central, Estação CP)...',
    tubPlanToPlaceholder: 'Para onde vai? (ex: Bom Jesus, Braga Parque, Hospital)...',
    tubPlanGpsAria: 'Usar a minha localização atual como origem',
    tubPlanSwapAria: 'Trocar origem e destino',
    tubPlanSubmitBtn: 'Ver autocarro a apanhar',
    tubPlanQuickLabel: 'Destinos frequentes em Braga:',
    tubPlanMyLocation: 'A minha localização (GPS)',
    tubPlanStopBadge: 'Paragem TUB',
    tubPlanEmptyHint: 'Escolha um destino acima (ou toque num destino frequente) para ver qual o autocarro TUB a apanhar.',
    tubPlanSearching: 'A calcular o melhor autocarro TUB...',
    tubPlanPickBoth: 'Indique uma origem e um destino em Braga.',
    tubPlanSamePlace: 'A origem e o destino são iguais. Escolha um destino diferente.',
    tubPlanNoPlaces: 'Nenhum local ou paragem encontrado em Braga.',
    tubPlanNoRoutes: 'Sem ligações TUB disponíveis neste momento para este trajeto.',
    tubPlanWalkOnly: 'Este destino fica perto a pé: cerca de {min} min ({dist}), sem necessidade de autocarro.',
    tubPlanWalkOption: 'Também acessível a pé em cerca de {min} min ({dist}).',
    tubPlanTakeBusLabel: 'Apanhar autocarro',
    tubPlanTakeBusesLabel: 'Apanhar autocarros',
    tubPlanDirect: 'Direto',
    tubPlanOneTransfer: '1 transbordo',
    tubPlanTransfers: '{n} transbordos',
    tubPlanWalkStepDist: 'Caminhar {min} min ({dist}) até {to}',
    tubPlanWalkStep: 'Caminhar {min} min até {to}',
    tubPlanDestinationWord: 'ao destino',
    tubPlanBusLinePrefix: 'Linha',
    tubPlanStopsCount: '{n} paragens',
    tubPlanViewBoardingStop: 'Ver paragem',
    tubPlanShowStops: 'Paragens ({n})',
    tubFavoritesLabel: 'Paragens Favoritas',
    tubFavAdd: 'Guardar',
    tubFavAdded: 'Guardada',
    tubFavAddAria: 'Guardar {name} nas paragens favoritas',
    tubFavRemoveAria: 'Remover {name} das paragens favoritas',

    // Integrated Car Parking Modal (Estacionamentos em Braga)
    parkingModalTitle: 'Estacionamentos em Braga',
    parkingModalSubtitle: 'Escolha uma opção abaixo para ver informações e opções de pagamento.',
    parkingBackToCity: 'Voltar a Na Cidade',
    parkingHolidayBanner: 'Estacionamento à Superfície Gratuito Hoje!',
    parkingSurfaceTitle: 'Estacionamento à superfície',
    parkingSurfaceNote: 'Pago dias úteis (09:00 – 19:00) e sábados (09:00 – 13:00). Gratuito domingos e feriados.',
    parkingUndergroundTitle: 'Estacionamento subterrâneo',
    parkingUndergroundNote: 'Pago 24 horas.',
    parkingParksGroupTitle: 'Parques em Braga',
    parkingParksGroupHint: 'Subterrâneos e estacionamento à superfície',
    parkingUndergroundLabel: 'Estacionamentos Subterrâneos',
    parkingUndergroundSub: 'Localizar parques subterrâneos no Google Maps',
    parkingSurfaceLabel: 'Estacionamento à Superfície (EUB)',
    parkingSurfaceSub: 'Zonas, mapas e informações da EUB Braga',
    parkingAppsGroupTitle: 'Aplicações de Pagamento',
    parkingAppsGroupHint: 'Pague o estacionamento através do telemóvel',
    parkingIparqueAppLabel: 'iParque (App)',
    parkingIparqueAppSub: 'Pagamento móvel de estacionamento à superfície',
    parkingViaverdeAppLabel: 'Via Verde (App)',
    parkingViaverdeAppSub: 'Iniciar, prolongar ou terminar estacionamento',
    parkingEasyparkAppLabel: 'EasyPark (App)',
    parkingEasyparkAppSub: 'App internacional de pagamento de estacionamento',

    // Home Quick Shortcuts & Global Search
    homeQuickTitle: 'Acesso rápido',
    quickTubLabel: 'Próximo TUB',
    quickTubSub: 'Horários em direto e rotas',
    quickBomJesusLabel: 'Bom Jesus & Sameiro',
    quickBomJesusSub: 'Linhas 2 e 88 ao vivo + elevador',
    quickParkingLabel: 'Estacionar agora',
    quickParkingSub: 'Horários, tarifas e apps',
    quickAirportLabel: 'Aeroporto OPO ↔ Braga',
    quickAirportSub: 'GetBus, comboio e carro',
    homeSearchPlaceholder: 'Pesquisar tudo: Bom Jesus, aeroporto, portagens, estacionar, TUB...',
    homeSearchAriaLabel: 'Pesquisar em todos os serviços de mobilidade em Braga',
    homeSearchEmpty: 'Nenhum serviço encontrado. Experimente «Bom Jesus», «portagens» ou «estacionar».',
    homeSearchGroupArrive: 'Viajar para Braga',
    homeSearchGroupAround: 'Na Cidade',
    homeSearchOpenView: 'Abrir na app',

    // Sanctuaries Live Departures (Line 2 & Line 88)
    sanctuariesLiveTitle: 'Próximas partidas TUB da Av. Central',
    sanctuariesLiveFrom: 'Paragem: Central I (Av. Central)',
    sanctuariesLiveLoading: 'A carregar próximas partidas das Linhas 2 e 88...',
    sanctuariesLiveNone: 'Sem partidas previstas de momento',
    sanctuariesLiveError: 'Horários em direto temporariamente indisponíveis.',
    sanctuariesLiveOpenTub: 'Ver todos os horários TUB',
    sanctuariesLine2Dest: 'Bom Jesus (Elevador)',
    sanctuariesLine88Dest: 'Santuário do Sameiro',
    sanctuariesRefreshAria: 'Atualizar partidas para o Bom Jesus e Sameiro',

    // Airport OPO <-> Braga Comparator
    airportCompareTitle: 'Como ir do Aeroporto do Porto (OPO) para Braga',
    airportCompareHint: 'Comparação rápida das 3 opções principais',
    airportGetbusTitle: 'GetBus Direto',
    airportGetbusTime: '~50 min',
    airportGetbusDesc: 'Autocarro direto do terminal até à Central de Camionagem (CCTB).',
    airportTrainTitle: 'Metro + Comboio CP',
    airportTrainTime: '~1h30',
    airportTrainDesc: 'Metro Linha E até Campanhã + comboio Urbano CP direto para Braga.',
    airportCarTitle: 'Carro / Táxi (A3)',
    airportCarTime: '~45 min',
    airportCarDesc: 'Ligação rápida pela autoestrada A3 (~55 km até ao centro).'
  },

  en: {
    pageTitle: 'Mobility in Braga — Visit Braga',
    metaDescription: 'Plan your trip to Braga and get around the city effortlessly: trains, buses, highway tolls, Porto Airport links, urban buses (TUB), taxis, parking, campervans, and Bom Jesus.',
    title: 'Mobility in Braga',
    description: 'Plan your trip and get around the city:',
    quickGuideBtn: 'Quick Guide',
    pwaInstallBtn: 'Install App',
    offlineBannerText: 'Offline mode — Quick guide, bus lines & contacts remain available.',
    btnArrive: 'Travel to Braga',
    btnArriveSub: 'Trains, buses, driving, live traffic & airport',
    btnAround: 'Getting Around',
    btnAroundSub: 'TUB buses, GPS key spots, Bom Jesus, walking & parking',
    tabArrive: 'Travel to Braga',
    tabAround: 'Getting Around',
    labelBack: 'Home',
    brandHomeAria: 'Return to home screen — Visit Braga',
    searchPlaceholder: 'Search: tolls, airport, Bom Jesus, campervan...',
    searchAriaLabel: 'Search mobility services',
    searchClearAria: 'Clear search',
    searchEmptyText: 'No services found in this section.',
    searchSwitchBtn: 'See results in the other section',
    langAriaLabel: 'Change language',
    externalLinkTitle: 'Opens in a new tab',

    // Headings
    trainHeading: "<i class='fas fa-train' aria-hidden='true'></i> Trains & Planner",
    busHeading: "<i class='fas fa-bus' aria-hidden='true'></i> Buses",
    tollsHeading: "<i class='fas fa-road' aria-hidden='true'></i> Car & Live Traffic",
    planeHeading: "<i class='fas fa-plane-departure' aria-hidden='true'></i> Airplane",
    rentacarHeading: "<i class='fas fa-car' aria-hidden='true'></i> Rent-a-Car",
    carpoolHeading: "<i class='fas fa-car-side' aria-hidden='true'></i> Carpooling",
    tubLiveHeading: "<i class='fas fa-clock' aria-hidden='true'></i> TUB Live Bus Schedules",
    urbanHeading: "<i class='fas fa-city' aria-hidden='true'></i> Public Transport",
    keySpotsHeading: "<i class='fas fa-location-crosshairs' aria-hidden='true'></i> Key Spots (GPS)",
    sanctuariesHeading: "<i class='fas fa-mountain' aria-hidden='true'></i> Bom Jesus & Sameiro",
    softMobilityHeading: "<i class='fas fa-person-walking' aria-hidden='true'></i> Walking & Cycling",
    taxisHeading: "<i class='fas fa-taxi' aria-hidden='true'></i> Taxis & Ride-Hailing",
    parkingHeading: "<i class='fas fa-square-parking' aria-hidden='true'></i> Parking & Campervans",
    evHeading: "<i class='fas fa-charging-station' aria-hidden='true'></i> EV Charging Stations",
    fuelHeading: "<i class='fas fa-gas-pump' aria-hidden='true'></i> Fuel Stations",

    // Contextual tips
    tipCar: 'Reach Braga via the A3 (Porto/Valença) and A11 (Guimarães/Barcelos) motorways. Check the Tolls & Payments section below before driving.',
    tollsGuideHeading: "<i class='fa-solid fa-credit-card' aria-hidden='true'></i> Tolls & Payments",
    tollsGuideIntro: 'If you are driving in Portugal, you will encounter two types of motorways:',
    tollsManualTitle: '1) Manual Tolls',
    tollsManualDesc: 'These are the traditional toll plazas with booths where you can stop and pay by cash or bank card. Always choose the lanes marked for manual payment. If you do not have a “Via Verde” transponder, always follow the lane with a physical barrier at the exit.',
    tollsManualLaneOk: 'Barrier / Payment lanes (cash or card)',
    tollsManualLaneWarn: 'Green “V” lane reserved strictly for Via Verde',
    tollsElectronicTitle: '2) Electronic Tolls (ex-SCUT)',
    tollsElectronicIntroHtml: 'There are no toll booths here — only overhead gantries that automatically scan your license plate. You can check the <a href="https://infraestruturas.maps.arcgis.com/apps/webappviewer/index.html?id=b2fe6aea0090417a9eb5a35799baae8e" target="_blank" rel="noopener noreferrer">map of electronic toll motorways here</a>. Payment must be arranged electronically or in advance. Several options exist for foreign-registered vehicles:',
    tollsEasytollDescHtml: 'Links your vehicle’s license plate directly to your bank card. You can register online before your trip or upon entering Portugal via <a href="https://www.portugaltolls.com/" target="_blank" rel="noopener noreferrer">Portugal Tolls</a>, at one of the EasyToll welcome points near the border (usually at the first service area). View the border EasyToll locations <a href="https://www.portugaltolls.com/sites/default/files/2026-02/Mapas_Geral_2026_1.pdf" target="_blank" rel="noopener noreferrer">on this map</a>.',
    tollsTollcardDescHtml: 'Prepaid card you can buy online (<a href="https://www.tollcard.pt/" target="_blank" rel="noopener noreferrer">tollcard.pt</a>), at service stations, or at CTT post offices. Activate it by SMS to link the balance to your license plate; multiple cards can be used for the same plate. Check your remaining balance at <a href="https://www.tollcard.pt/fapes/app/consultarsaldo.jsf" target="_blank" rel="noopener noreferrer">this link</a> using your license plate and activation key.',
    tollsViaverdeDescHtml: 'If you already use <a href="https://www.viaverde.pt/" target="_blank" rel="noopener noreferrer">Via Verde</a> (Portugal), Via T (Spain), or Télépéage (France), you can drive hassle-free. Simply use the “Via Verde” lanes at manual plazas, and electronic gantries will debit automatically.',
    tollsScutSignCaption: 'Before reaching an electronic toll gantry (ex-SCUT), you will see this road sign.',
    tollsTipsTitle: '3) Important Tips',
    tollsTipsViaverdeHtml: 'Do not use “Via Verde” lanes if you do not have an onboard device. If you accidentally pass through one, you can settle the toll without a fine at a Via Verde office, CTT post office, or at <a href="https://www.pagamentodeportagens.pt/" target="_blank" rel="noopener noreferrer">pagamentodeportagens.pt</a> within 15 days.',
    tollsViaverdeSignCaption: '“Via Verde” exclusive lanes are marked with this green “V” gantry symbol.',
    tollsTipsReceipt: 'Always keep your EasyToll registration receipt or TollCard top-up confirmation.',
    tollsTipsClosing: 'With any of these options, driving to Braga and across Portugal is simple and convenient.',
    subgroupTollsLinks: 'Registration & Online Payments',
    subgroupTollsLinksHint: 'Official portals for domestic and foreign vehicles',
    tipPlane: 'Porto Airport (OPO) is about 45 min from Braga, with direct bus shuttles (GetBus) and rail connections (CP).',
    tipSanctuaries: 'TUB Bus Line 2 connects the city center to the Bom Jesus Funicular; Line 88 continues up to the Sameiro Sanctuary.',
    tipWalking: "Braga's Historic Center is largely pedestrianized: the CP Train Station is ~10 min and the Central Bus Terminal ~8 min on foot from downtown.",

    // Card titles
    cp: 'CP - Trains',
    rome2rio: 'Rome2Rio (Route Planner)',
    cctb: 'Bus Terminal',
    re: 'Rede Expressos',
    flix: 'FlixBus',
    get: 'GetBus (Airport)',
    cavado: 'Cávado Mobilidade',
    ave: 'AVE Mobilidade',
    tolls: 'PT Tolls / EasyToll',
    tollcard: 'TollCard',
    viaverde: 'Via Verde Go Toll',
    tollsFines: 'Unpaid Tolls',
    directionsBraga: 'Directions to Braga',
    wazeTraffic: 'Waze (Braga Traffic)',
    ana: 'Porto Airport',
    skyscanner: 'Skyscanner',
    googleFlights: 'Google Flights',
    rentalcars: 'Rentalcars',
    kayak: 'Kayak (Cars)',
    blablacar: 'BlaBlaCar',
    tub: 'TUB (Urban Buses)',
    tubMap: 'TUB — Interactive Map',
    moovit: 'Moovit (Braga)',
    spotTouristOffice: 'Tourist Office',
    spotTrainStation: 'Train Station (CP)',
    spotBusTerminal: 'Central Bus Terminal',
    spotHistoricCenter: 'Historic Center / Cathedral',
    bomJesusElevator: 'Bom Jesus Funicular',
    bomJesusTransit: 'Bus to Bom Jesus',
    sameiroTransit: 'Bus to Sameiro',
    walkingMap: 'Walk the Historic Center',
    cyclingNetwork: 'Braga Cycling Network',
    subgroupTaxis: 'Taxis',
    subgroupTaxisHint: 'Direct phone dispatch or official website',
    subgroupTvde: 'Ride-Hailing (TVDE)',
    subgroupTvdeHint: 'On-demand rides booked via mobile app',
    subgroupParkingGeneral: 'Car Parks & Campervans',
    subgroupParkingMeters: 'On-Street Parking Meters',
    subgroupParkingMetersHint: 'Pay at the meter or via mobile app',
    bragataxis: 'Braga Táxis',
    economicotaxis: 'Eco-Nómico Táxis',
    taxi24: 'Taxi24',
    taxibraga: 'TaxiBraga',
    taxisandique: 'Táxis Andique',
    bolt: 'Bolt',
    pop: 'POP',
    uber: 'Uber',
    parkingCar: 'Car Parking',
    parkingBike: 'Bicycle Parking',
    park4night: 'Campervans (Park4Night)',
    parkingMetersDesc: 'Visitors can pay for on-street parking at the meters or more conveniently via mobile apps such as iParque, Via Verde Estacionar, or EasyPark — letting you start, extend, or stop parking in a few taps.',
    parkingRatesTitle: 'Parking meter rates',
    rate15minLabel: '15 minutes',
    rate1hLabel: '1 hour',
    rate2hLabel: '2 hours',
    viaverdeEstacionar: 'Via Verde Estacionar',
    iparqueDriver: 'iParque Driver',
    mobie: 'Rede Mobi.e',
    electromaps: 'Electromaps',
    tesla: 'Tesla',
    plugshare: 'PlugShare',
    chargemap: 'Charge Map',
    opencharge: 'Open Charge',
    dgeg: 'DGEG (Fuel)',
    maisgasolina: 'Mais Gasolina',
    googleGas: 'Google Maps (Braga)',

    // Card subtitles
    subCp: 'Porto urban trains & Alfa Pendular',
    subRome2rio: 'Combine flights, trains & buses to Braga',
    subCctb: 'Braga central bus station & schedules',
    subRe: 'National long-distance coach network',
    subFlix: 'National and European coach routes',
    subGet: 'Direct shuttle Porto Airport ↔ Braga',
    subCavado: 'Regional buses across the Cávado area',
    subAve: 'Regional buses across the Ave area',
    subTolls: 'Guide & electronic toll registration',
    subTollcard: 'Prepaid card & balance check',
    subViaverde: 'Visitor toll payment solution',
    subTollsFines: 'Check and settle tolls within 15 days',
    subDirectionsBraga: 'Plan your driving route on Google Maps',
    subWazeTraffic: 'Live road conditions & traffic alerts',
    subAna: 'Flight information & airport access (OPO)',
    subSkyscanner: 'Compare flights to Porto Airport',
    subGoogleFlights: 'Search airfares and flight schedules',
    subRentalcars: 'Compare car rental providers',
    subKayak: 'Search car rentals across Portugal',
    subBlablacar: 'Intercity carpooling rides',
    subTub: 'Braga municipal urban bus network',
    subTubMap: 'Bus routes, stops & live network map',
    subMoovit: 'Multimodal urban bus & train planner',
    subSpotTouristOffice: 'Av. da Liberdade · Walking GPS route',
    subSpotTrainStation: '~10 min walk from center · GPS route',
    subSpotBusTerminal: '~8 min walk from center · GPS route',
    subSpotHistoricCenter: 'Pedestrian zone · Walking GPS route',
    subBomJesusElevator: 'Historic water-powered funicular',
    subBomJesusTransit: 'TUB Line 2 · Live transit directions',
    subSameiroTransit: 'TUB Line 88 · Live transit directions',
    subWalkingMap: 'Walking route to Praça da República',
    subCyclingNetwork: 'Bike lanes and cycling facilities map',
    subBragataxis: '24/7 taxi dispatch · bragataxis.pt',
    subEconomicotaxis: 'Braga taxis & transfers · economicotaxis.pt',
    subTaxi24: '24/7 taxi service · Facebook',
    subTaxibraga: 'Local taxis in Braga · taxibraga.pt',
    subTaxisandique: 'Taxis & transfers · taxisbraga.pt',
    subBolt: 'App-based ride-hailing · bolt.eu',
    subPop: 'Portuguese ride-hailing app · vaidepop.pt',
    subUber: 'App-based ride-hailing · uber.com',
    subParkingCar: 'Car parks, schedules, rates & payment apps in Braga',
    subParkingBike: 'City bicycle parking locations map',
    subPark4night: 'Campervan service & overnight areas',
    subViaverdeEstacionar: 'Start, extend, or stop street parking in the app',
    subIparqueDriver: 'Mobile parking meter payments in Braga',
    subMobie: 'Portugal national EV charging network',
    subElectromaps: 'Live charger map and availability',
    subTesla: 'Tesla Superchargers & destination chargers',
    subPlugshare: 'Global EV charging community map',
    subChargemap: 'EV route planner and charging stations',
    subOpencharge: 'Open directory of EV charging points',
    subDgeg: 'Official Portuguese fuel price comparator',
    subMaisgasolina: 'Updated fuel stations and prices',
    subGoogleGas: 'Nearest gas stations around Braga',

    // Quick Mobility Guide Modal
    guideModalTitle: 'Braga Quick Mobility Guide',
    guideModalClose: 'Close Guide',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Porto Airport (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Fastest option (Direct ~50 min):</strong> Take the <strong>GetBus</strong> direct shuttle from Porto Airport to Braga Central Bus Terminal (CCTB).</li>
        <li><strong>Rail option (~1h30):</strong> Ride Metro do Porto (Line E — Purple) to <em>Campanhã</em>, then transfer to the direct <strong>CP Urban Train</strong> to Braga.</li>
      </ul>

      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Riding Urban Buses (TUB)</h3>
      <ul>
        <li><strong>Tickets:</strong> Purchase a single ticket directly from the driver on board, or top up a reusable card at TUB ticket desks and local kiosks.</li>
        <li><strong>Sanctuaries:</strong> <strong>Line 2</strong> connects the city center to the Bom Jesus Funicular; <strong>Line 88</strong> continues up to the Sameiro Sanctuary.</li>
      </ul>

      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Pedestrian Historic Center</h3>
      <ul>
        <li><strong>CP Train Station → City Center:</strong> ~10 min walk.</li>
        <li><strong>Central Bus Terminal (CCTB) → City Center:</strong> ~8 min walk.</li>
        <li><strong>Tourist Office (Av. da Liberdade) → Cathedral (Sé):</strong> ~5 min walk.</li>
      </ul>

      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Driving & Highway Tolls</h3>
      <p>The A3 and A11 highways include manual and electronic toll gantries. If driving a foreign-registered vehicle, link your payment card to your license plate (PT Tolls / Via Verde Visitors).</p>

      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Useful Contacts (Available Offline)</h3>
      <ul>
        <li><strong>Braga Tourist Office:</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>European Emergency:</strong> <a href="tel:112">112</a></li>
      </ul>
    `,

    // iOS Install Modal
    iosModalTitle: 'Install on iPhone / iPad',
    iosModalClose: 'Got it',
    iosModalBodyHtml: `
      <p>Add <strong>Mobility in Braga</strong> to your Home Screen for one-tap access and offline availability of the Quick Guide and contacts:</p>
      <ul>
        <li><strong>1.</strong> Tap the <strong>Share</strong> button <i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> in Safari’s toolbar.</li>
        <li><strong>2.</strong> Scroll down and select <strong>Add to Home Screen</strong>.</li>
        <li><strong>3.</strong> Confirm by tapping <strong>Add</strong>.</li>
      </ul>
    `,

    // Footer & Privacy Modal
    footerCopyright: '© 2026 Tourist Office - DAET | CM Braga',
    footerContacts: 'CONTACTS',
    footerAddress: 'Braga Tourist Office | Avenida da Liberdade, nº 1 - 4710-305 Braga',
    footerPrivacy: 'Privacy Policy',
    modalTitle: 'Legal Notice & Privacy Policy',
    modalClose: 'Got it & Close',
    privacyBodyHtml: `
      <h3><i class="fa-solid fa-landmark" aria-hidden="true"></i> 1. Ownership & Entity Identification</h3>
      <p>This digital tourism and mobility portal is provided and managed by the Municipality of Braga (Tax ID 506 901 495), headquartered at Praça do Município, 4700-435 Braga, through its Tourism Division (DAET) and Tourist Office at Avenida da Liberdade, nº 1, 4710-305 Braga.</p>

      <h3><i class="fa-solid fa-copyright" aria-hidden="true"></i> 2. Intellectual Property & Copyright</h3>
      <p>All content available on this platform — including texts, photography, maps, trademarks (“Visit Braga”), logos, and graphic assets — is protected under Copyright and Industrial Property legislation.</p>
      <p>Viewing and using these materials is authorized strictly for personal, educational, or non-commercial tourist purposes. Reproduction, modification, redistribution, or commercial exploitation without prior written consent from the Municipality of Braga is prohibited.</p>

      <h3><i class="fa-solid fa-user-shield" aria-hidden="true"></i> 3. Personal Data Processing (GDPR)</h3>
      <p>The Municipality of Braga ensures strict compliance with the General Data Protection Regulation (EU Regulation 2016/679) and Portuguese Law No. 58/2019:</p>
      <ul>
        <li><strong>Purpose & Minimization:</strong> This website is purely informational and promotional; it requires no user registration and collects no directly identifiable personal data.</li>
        <li><strong>Technical Access Logs:</strong> Technical browsing data (IP address and server logs) is processed under legitimate interest solely to ensure service security and integrity.</li>
        <li><strong>Security:</strong> We do not share, sell, or transfer data to third parties for advertising or marketing purposes.</li>
      </ul>

      <h3><i class="fa-solid fa-cookie-bite" aria-hidden="true"></i> 4. Cookies & Local Storage</h3>
      <p>In accordance with Portuguese Law No. 41/2004, as amended by Law No. 46/2012 (transposing the EU ePrivacy Directive):</p>
      <ul>
        <li><strong>Strictly Necessary Storage:</strong> We only use essential browser storage (LocalStorage and offline PWA cache) on your device to remember your chosen display language and keep the mobility guide available offline.</li>
        <li><strong>No Third-Party Tracking:</strong> We do not deploy invasive analytics cookies, social media tracking pixels, or behavioral advertising cookies.</li>
        <li><strong>Managing Preferences:</strong> You may clear or block stored browser data at any time in your browser settings.</li>
      </ul>

      <h3><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> 5. Data Subject Rights</h3>
      <p>You have the right to request access, rectification, objection, restriction, and erasure of personal data under applicable law, as well as the right to lodge a complaint with the Portuguese Data Protection Authority (CNPD — <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>).</p>

      <h3><i class="fa-solid fa-address-card" aria-hidden="true"></i> 6. Official Contacts & Data Protection Officer</h3>
      <p>For questions, clarifications, or to exercise your privacy rights:</p>
      <ul>
        <li><strong>Data Protection Officer (DPO):</strong> <a href="mailto:dpo@cm-braga.pt">dpo@cm-braga.pt</a></li>
        <li><strong>Braga Tourist Office:</strong> Av. da Liberdade, nº 1, 4710-305 Braga | Tel: +351 253 262 550 | <a href="mailto:turismo@cm-braga.pt">turismo@cm-braga.pt</a></li>
        <li><strong>Municipality of Braga (Headquarters):</strong> Praça do Município, 4700-435 Braga | Tel: +351 253 616 060 | <a href="mailto:municipe@cm-braga.pt">municipe@cm-braga.pt</a></li>
      </ul>
      <p>Read the full municipal legal notice at: <a href="https://cm-braga.pt/pt/0107/avisos-legais" target="_blank" rel="noopener noreferrer">cm-braga.pt/pt/0107/avisos-legais</a></p>
    `,

    // Real-Time TUB Urban Bus Schedules
    tubLiveCardTitle: 'TUB Live Bus Schedules',
    tubLiveCardSub: 'Next departures by stop, GPS nearby & active lines',
    tubHomeBannerTitle: 'TUB Live Bus Schedules',
    tubHomeBannerSub: 'Check upcoming urban buses by stop, GPS, or active line in Braga',
    tubModalTitle: 'TUB Real-Time Bus Schedules',
    tubModalClose: 'Close',
    tubTabStops: 'By Stop',
    tubTabLines: 'Active Lines',
    tubStopSearchPlaceholder: 'Search TUB stop (e.g. Central, Bom Jesus, Station)...',
    tubLineSearchPlaceholder: 'Filter line (e.g. 2, 88, 24, Bom Jesus)...',
    tubNearbyBtn: 'Near me',
    tubRefreshAria: 'Refresh TUB schedules',
    tubStopGpsLabel: 'GPS Route',
    tubSourceNote: 'Mobility API · TUB Braga · 30s auto-refresh',
    tubOpenMapBtn: 'TUB Map',
    tubSpotCentral: 'Av. Central I',
    tubSpotCentral3: 'Av. Central III',
    tubSpotTrain: 'CP Train Station',
    tubSpotBusTerminal: 'Bus Terminal',
    tubSpotBomJesus: 'Bom Jesus',
    tubSpotSameiro: 'Sameiro',
    tubSpotUminho: 'U. Minho',
    tubSpotHospital: 'Hospital',
    tubNow: 'Now',
    tubInMinutes: 'in {min} min',
    tubAllLines: 'All',
    tubStatusLive: 'Real-time',
    tubStatusScheduled: 'Scheduled',
    tubStatusCancelled: 'Cancelled',
    tubLoadingDepartures: 'Loading upcoming TUB departures...',
    tubLoadingLines: 'Loading active lines in Braga...',
    tubLoadingTrip: 'Loading full route stops...',
    tubSearchingStops: 'Searching TUB stops...',
    tubNoDepartures: 'No upcoming departures scheduled right now for this stop.',
    tubNoStopsFound: 'No TUB stops found.',
    tubNoLinesFound: 'No active lines match that filter.',
    tubNoItinerary: 'Detailed stop list unavailable for this trip.',
    tubSearchResultsTitle: 'Matching stops',
    tubNearbyResultsTitle: 'Closest TUB stops to you',
    tubActiveLinesCount: '{count} lines running right now',
    tubActiveTripsLabel: '{n} active trips',
    tubBackToLines: 'Back to lines',
    tubViewStopHint: 'View departures for this stop',
    tubGeoLocating: 'Finding TUB stops near you...',
    tubGeoUnavailable: 'Geolocation is not supported in this browser.',
    tubGeoDenied: 'Location permission denied. Use stop search instead.',
    tubGeoOutsideBraga: 'Your location is outside Braga. Choose a stop above.',
    tubOfflineError: 'You are offline. Reconnect to view live TUB bus schedules.',
    tubErrorFetch: 'Could not load TUB schedules right now. Please try refreshing.',
    tubTabPlanner: 'Destination',
    tubSpotBragaParque: 'Braga Parque',
    tubPlanFromLabel: 'From',
    tubPlanToLabel: 'To',
    tubPlanFromPlaceholder: 'Where from? (e.g. Av. Central, Train Station)...',
    tubPlanToPlaceholder: 'Where to? (e.g. Bom Jesus, Braga Parque, Hospital)...',
    tubPlanGpsAria: 'Use my current location as origin',
    tubPlanSwapAria: 'Swap origin and destination',
    tubPlanSubmitBtn: 'Find which bus to take',
    tubPlanQuickLabel: 'Popular Braga destinations:',
    tubPlanMyLocation: 'My location (GPS)',
    tubPlanStopBadge: 'TUB Stop',
    tubPlanEmptyHint: 'Pick a destination above (or tap a popular spot) to see which TUB bus to catch.',
    tubPlanSearching: 'Finding the best TUB bus...',
    tubPlanPickBoth: 'Please choose both an origin and a destination in Braga.',
    tubPlanSamePlace: 'Origin and destination are the same. Pick a different destination.',
    tubPlanNoPlaces: 'No Braga stops or places found.',
    tubPlanNoRoutes: 'No TUB bus routes available right now for this trip.',
    tubPlanWalkOnly: 'This destination is within walking distance: about {min} min ({dist}), no bus needed.',
    tubPlanWalkOption: 'Also reachable on foot in about {min} min ({dist}).',
    tubPlanTakeBusLabel: 'Take bus',
    tubPlanTakeBusesLabel: 'Take buses',
    tubPlanDirect: 'Direct',
    tubPlanOneTransfer: '1 transfer',
    tubPlanTransfers: '{n} transfers',
    tubPlanWalkStepDist: 'Walk {min} min ({dist}) to {to}',
    tubPlanWalkStep: 'Walk {min} min to {to}',
    tubPlanDestinationWord: 'destination',
    tubPlanBusLinePrefix: 'Line',
    tubPlanStopsCount: '{n} stops',
    tubPlanViewBoardingStop: 'View stop',
    tubPlanShowStops: 'Stops ({n})',
    tubFavoritesLabel: 'Favorite Stops',
    tubFavAdd: 'Save',
    tubFavAdded: 'Saved',
    tubFavAddAria: 'Save {name} to favorite stops',
    tubFavRemoveAria: 'Remove {name} from favorite stops',

    // Integrated Car Parking Modal (Parking in Braga)
    parkingModalTitle: 'Parking in Braga',
    parkingModalSubtitle: 'Choose an option below for information and payment options.',
    parkingBackToCity: 'Back to Getting Around',
    parkingHolidayBanner: 'Free Surface Parking Today!',
    parkingSurfaceTitle: 'Surface parking',
    parkingSurfaceNote: 'Paid on weekdays (09:00 – 19:00) and Saturdays (09:00 – 13:00). Free on Sundays and holidays.',
    parkingUndergroundTitle: 'Underground parking',
    parkingUndergroundNote: 'Paid 24 hours.',
    parkingParksGroupTitle: 'Car Parks in Braga',
    parkingParksGroupHint: 'Underground garages and on-street zones',
    parkingUndergroundLabel: 'Underground Parking',
    parkingUndergroundSub: 'Find underground car parks on Google Maps',
    parkingSurfaceLabel: 'Surface Parking (EUB)',
    parkingSurfaceSub: 'Zones, maps and official EUB Braga info',
    parkingAppsGroupTitle: 'Payment Apps',
    parkingAppsGroupHint: 'Pay for street parking directly from your phone',
    parkingIparqueAppLabel: 'iParque (App)',
    parkingIparqueAppSub: 'Mobile payment for on-street parking in Braga',
    parkingViaverdeAppLabel: 'Via Verde (App)',
    parkingViaverdeAppSub: 'Start, extend or stop parking in the app',
    parkingEasyparkAppLabel: 'EasyPark (App)',
    parkingEasyparkAppSub: 'International mobile parking payment app',

    // Home Quick Shortcuts & Global Search
    homeQuickTitle: 'Quick access',
    quickTubLabel: 'Next TUB Bus',
    quickTubSub: 'Live departures & routes',
    quickBomJesusLabel: 'Bom Jesus & Sameiro',
    quickBomJesusSub: 'Live Lines 2 & 88 + funicular',
    quickParkingLabel: 'Park now',
    quickParkingSub: 'Schedules, rates & apps',
    quickAirportLabel: 'OPO Airport ↔ Braga',
    quickAirportSub: 'GetBus, rail & driving',
    homeSearchPlaceholder: 'Search everything: Bom Jesus, airport, tolls, parking, TUB...',
    homeSearchAriaLabel: 'Search all Braga mobility services',
    homeSearchEmpty: 'No matching services found. Try “Bom Jesus”, “tolls”, or “parking”.',
    homeSearchGroupArrive: 'Travel to Braga',
    homeSearchGroupAround: 'Getting Around',
    homeSearchOpenView: 'Open in app',

    // Sanctuaries Live Departures (Line 2 & Line 88)
    sanctuariesLiveTitle: 'Next TUB departures from Av. Central',
    sanctuariesLiveFrom: 'Stop: Central I (Av. Central)',
    sanctuariesLiveLoading: 'Loading next departures for Lines 2 & 88...',
    sanctuariesLiveNone: 'No departures scheduled right now',
    sanctuariesLiveError: 'Live bus departures temporarily unavailable.',
    sanctuariesLiveOpenTub: 'See all TUB schedules',
    sanctuariesLine2Dest: 'Bom Jesus (Funicular)',
    sanctuariesLine88Dest: 'Sameiro Sanctuary',
    sanctuariesRefreshAria: 'Refresh departures to Bom Jesus & Sameiro',

    // Airport OPO <-> Braga Comparator
    airportCompareTitle: 'Porto Airport (OPO) ↔ Braga at a glance',
    airportCompareHint: 'Quick comparison of the 3 main transfer options',
    airportGetbusTitle: 'GetBus Direct',
    airportGetbusTime: '~50 min',
    airportGetbusDesc: 'Direct shuttle from the terminal to Braga Central Bus Terminal (CCTB).',
    airportTrainTitle: 'Metro + CP Train',
    airportTrainTime: '~1h30',
    airportTrainDesc: 'Metro Line E to Campanhã + direct CP Urban train to Braga.',
    airportCarTitle: 'Car / Taxi (A3)',
    airportCarTime: '~45 min',
    airportCarDesc: 'Fast motorway route via the A3 (~55 km to downtown Braga).'
  },

  es: {
    pageTitle: 'Movilidad en Braga — Visit Braga',
    metaDescription: 'Planifique su viaje a Braga y muévase por la ciudad: trenes, autobuses, peajes, aeropuerto de Oporto, autobuses urbanos (TUB), taxis, aparcamiento, autocaravanas y Bom Jesus.',
    title: 'Movilidad en Braga',
    description: 'Planifique su viaje y muévase por la ciudad:',
    quickGuideBtn: 'Guía Rápida',
    pwaInstallBtn: 'Instalar App',
    offlineBannerText: 'Modo sin conexión — Guía rápida, líneas y contactos disponibles.',
    btnArrive: 'Viajar a Braga',
    btnArriveSub: 'Trenes, autobuses, coche, tráfico y aeropuerto',
    btnAround: 'En la Ciudad',
    btnAroundSub: 'TUB, GPS puntos clave, Bom Jesus, a pie y parking',
    tabArrive: 'Viajar a Braga',
    tabAround: 'En la Ciudad',
    labelBack: 'Inicio',
    brandHomeAria: 'Volver a la pantalla de inicio — Visit Braga',
    searchPlaceholder: 'Buscar: peajes, aeropuerto, Bom Jesus, autocaravanas...',
    searchAriaLabel: 'Buscar servicios de movilidad',
    searchClearAria: 'Limpiar búsqueda',
    searchEmptyText: 'No se encontraron servicios en esta sección.',
    searchSwitchBtn: 'Ver resultados en la otra sección',
    langAriaLabel: 'Cambiar idioma',
    externalLinkTitle: 'Se abre en una nueva pestaña',

    // Headings
    trainHeading: "<i class='fas fa-train' aria-hidden='true'></i> Trenes y Planificador",
    busHeading: "<i class='fas fa-bus' aria-hidden='true'></i> Autobuses",
    tollsHeading: "<i class='fas fa-road' aria-hidden='true'></i> Coche y Tráfico",
    planeHeading: "<i class='fas fa-plane-departure' aria-hidden='true'></i> Avión",
    rentacarHeading: "<i class='fas fa-car' aria-hidden='true'></i> Alquiler de Coches",
    carpoolHeading: "<i class='fas fa-car-side' aria-hidden='true'></i> Viajes Compartidos",
    tubLiveHeading: "<i class='fas fa-clock' aria-hidden='true'></i> Horarios TUB en Tiempo Real",
    urbanHeading: "<i class='fas fa-city' aria-hidden='true'></i> Transporte Público",
    keySpotsHeading: "<i class='fas fa-location-crosshairs' aria-hidden='true'></i> Puntos Clave (GPS)",
    sanctuariesHeading: "<i class='fas fa-mountain' aria-hidden='true'></i> Bom Jesus y Sameiro",
    softMobilityHeading: "<i class='fas fa-person-walking' aria-hidden='true'></i> A Pie y Bicicleta",
    taxisHeading: "<i class='fas fa-taxi' aria-hidden='true'></i> Taxis y VTC",
    parkingHeading: "<i class='fas fa-square-parking' aria-hidden='true'></i> Aparcamiento y Autocaravanas",
    evHeading: "<i class='fas fa-charging-station' aria-hidden='true'></i> Estaciones de Carga",
    fuelHeading: "<i class='fas fa-gas-pump' aria-hidden='true'></i> Estaciones de Servicio",

    // Contextual tips
    tipCar: 'Acceda a Braga por las autopistas A3 (Oporto/Valença) y A11 (Guimarães/Barcelos). Consulte la sección Peajes y Pagos más abajo antes de viajar.',
    tollsGuideHeading: "<i class='fa-solid fa-credit-card' aria-hidden='true'></i> Peajes y Pagos",
    tollsGuideIntro: 'Si va a conducir por Portugal, encontrará dos tipos de autopistas:',
    tollsManualTitle: '1) Peajes Manuales',
    tollsManualDesc: 'Son los más tradicionales: disponen de cabinas donde puede detenerse y pagar en efectivo o con tarjeta bancaria. Elija siempre los carriles señalizados como «pago». Si no dispone de dispositivo «Via Verde», siga siempre el carril con barrera en la salida.',
    tollsManualLaneOk: 'Carriles con barrera / Pago (efectivo o tarjeta)',
    tollsManualLaneWarn: 'Carril verde «V» exclusivo para Via Verde',
    tollsElectronicTitle: '2) Peajes Electrónicos (ex-SCUT)',
    tollsElectronicIntroHtml: 'Aquí no hay cabinas, sino pórticos que registran automáticamente la matrícula del vehículo. Puede consultar el <a href="https://infraestruturas.maps.arcgis.com/apps/webappviewer/index.html?id=b2fe6aea0090417a9eb5a35799baae8e" target="_blank" rel="noopener noreferrer">mapa de autopistas con peaje electrónico aquí</a>. El pago debe realizarse de forma electrónica o anticipada. Para vehículos extranjeros existen varias opciones:',
    tollsEasytollDescHtml: 'Asocia la matrícula del coche a su tarjeta bancaria. Puede adherirse online antes del viaje o al entrar en Portugal a través de <a href="https://www.portugaltolls.com/" target="_blank" rel="noopener noreferrer">Portugal Tolls</a>, en uno de los puntos EasyToll junto a la frontera (normalmente en la primera área de servicio). Consulte los puntos EasyToll fronterizos <a href="https://www.portugaltolls.com/sites/default/files/2026-02/Mapas_Geral_2026_1.pdf" target="_blank" rel="noopener noreferrer">en este mapa</a>.',
    tollsTollcardDescHtml: 'Tarjeta prepago que puede comprar online (<a href="https://www.tollcard.pt/" target="_blank" rel="noopener noreferrer">tollcard.pt</a>), en estaciones de servicio o en oficinas de correos (CTT). Se activa mediante un SMS y queda asociada a la matrícula; puede usar más de una tarjeta para la misma matrícula. Consulte su saldo disponible <a href="https://www.tollcard.pt/fapes/app/consultarsaldo.jsf" target="_blank" rel="noopener noreferrer">en este enlace</a> con su matrícula y clave de activación.',
    tollsViaverdeDescHtml: 'Si ya utiliza <a href="https://www.viaverde.pt/" target="_blank" rel="noopener noreferrer">Via Verde</a> (Portugal), Via T (España) o Télépéage (Francia), puede circular sin preocupaciones. En peajes manuales use los carriles «Via Verde» y en los electrónicos el cobro es automático.',
    tollsScutSignCaption: 'Antes de llegar a un peaje electrónico (ex-SCUT) encontrará esta señal.',
    tollsTipsTitle: '3) Consejos Importantes',
    tollsTipsViaverdeHtml: 'No utilice los carriles «Via Verde» si no dispone de este dispositivo. Si pasase por uno de estos carriles, podrá regularizar el pago sin multa en un punto Via Verde, en correos (CTT) o en <a href="https://www.pagamentodeportagens.pt/" target="_blank" rel="noopener noreferrer">pagamentodeportagens.pt</a> en un plazo de 15 días.',
    tollsViaverdeSignCaption: 'Los carriles exclusivos «Via Verde» están señalizados con este símbolo verde «V».',
    tollsTipsReceipt: 'Conserve siempre el comprobante de adhesión a EasyToll o de recarga de TollCard.',
    tollsTipsClosing: 'Con cualquiera de estas opciones, viajar hasta Braga y por todo Portugal resulta práctico y cómodo.',
    subgroupTollsLinks: 'Registro y Pagos Online',
    subgroupTollsLinksHint: 'Portales oficiales para vehículos nacionales y extranjeros',
    tipPlane: 'El Aeropuerto de Oporto (OPO) está a unos 45 min de Braga, con conexión directa en autobús (GetBus) o tren (CP).',
    tipSanctuaries: 'La Línea 2 de TUB conecta el centro con el Funicular de Bom Jesus; la Línea 88 sube hasta el Santuario de Sameiro.',
    tipWalking: 'El Centro Histórico de Braga es mayoritariamente peatonal: la Estación CP está a ~10 min y la Estación de Autobuses a ~8 min a pie del centro.',

    // Card titles
    cp: 'CP - Trenes',
    rome2rio: 'Rome2Rio (Planificador)',
    cctb: 'Estación Central',
    re: 'Rede Expressos',
    flix: 'FlixBus',
    get: 'GetBus (Aeropuerto)',
    cavado: 'Cávado Mobilidade',
    ave: 'AVE Mobilidade',
    tolls: 'PT Tolls / EasyToll',
    tollcard: 'TollCard',
    viaverde: 'Via Verde Go Toll',
    tollsFines: 'Peajes Pendientes',
    directionsBraga: 'Direcciones a Braga',
    wazeTraffic: 'Waze (Tráfico en Braga)',
    ana: 'Aeropuerto de Oporto',
    skyscanner: 'Skyscanner',
    googleFlights: 'Google Flights',
    rentalcars: 'Rentalcars',
    kayak: 'Kayak (Coches)',
    blablacar: 'BlaBlaCar',
    tub: 'TUB (Autobuses Urbanos)',
    tubMap: 'TUB — Mapa Interactivo',
    moovit: 'Moovit (Braga)',
    spotTouristOffice: 'Oficina de Turismo',
    spotTrainStation: 'Estación de Trenes (CP)',
    spotBusTerminal: 'Estación de Autobuses',
    spotHistoricCenter: 'Centro Histórico / Catedral',
    bomJesusElevator: 'Elevador de Bom Jesus',
    bomJesusTransit: 'Autobús a Bom Jesus',
    sameiroTransit: 'Autobús al Sameiro',
    walkingMap: 'Centro Histórico a Pie',
    cyclingNetwork: 'Red Ciclista de Braga',
    subgroupTaxis: 'Taxis',
    subgroupTaxisHint: 'Llamada directa o web oficial',
    subgroupTvde: 'Servicios VTC',
    subgroupTvdeHint: 'Viajes solicitados mediante aplicación móvil',
    subgroupParkingGeneral: 'Aparcamientos y Autocaravanas',
    subgroupParkingMeters: 'Parquímetros Exteriores',
    subgroupParkingMetersHint: 'Pago en parquímetro o mediante app',
    bragataxis: 'Braga Táxis',
    economicotaxis: 'Eco-Nómico Táxis',
    taxi24: 'Taxi24',
    taxibraga: 'TaxiBraga',
    taxisandique: 'Táxis Andique',
    bolt: 'Bolt',
    pop: 'POP',
    uber: 'Uber',
    parkingCar: 'Aparcamiento (Coches)',
    parkingBike: 'Aparcamiento (Bicicletas)',
    park4night: 'Autocaravanas (Park4Night)',
    parkingMetersDesc: 'Los visitantes pueden pagar el estacionamiento en superficie en los parquímetros o cómodamente desde el móvil con iParque, Via Verde Estacionar o EasyPark — iniciando, ampliando o finalizando en unos pocos toques.',
    parkingRatesTitle: 'Tarifas de estacionamiento',
    rate15minLabel: '15 minutos',
    rate1hLabel: '1 hora',
    rate2hLabel: '2 horas',
    viaverdeEstacionar: 'Via Verde Estacionar',
    iparqueDriver: 'iParque Driver',
    mobie: 'Rede Mobi.e',
    electromaps: 'Electromaps',
    tesla: 'Tesla',
    plugshare: 'PlugShare',
    chargemap: 'Charge Map',
    opencharge: 'Open Charge',
    dgeg: 'DGEG (Combustible)',
    maisgasolina: 'Mais Gasolina',
    googleGas: 'Google Maps (Braga)',

    // Card subtitles
    subCp: 'Trenes urbanos (Oporto) y Alfa Pendular',
    subRome2rio: 'Combinar vuelo, tren y autobús hasta Braga',
    subCctb: 'Terminal central de autobuses de Braga',
    subRe: 'Red nacional de autobuses de larga distancia',
    subFlix: 'Rutas nacionales e internacionales',
    subGet: 'Conexión directa Aeropuerto de Oporto ↔ Braga',
    subCavado: 'Autobuses interurbanos de la región del Cávado',
    subAve: 'Autobuses interurbanos de la región del Ave',
    subTolls: 'Guía y registro de peajes electrónicos',
    subTollcard: 'Tarjeta prepago y consulta de saldo',
    subViaverde: 'Pago de peajes para visitantes extranjeros',
    subTollsFines: 'Consulta y pago en un plazo de 15 días',
    subDirectionsBraga: 'Trazar ruta en coche con Google Maps',
    subWazeTraffic: 'Estado del tráfico y alertas en directo',
    subAna: 'Información de vuelos y accesos (OPO)',
    subSkyscanner: 'Comparador de vuelos hacia Oporto',
    subGoogleFlights: 'Búsqueda de tarifas y horarios de vuelos',
    subRentalcars: 'Comparador de alquiler de vehículos',
    subKayak: 'Búsqueda de coches de alquiler en Portugal',
    subBlablacar: 'Viajes compartidos entre ciudades',
    subTub: 'Red municipal de autobuses de Braga',
    subTubMap: 'Mapa de líneas, paradas y autobuses',
    subMoovit: 'Planificador multimodal de buses y trenes',
    subSpotTouristOffice: 'Av. da Liberdade · Ruta GPS a pie',
    subSpotTrainStation: '~10 min a pie del centro · Ruta GPS',
    subSpotBusTerminal: '~8 min a pie del centro · Ruta GPS',
    subSpotHistoricCenter: 'Zona peatonal · Ruta GPS a pie',
    subBomJesusElevator: 'Funicular histórico impulsado por agua',
    subBomJesusTransit: 'TUB Línea 2 · Rutas en tiempo real',
    subSameiroTransit: 'TUB Línea 88 · Rutas en tiempo real',
    subWalkingMap: 'Navegación a pie hacia Praça da República',
    subCyclingNetwork: 'Carriles bici y red ciclista local',
    subBragataxis: 'Central de taxis 24h · bragataxis.pt',
    subEconomicotaxis: 'Taxis en Braga · economicotaxis.pt',
    subTaxi24: 'Servicio de taxis 24h · Facebook',
    subTaxibraga: 'Taxis en Braga · taxibraga.pt',
    subTaxisandique: 'Taxis y traslados · taxisbraga.pt',
    subBolt: 'Servicio VTC mediante app · bolt.eu',
    subPop: 'Plataforma VTC portuguesa · vaidepop.pt',
    subUber: 'Servicio VTC mediante app · uber.com',
    subParkingCar: 'Aparcamientos, horarios, tarifas y apps de pago en Braga',
    subParkingBike: 'Mapa de aparcamiento para bicicletas',
    subPark4night: 'Áreas de servicio y pernocta en Braga',
    subViaverdeEstacionar: 'Iniciar, ampliar o finalizar el aparcamiento en la app',
    subIparqueDriver: 'Pago móvil en parquímetros de Braga',
    subMobie: 'Red pública nacional de carga eléctrica',
    subElectromaps: 'Mapa de cargadores y estado en directo',
    subTesla: 'Supercargadores y cargadores Tesla',
    subPlugshare: 'Comunidad y mapa global de cargadores',
    subChargemap: 'Planificador de rutas para coches eléctricos',
    subOpencharge: 'Directorio abierto de puntos de carga',
    subDgeg: 'Comparador oficial de precios de combustible',
    subMaisgasolina: 'Gasolineras y precios actualizados en Portugal',
    subGoogleGas: 'Estaciones de servicio cercanas en Braga',

    // Quick Mobility Guide Modal
    guideModalTitle: 'Guía Rápida de Movilidad en Braga',
    guideModalClose: 'Cerrar Guía',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aeropuerto de Oporto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Opción más rápida (Directo ~50 min):</strong> Autobús <strong>GetBus</strong> directo del Aeropuerto a la Estación Central de Braga (CCTB).</li>
        <li><strong>Opción en tren (~1h30):</strong> Tome el Metro de Oporto (Línea E — Violeta) hasta <em>Campanhã</em> y enlace con el tren <strong>CP Urbano</strong> directo a Braga.</li>
      </ul>

      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Cómo usar los Autobuses Urbanos (TUB)</h3>
      <ul>
        <li><strong>Billetes:</strong> Puede comprar un billete sencillo a bordo (al conductor) o recargar una tarjeta en los puntos de venta TUB.</li>
        <li><strong>Santuarios:</strong> La <strong>Línea 2</strong> llega al Funicular de Bom Jesus; la <strong>Línea 88</strong> sube hasta el Santuario de Sameiro.</li>
      </ul>

      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centro Histórico Peatonal</h3>
      <ul>
        <li><strong>Estación de Trenes (CP) → Centro:</strong> ~10 minutos a pie.</li>
        <li><strong>Estación de Autobuses (CCTB) → Centro:</strong> ~8 minutos a pie.</li>
        <li><strong>Oficina de Turismo → Catedral (Sé):</strong> ~5 minutos a pie.</li>
      </ul>

      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Conducir y Peajes</h3>
      <p>Las autopistas A3 y A11 combinan peajes manuales y electrónicos. Si conduce un vehículo con matrícula extranjera, vincule su tarjeta bancaria a la matrícula (PT Tolls / Via Verde Visitors).</p>

      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contactos Útiles (Sin Conexión)</h3>
      <ul>
        <li><strong>Oficina de Turismo de Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>Emergencias Europa:</strong> <a href="tel:112">112</a></li>
      </ul>
    `,

    // iOS Install Modal
    iosModalTitle: 'Instalar en iPhone / iPad',
    iosModalClose: 'Entendido',
    iosModalBodyHtml: `
      <p>Añada <strong>Movilidad en Braga</strong> a su pantalla de inicio para acceder en un toque y consultar sin conexión la Guía Rápida y contactos:</p>
      <ul>
        <li><strong>1.</strong> Pulse el botón <strong>Compartir</strong> <i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> en la barra de Safari.</li>
        <li><strong>2.</strong> Deslice hacia abajo y seleccione <strong>Añadir a pantalla de inicio</strong>.</li>
        <li><strong>3.</strong> Confirme pulsando en <strong>Añadir</strong>.</li>
      </ul>
    `,

    // Footer & Privacy Modal
    footerCopyright: '© 2026 Oficina de Turismo - DAET | CM Braga',
    footerContacts: 'CONTACTOS',
    footerAddress: 'Oficina de Turismo de Braga | Avenida da Liberdade, nº 1 - 4710-305 Braga',
    footerPrivacy: 'Política de Privacidad',
    modalTitle: 'Avisos Legales y Política de Privacidad',
    modalClose: 'Entendido y Cerrar',
    privacyBodyHtml: `
      <h3><i class="fa-solid fa-landmark" aria-hidden="true"></i> 1. Titularidad e Identificación de la Entidad</h3>
      <p>Este portal digital de divulgación turística y movilidad es gestionado por el Municipio de Braga (NIF 506 901 495), con sede en Praça do Município, 4700-435 Braga, a través de la División de Turismo (DAET) y su Oficina de Turismo en Avenida da Liberdade, nº 1, 4710-305 Braga.</p>

      <h3><i class="fa-solid fa-copyright" aria-hidden="true"></i> 2. Propiedad Intelectual y Derechos de Autor</h3>
      <p>Todos los contenidos disponibles en esta plataforma — incluidos textos, imágenes, mapas, marcas (“Visit Braga”), logotipos y elementos gráficos — están protegidos por la legislación de Propiedad Intelectual e Industrial.</p>
      <p>Su visualización y uso están autorizados únicamente con fines personales, educativos o turísticos no comerciales. Queda prohibida la reproducción, modificación o explotación comercial sin autorización previa por escrito del Municipio de Braga.</p>

      <h3><i class="fa-solid fa-user-shield" aria-hidden="true"></i> 3. Tratamiento de Datos Personales (RGPD)</h3>
      <p>El Municipio de Braga garantiza el cumplimiento estricto del Reglamento General de Protección de Datos (Reglamento UE 2016/679) y de la Ley portuguesa n.º 58/2019:</p>
      <ul>
        <li><strong>Finalidad y Minimización:</strong> Este sitio web tiene carácter estrictamente informativo y turístico; no requiere registro de usuarios ni recoge datos personales de identificación directa.</li>
        <li><strong>Datos Técnicos de Acceso:</strong> Los registros técnicos de navegación (dirección IP y logs de servidor) se tratan por interés legítimo para garantizar la seguridad e integridad del servicio.</li>
        <li><strong>Seguridad:</strong> No compartimos, vendemos ni cedemos datos a terceros con fines publicitarios o de marketing.</li>
      </ul>

      <h3><i class="fa-solid fa-cookie-bite" aria-hidden="true"></i> 4. Cookies y Almacenamiento Local</h3>
      <p>De conformidad con la Ley n.º 41/2004, modificada por la Ley n.º 46/2012 (transposición de la Directiva de Privacidad Electrónica de la UE):</p>
      <ul>
        <li><strong>Almacenamiento Estrictamente Necesario:</strong> Utilizamos únicamente almacenamiento local esencial (LocalStorage y caché offline PWA) en su dispositivo para recordar el idioma seleccionado y ofrecer acceso sin conexión a la guía.</li>
        <li><strong>Sin Rastreo ni Cookies de Terceros:</strong> No empleamos cookies analíticas invasivas, píxeles de redes sociales ni cookies de publicidad comportamental.</li>
        <li><strong>Gestión de Preferencias:</strong> Puede bloquear o eliminar los datos almacenados en cualquier momento desde la configuración de su navegador.</li>
      </ul>

      <h3><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> 5. Derechos de los Titulares de los Datos</h3>
      <p>Tiene derecho a solicitar el acceso, rectificación, oposición, limitación y supresión de sus datos conforme a la normativa aplicable, así como a presentar una reclamación ante la autoridad nacional de control: CNPD (<a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>).</p>

      <h3><i class="fa-solid fa-address-card" aria-hidden="true"></i> 6. Contactos Oficiales y Delegado de Protección de Datos</h3>
      <p>Para consultas o ejercicio de sus derechos de privacidad:</p>
      <ul>
        <li><strong>Delegado de Protección de Datos (DPO):</strong> <a href="mailto:dpo@cm-braga.pt">dpo@cm-braga.pt</a></li>
        <li><strong>Oficina de Turismo de Braga:</strong> Av. da Liberdade, nº 1, 4710-305 Braga | Tel: +351 253 262 550 | <a href="mailto:turismo@cm-braga.pt">turismo@cm-braga.pt</a></li>
        <li><strong>Ayuntamiento de Braga (Sede):</strong> Praça do Município, 4700-435 Braga | Tel: +351 253 616 060 | <a href="mailto:municipe@cm-braga.pt">municipe@cm-braga.pt</a></li>
      </ul>
      <p>Consulte la versión íntegra de los avisos legales del Municipio en: <a href="https://cm-braga.pt/pt/0107/avisos-legais" target="_blank" rel="noopener noreferrer">cm-braga.pt/pt/0107/avisos-legais</a></p>
    `,

    // Real-Time TUB Urban Bus Schedules
    tubLiveCardTitle: 'Horarios TUB en Tiempo Real',
    tubLiveCardSub: 'Próximas salidas por parada, GPS y líneas activas',
    tubHomeBannerTitle: 'Horarios TUB en Tiempo Real',
    tubHomeBannerSub: 'Consulte próximos autobuses por parada, GPS o línea activa en Braga',
    tubModalTitle: 'Horarios TUB en Tiempo Real',
    tubModalClose: 'Cerrar',
    tubTabStops: 'Por Parada',
    tubTabLines: 'Líneas Activas',
    tubStopSearchPlaceholder: 'Buscar parada TUB (ej: Central, Bom Jesus, Estación)...',
    tubLineSearchPlaceholder: 'Filtrar línea (ej: 2, 88, 24, Bom Jesus)...',
    tubNearbyBtn: 'Cerca de mí',
    tubRefreshAria: 'Actualizar horarios TUB',
    tubStopGpsLabel: 'Ruta GPS',
    tubSourceNote: 'API Movilidad · TUB Braga · Actualización 30s',
    tubOpenMapBtn: 'Mapa TUB',
    tubSpotCentral: 'Av. Central I',
    tubSpotCentral3: 'Av. Central III',
    tubSpotTrain: 'Estación CP',
    tubSpotBusTerminal: 'Est. Autobuses',
    tubSpotBomJesus: 'Bom Jesus',
    tubSpotSameiro: 'Sameiro',
    tubSpotUminho: 'U. Minho',
    tubSpotHospital: 'Hospital',
    tubNow: 'Ahora',
    tubInMinutes: 'en {min} min',
    tubAllLines: 'Todas',
    tubStatusLive: 'Tiempo real',
    tubStatusScheduled: 'Previsto',
    tubStatusCancelled: 'Suprimido',
    tubLoadingDepartures: 'Cargando próximas salidas TUB...',
    tubLoadingLines: 'Cargando líneas activas en Braga...',
    tubLoadingTrip: 'Cargando paradas del recorrido...',
    tubSearchingStops: 'Buscando paradas TUB...',
    tubNoDepartures: 'No hay salidas previstas en este momento para esta parada.',
    tubNoStopsFound: 'No se encontraron paradas TUB.',
    tubNoLinesFound: 'No hay líneas activas con ese filtro.',
    tubNoItinerary: 'Recorrido detallado no disponible para este viaje.',
    tubSearchResultsTitle: 'Paradas encontradas',
    tubNearbyResultsTitle: 'Paradas más cercanas a usted',
    tubActiveLinesCount: '{count} líneas en circulación ahora',
    tubActiveTripsLabel: '{n} viajes activos',
    tubBackToLines: 'Volver a las líneas',
    tubViewStopHint: 'Ver salidas de esta parada',
    tubGeoLocating: 'Localizando paradas TUB cercanas...',
    tubGeoUnavailable: 'La geolocalización no es compatible con este navegador.',
    tubGeoDenied: 'Permiso de ubicación denegado. Utilice la búsqueda de paradas.',
    tubGeoOutsideBraga: 'Su ubicación está fuera de Braga. Elija una parada arriba.',
    tubOfflineError: 'Sin conexión a internet. Conéctese para consultar horarios en tiempo real.',
    tubErrorFetch: 'No se pudieron obtener los horarios TUB en este momento. Inténtelo de nuevo.',
    tubTabPlanner: 'Destino',
    tubSpotBragaParque: 'Braga Parque',
    tubPlanFromLabel: 'Origen',
    tubPlanToLabel: 'Destino',
    tubPlanFromPlaceholder: '¿Desde dónde sale? (ej: Av. Central, Estación)...',
    tubPlanToPlaceholder: '¿A dónde va? (ej: Bom Jesus, Braga Parque, Hospital)...',
    tubPlanGpsAria: 'Usar mi ubicación actual como origen',
    tubPlanSwapAria: 'Intercambiar origen y destino',
    tubPlanSubmitBtn: 'Ver qué autobús coger',
    tubPlanQuickLabel: 'Destinos frecuentes en Braga:',
    tubPlanMyLocation: 'Mi ubicación (GPS)',
    tubPlanStopBadge: 'Parada TUB',
    tubPlanEmptyHint: 'Elija un destino arriba (o pulse un destino frecuente) para ver qué autobús TUB coger.',
    tubPlanSearching: 'Buscando el mejor autobús TUB...',
    tubPlanPickBoth: 'Indique un origen y un destino en Braga.',
    tubPlanSamePlace: 'El origen y el destino son iguales. Elija un destino diferente.',
    tubPlanNoPlaces: 'No se encontraron paradas o lugares en Braga.',
    tubPlanNoRoutes: 'No hay conexiones TUB disponibles ahora mismo para este trayecto.',
    tubPlanWalkOnly: 'Este destino está cerca a pie: unos {min} min ({dist}), sin necesidad de autobús.',
    tubPlanWalkOption: 'También accesible a pie en unos {min} min ({dist}).',
    tubPlanTakeBusLabel: 'Coger autobús',
    tubPlanTakeBusesLabel: 'Coger autobuses',
    tubPlanDirect: 'Directo',
    tubPlanOneTransfer: '1 transbordo',
    tubPlanTransfers: '{n} transbordos',
    tubPlanWalkStepDist: 'Caminar {min} min ({dist}) hasta {to}',
    tubPlanWalkStep: 'Caminar {min} min hasta {to}',
    tubPlanDestinationWord: 'el destino',
    tubPlanBusLinePrefix: 'Línea',
    tubPlanStopsCount: '{n} paradas',
    tubPlanViewBoardingStop: 'Ver parada',
    tubPlanShowStops: 'Paradas ({n})',
    tubFavoritesLabel: 'Paradas Favoritas',
    tubFavAdd: 'Guardar',
    tubFavAdded: 'Guardada',
    tubFavAddAria: 'Guardar {name} en paradas favoritas',
    tubFavRemoveAria: 'Quitar {name} de paradas favoritas',

    // Integrated Car Parking Modal (Aparcamiento en Braga)
    parkingModalTitle: 'Aparcamiento en Braga',
    parkingModalSubtitle: 'Elija una opción a continuación para obtener información y opciones de pago.',
    parkingBackToCity: 'Volver a En la Ciudad',
    parkingHolidayBanner: '¡Aparcamiento en Superficie Gratis Hoy!',
    parkingSurfaceTitle: 'Aparcamiento en superficie',
    parkingSurfaceNote: 'De pago días laborables (09:00 – 19:00) y sábados (09:00 – 13:00). Gratis domingos y festivos.',
    parkingUndergroundTitle: 'Aparcamiento subterráneo',
    parkingUndergroundNote: 'De pago 24 horas.',
    parkingParksGroupTitle: 'Aparcamientos en Braga',
    parkingParksGroupHint: 'Subterráneos y estacionamiento en superficie',
    parkingUndergroundLabel: 'Aparcamiento Subterráneo',
    parkingUndergroundSub: 'Localizar parkings subterráneos en Google Maps',
    parkingSurfaceLabel: 'Aparcamiento en Superficie (EUB)',
    parkingSurfaceSub: 'Zonas, mapas e información oficial de EUB Braga',
    parkingAppsGroupTitle: 'Aplicaciones de Pago',
    parkingAppsGroupHint: 'Pague el aparcamiento cómodamente desde el móvil',
    parkingIparqueAppLabel: 'iParque (App)',
    parkingIparqueAppSub: 'Pago móvil de aparcamiento en superficie',
    parkingViaverdeAppLabel: 'Via Verde (App)',
    parkingViaverdeAppSub: 'Iniciar, ampliar o finalizar el aparcamiento',
    parkingEasyparkAppLabel: 'EasyPark (App)',
    parkingEasyparkAppSub: 'Aplicación internacional de pago de parking',

    // Home Quick Shortcuts & Global Search
    homeQuickTitle: 'Acceso rápido',
    quickTubLabel: 'Próximo TUB',
    quickTubSub: 'Salidas en directo y rutas',
    quickBomJesusLabel: 'Bom Jesus y Sameiro',
    quickBomJesusSub: 'Líneas 2 y 88 en vivo + funicular',
    quickParkingLabel: 'Aparcar ahora',
    quickParkingSub: 'Horarios, tarifas y apps',
    quickAirportLabel: 'Aeropuerto OPO ↔ Braga',
    quickAirportSub: 'GetBus, tren y coche',
    homeSearchPlaceholder: 'Buscar todo: Bom Jesus, aeropuerto, peajes, parking, TUB...',
    homeSearchAriaLabel: 'Buscar en todos los servicios de movilidad en Braga',
    homeSearchEmpty: 'No se encontraron servicios. Pruebe con «Bom Jesus», «peajes» o «parking».',
    homeSearchGroupArrive: 'Viajar a Braga',
    homeSearchGroupAround: 'En la Ciudad',
    homeSearchOpenView: 'Abrir en la app',

    // Sanctuaries Live Departures (Line 2 & Line 88)
    sanctuariesLiveTitle: 'Próximas salidas TUB desde Av. Central',
    sanctuariesLiveFrom: 'Parada: Central I (Av. Central)',
    sanctuariesLiveLoading: 'Cargando próximas salidas de las Líneas 2 y 88...',
    sanctuariesLiveNone: 'Sin salidas previstas en este momento',
    sanctuariesLiveError: 'Horarios en directo temporalmente no disponibles.',
    sanctuariesLiveOpenTub: 'Ver todos los horarios TUB',
    sanctuariesLine2Dest: 'Bom Jesus (Funicular)',
    sanctuariesLine88Dest: 'Santuario de Sameiro',
    sanctuariesRefreshAria: 'Actualizar salidas hacia Bom Jesus y Sameiro',

    // Airport OPO <-> Braga Comparator
    airportCompareTitle: 'Cómo ir del Aeropuerto de Oporto (OPO) a Braga',
    airportCompareHint: 'Comparación rápida de las 3 opciones principales',
    airportGetbusTitle: 'GetBus Directo',
    airportGetbusTime: '~50 min',
    airportGetbusDesc: 'Autobús directo desde la terminal hasta la estación central (CCTB).',
    airportTrainTitle: 'Metro + Tren CP',
    airportTrainTime: '~1h30',
    airportTrainDesc: 'Metro Línea E hasta Campanhã + tren Urbano CP directo a Braga.',
    airportCarTitle: 'Coche / Taxi (A3)',
    airportCarTime: '~45 min',
    airportCarDesc: 'Trayecto rápido por la autopista A3 (~55 km hasta el centro).'
  },

  fr: {
    pageTitle: 'Mobilité à Braga — Visit Braga',
    metaDescription: 'Planifiez votre voyage vers Braga et déplacez-vous facilement en ville : trains, autocars, péages, aéroport de Porto, bus urbains (TUB), taxis, parking, camping-cars et Bom Jesus.',
    title: 'Mobilité à Braga',
    description: 'Planifiez votre voyage et déplacez-vous en ville :',
    quickGuideBtn: 'Guide Rapide',
    pwaInstallBtn: "Installer l'App",
    offlineBannerText: 'Mode hors ligne — Guide rapide, lignes et contacts disponibles.',
    btnArrive: 'Voyager vers Braga',
    btnArriveSub: 'Trains, autocars, voiture, trafic et aéroport',
    btnAround: 'Se Déplacer',
    btnAroundSub: 'TUB, GPS points clés, Bom Jesus, à pied et parking',
    tabArrive: 'Voyager vers Braga',
    tabAround: 'Se Déplacer',
    labelBack: 'Accueil',
    brandHomeAria: "Retourner à l'écran d'accueil — Visit Braga",
    searchPlaceholder: 'Rechercher : péages, aéroport, Bom Jesus, camping-car...',
    searchAriaLabel: 'Rechercher des services de mobilité',
    searchClearAria: 'Effacer la recherche',
    searchEmptyText: 'Aucun service trouvé dans cette section.',
    searchSwitchBtn: "Voir les résultats dans l'autre section",
    langAriaLabel: 'Changer de langue',
    externalLinkTitle: 'Ouvre dans un nouvel onglet',

    // Headings
    trainHeading: "<i class='fas fa-train' aria-hidden='true'></i> Trains & Planificateur",
    busHeading: "<i class='fas fa-bus' aria-hidden='true'></i> Autocars",
    tollsHeading: "<i class='fas fa-road' aria-hidden='true'></i> Voiture & Trafic",
    planeHeading: "<i class='fas fa-plane-departure' aria-hidden='true'></i> Avion",
    rentacarHeading: "<i class='fas fa-car' aria-hidden='true'></i> Location de Voitures",
    carpoolHeading: "<i class='fas fa-car-side' aria-hidden='true'></i> Covoiturage",
    tubLiveHeading: "<i class='fas fa-clock' aria-hidden='true'></i> Horaires TUB en Temps Réel",
    urbanHeading: "<i class='fas fa-city' aria-hidden='true'></i> Transports Publics",
    keySpotsHeading: "<i class='fas fa-location-crosshairs' aria-hidden='true'></i> Points Clés (GPS)",
    sanctuariesHeading: "<i class='fas fa-mountain' aria-hidden='true'></i> Bom Jesus & Sameiro",
    softMobilityHeading: "<i class='fas fa-person-walking' aria-hidden='true'></i> À Pied & Vélo",
    taxisHeading: "<i class='fas fa-taxi' aria-hidden='true'></i> Taxis & VTC",
    parkingHeading: "<i class='fas fa-square-parking' aria-hidden='true'></i> Parking & Camping-cars",
    evHeading: "<i class='fas fa-charging-station' aria-hidden='true'></i> Bornes de Recharge",
    fuelHeading: "<i class='fas fa-gas-pump' aria-hidden='true'></i> Stations-Service",

    // Contextual tips
    tipCar: 'Rejoignez Braga par les autoroutes A3 (Porto/Valença) et A11 (Guimarães/Barcelos). Consultez la section Péages et Paiements ci-dessous avant de partir.',
    tollsGuideHeading: "<i class='fa-solid fa-credit-card' aria-hidden='true'></i> Péages et Paiements",
    tollsGuideIntro: 'Si vous conduisez au Portugal, vous rencontrerez deux types d’autoroutes :',
    tollsManualTitle: '1) Péages Manuels',
    tollsManualDesc: 'Ce sont les péages traditionnels avec cabines où vous pouvez vous arrêter et payer en espèces ou par carte bancaire. Choisissez toujours les voies indiquées pour le paiement. Sans boîtier « Via Verde », empruntez toujours la voie équipée d’une barrière à la sortie.',
    tollsManualLaneOk: 'Voies avec barrière / Paiement (espèces ou carte)',
    tollsManualLaneWarn: 'Voie verte « V » réservée aux abonnés Via Verde',
    tollsElectronicTitle: '2) Péages Électroniques (ex-SCUT)',
    tollsElectronicIntroHtml: 'Ici, il n’y a pas de cabines, uniquement des portiques qui enregistrent automatiquement votre plaque d’immatriculation. Consultez la <a href="https://infraestruturas.maps.arcgis.com/apps/webappviewer/index.html?id=b2fe6aea0090417a9eb5a35799baae8e" target="_blank" rel="noopener noreferrer">carte des autoroutes à péage électronique ici</a>. Le règlement doit être effectué par voie électronique ou à l’avance. Plusieurs options existent pour les véhicules étrangers :',
    tollsEasytollDescHtml: 'Associe votre plaque d’immatriculation à votre carte bancaire. Adhérez en ligne avant votre voyage ou dès l’entrée au Portugal sur <a href="https://www.portugaltolls.com/" target="_blank" rel="noopener noreferrer">Portugal Tolls</a>, ou à une borne EasyToll près de la frontière (généralement sur la première aire de service). Voir les points EasyToll frontaliers <a href="https://www.portugaltolls.com/sites/default/files/2026-02/Mapas_Geral_2026_1.pdf" target="_blank" rel="noopener noreferrer">sur cette carte</a>.',
    tollsTollcardDescHtml: 'Carte prépayée disponible en ligne (<a href="https://www.tollcard.pt/" target="_blank" rel="noopener noreferrer">tollcard.pt</a>), en station-service ou dans les bureaux de poste (CTT). Activez-la par SMS pour l’associer à votre plaque ; plusieurs cartes peuvent être liées au même véhicule. Consultez le solde disponible <a href="https://www.tollcard.pt/fapes/app/consultarsaldo.jsf" target="_blank" rel="noopener noreferrer">sur ce lien</a> avec votre plaque et votre clé d’activation.',
    tollsViaverdeDescHtml: 'Si vous utilisez déjà <a href="https://www.viaverde.pt/" target="_blank" rel="noopener noreferrer">Via Verde</a> (Portugal), Via T (Espagne) ou Télépéage (France), vous pouvez circuler librement. Aux péages manuels, utilisez les voies « Via Verde » et aux portiques électroniques, le débit est automatique.',
    tollsScutSignCaption: 'Avant d’arriver à un péage électronique (ex-SCUT), vous rencontrerez ce panneau.',
    tollsTipsTitle: '3) Conseils Importants',
    tollsTipsViaverdeHtml: 'N’empruntez pas les voies « Via Verde » sans boîtier dédié. En cas de passage accidentel, vous pouvez régulariser le paiement sans amende dans un point Via Verde, à la poste (CTT) ou sur <a href="https://www.pagamentodeportagens.pt/" target="_blank" rel="noopener noreferrer">pagamentodeportagens.pt</a> sous 15 jours.',
    tollsViaverdeSignCaption: 'Les voies réservées « Via Verde » sont signalées par ce symbole vert « V ».',
    tollsTipsReceipt: 'Conservez toujours le justificatif d’adhésion EasyToll ou de rechargement TollCard.',
    tollsTipsClosing: 'Avec l’une de ces options, voyager vers Braga et à travers le Portugal devient simple et pratique.',
    subgroupTollsLinks: 'Adhésion et Paiements en Ligne',
    subgroupTollsLinksHint: 'Portails officiels pour véhicules nationaux et étrangers',
    tipPlane: "L'Aéroport de Porto (OPO) se trouve à environ 45 min de Braga, avec navette directe (GetBus) ou liaison ferroviaire (CP).",
    tipSanctuaries: 'La Ligne 2 des TUB relie le centre au Funiculaire du Bom Jesus ; la Ligne 88 monte jusqu’au Sanctuaire du Sameiro.',
    tipWalking: 'Le centre historique de Braga est largement piétonnier : la gare CP est à ~10 min et la gare routière à ~8 min à pied du centre.',

    // Card titles
    cp: 'CP - Trains',
    rome2rio: 'Rome2Rio (Planificateur)',
    cctb: 'Gare Routière',
    re: 'Rede Expressos',
    flix: 'FlixBus',
    get: 'GetBus (Aéroport)',
    cavado: 'Cávado Mobilidade',
    ave: 'AVE Mobilidade',
    tolls: 'PT Tolls / EasyToll',
    tollcard: 'TollCard',
    viaverde: 'Via Verde Go Toll',
    tollsFines: 'Péages Impayés',
    directionsBraga: 'Directions pour Braga',
    wazeTraffic: 'Waze (Trafic à Braga)',
    ana: 'Aéroport de Porto',
    skyscanner: 'Skyscanner',
    googleFlights: 'Google Flights',
    rentalcars: 'Rentalcars',
    kayak: 'Kayak (Voitures)',
    blablacar: 'BlaBlaCar',
    tub: 'TUB (Bus Urbains)',
    tubMap: 'TUB — Carte Interactive',
    moovit: 'Moovit (Braga)',
    spotTouristOffice: 'Office de Tourisme',
    spotTrainStation: 'Gare Ferroviaire (CP)',
    spotBusTerminal: 'Gare Routière (CCTB)',
    spotHistoricCenter: 'Centre Historique / Cathédrale',
    bomJesusElevator: 'Funiculaire du Bom Jesus',
    bomJesusTransit: 'Bus vers Bom Jesus',
    sameiroTransit: 'Bus vers le Sameiro',
    walkingMap: 'Centre Historique à Pied',
    cyclingNetwork: 'Réseau Cyclable de Braga',
    subgroupTaxis: 'Taxis',
    subgroupTaxisHint: 'Appel direct ou site officiel',
    subgroupTvde: 'Services VTC',
    subgroupTvdeHint: 'Trajets réservés via application mobile',
    subgroupParkingGeneral: 'Parkings & Camping-cars',
    subgroupParkingMeters: 'Horodateurs de Rue',
    subgroupParkingMetersHint: 'Paiement à l’horodateur ou via appli',
    bragataxis: 'Braga Táxis',
    economicotaxis: 'Eco-Nómico Táxis',
    taxi24: 'Taxi24',
    taxibraga: 'TaxiBraga',
    taxisandique: 'Táxis Andique',
    bolt: 'Bolt',
    pop: 'POP',
    uber: 'Uber',
    parkingCar: 'Parking (Voitures)',
    parkingBike: 'Parking (Vélos)',
    park4night: 'Camping-cars (Park4Night)',
    parkingMetersDesc: 'Les visiteurs peuvent régler le stationnement en surface aux horodateurs ou plus facilement via les applis iParque, Via Verde Estacionar ou EasyPark — pour démarrer, prolonger ou arrêter en quelques clics.',
    parkingRatesTitle: 'Tarifs du stationnement',
    rate15minLabel: '15 minutes',
    rate1hLabel: '1 heure',
    rate2hLabel: '2 heures',
    viaverdeEstacionar: 'Via Verde Estacionar',
    iparqueDriver: 'iParque Driver',
    mobie: 'Rede Mobi.e',
    electromaps: 'Electromaps',
    tesla: 'Tesla',
    plugshare: 'PlugShare',
    chargemap: 'Charge Map',
    opencharge: 'Open Charge',
    dgeg: 'DGEG (Carburant)',
    maisgasolina: 'Mais Gasolina',
    googleGas: 'Google Maps (Braga)',

    // Card subtitles
    subCp: 'Trains urbains (Porto) et Alfa Pendular',
    subRome2rio: 'Combiner vol, train et bus vers Braga',
    subCctb: 'Gare routière centrale de Braga',
    subRe: "Réseau national d'autocars longue distance",
    subFlix: 'Lignes nationales et européennes',
    subGet: 'Navette directe Aéroport de Porto ↔ Braga',
    subCavado: 'Bus régionaux de la zone du Cávado',
    subAve: "Bus régionaux de la zone de l'Ave",
    subTolls: 'Guide et adhésion aux péages électroniques',
    subTollcard: 'Carte prépayée et consultation du solde',
    subViaverde: 'Paiement des péages pour visiteurs',
    subTollsFines: 'Consulter et régler sous 15 jours',
    subDirectionsBraga: 'Itinéraire voiture sur Google Maps',
    subWazeTraffic: 'Conditions de circulation et alertes en direct',
    subAna: 'Infos vols et accès aéroport (OPO)',
    subSkyscanner: 'Comparateur de vols vers Porto',
    subGoogleFlights: 'Recherche de tarifs et horaires de vols',
    subRentalcars: 'Comparateur de location de voitures',
    subKayak: 'Recherche de voitures de location au Portugal',
    subBlablacar: 'Covoiturage entre villes',
    subTub: 'Réseau municipal de bus urbains de Braga',
    subTubMap: 'Carte des lignes, arrêts et bus urbains',
    subMoovit: 'Planificateur multimodal bus et trains',
    subSpotTouristOffice: 'Av. da Liberdade · Itinéraire GPS à pied',
    subSpotTrainStation: '~10 min à pied du centre · Itinéraire GPS',
    subSpotBusTerminal: '~8 min à pied du centre · Itinéraire GPS',
    subSpotHistoricCenter: 'Zone piétonne · Itinéraire GPS à pied',
    subBomJesusElevator: 'Funiculaire historique à contrepoids d’eau',
    subBomJesusTransit: 'TUB Ligne 2 · Itinéraires en direct',
    subSameiroTransit: 'TUB Ligne 88 · Itinéraires en direct',
    subWalkingMap: 'Itinéraire piéton vers Praça da República',
    subCyclingNetwork: 'Pistes cyclables et équipements vélos',
    subBragataxis: 'Centrale de taxis 24h/24 · bragataxis.pt',
    subEconomicotaxis: 'Taxis à Braga · economicotaxis.pt',
    subTaxi24: 'Service de taxis 24h/24 · Facebook',
    subTaxibraga: 'Taxis à Braga · taxibraga.pt',
    subTaxisandique: 'Taxis et transferts · taxisbraga.pt',
    subBolt: 'Service VTC via application · bolt.eu',
    subPop: 'Plateforme VTC portugaise · vaidepop.pt',
    subUber: 'Service VTC via application · uber.com',
    subParkingCar: 'Parkings, horaires, tarifs et applis de paiement à Braga',
    subParkingBike: 'Carte des stationnements vélos',
    subPark4night: 'Aires de services et nuitées à Braga',
    subViaverdeEstacionar: 'Démarrer, prolonger ou arrêter le stationnement via l’appli',
    subIparqueDriver: 'Paiement mobile des horodateurs à Braga',
    subMobie: 'Réseau public national de recharge électrique',
    subElectromaps: 'Carte des bornes et disponibilité en direct',
    subTesla: 'Superchargeurs et bornes Tesla',
    subPlugshare: 'Carte communautaire des bornes de recharge',
    subChargemap: "Planificateur d'itinéraires électriques",
    subOpencharge: 'Répertoire ouvert des points de charge',
    subDgeg: 'Comparateur officiel des prix du carburant',
    subMaisgasolina: 'Stations et prix actualisés au Portugal',
    subGoogleGas: 'Stations-service les plus proches à Braga',

    // Quick Mobility Guide Modal
    guideModalTitle: 'Guide Rapide de Mobilité à Braga',
    guideModalClose: 'Fermer le Guide',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aéroport de Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Option la plus rapide (Direct ~50 min) :</strong> Navette <strong>GetBus</strong> directe de l'Aéroport à la Gare Routière de Braga (CCTB).</li>
        <li><strong>Option train (~1h30) :</strong> Prenez le Métro de Porto (Ligne E — Violette) jusqu'à <em>Campanhã</em>, puis le train <strong>CP Urbain</strong> direct vers Braga.</li>
      </ul>

      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Utiliser les Bus Urbains (TUB)</h3>
      <ul>
        <li><strong>Billets :</strong> Achetez un ticket à bord auprès du chauffeur ou rechargez une carte aux guichets TUB et points de vente agréés.</li>
        <li><strong>Sanctuaires :</strong> La <strong>Ligne 2</strong> rejoint le Funiculaire du Bom Jesus ; la <strong>Ligne 88</strong> monte jusqu'au Sanctuaire du Sameiro.</li>
      </ul>

      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centre Historique Piétonnier</h3>
      <ul>
        <li><strong>Gare CP → Centre-ville :</strong> ~10 minutes à pied.</li>
        <li><strong>Gare Routière (CCTB) → Centre-ville :</strong> ~8 minutes à pied.</li>
        <li><strong>Office de Tourisme → Cathédrale (Sé) :</strong> ~5 minutes à pied.</li>
      </ul>

      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Conduite et Péages</h3>
      <p>Les autoroutes A3 et A11 combinent péages manuels et électroniques. Avec une plaque étrangère, associez votre carte bancaire à votre immatriculation (PT Tolls / Via Verde Visitors).</p>

      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contacts Utiles (Hors Ligne)</h3>
      <ul>
        <li><strong>Office de Tourisme de Braga :</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>Urgences Europe :</strong> <a href="tel:112">112</a></li>
      </ul>
    `,

    // iOS Install Modal
    iosModalTitle: 'Installer sur iPhone / iPad',
    iosModalClose: 'Compris',
    iosModalBodyHtml: `
      <p>Ajoutez <strong>Mobilité à Braga</strong> sur votre écran d'accueil pour un accès instantané et consulter hors ligne le Guide Rapide et les contacts :</p>
      <ul>
        <li><strong>1.</strong> Touchez le bouton <strong>Partager</strong> <i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> dans Safari.</li>
        <li><strong>2.</strong> Faites défiler et choisissez <strong>Sur l'écran d'accueil</strong>.</li>
        <li><strong>3.</strong> Validez en appuyant sur <strong>Ajouter</strong>.</li>
      </ul>
    `,

    // Footer & Privacy Modal
    footerCopyright: '© 2026 Office de Tourisme - DAET | CM Braga',
    footerContacts: 'CONTACTS',
    footerAddress: 'Office de Tourisme de Braga | Avenida da Liberdade, nº 1 - 4710-305 Braga',
    footerPrivacy: 'Politique de confidentialité',
    modalTitle: 'Mentions Légales et Politique de Confidentialité',
    modalClose: 'Compris et Fermer',
    privacyBodyHtml: `
      <h3><i class="fa-solid fa-landmark" aria-hidden="true"></i> 1. Propriété et Identification de l'Entité</h3>
      <p>Ce portail numérique d'information touristique et de mobilité est géré par la Municipalité de Braga (NIF 506 901 495), sise Praça do Município, 4700-435 Braga, via sa Division du Tourisme (DAET) et l'Office de Tourisme situé Avenida da Liberdade, nº 1, 4710-305 Braga.</p>

      <h3><i class="fa-solid fa-copyright" aria-hidden="true"></i> 2. Propriété Intellectuelle et Droits d'Auteur</h3>
      <p>L'ensemble des contenus présents sur cette plateforme — textes, photographies, cartes, marques (« Visit Braga »), logos et éléments graphiques — est protégé par la législation sur les droits d'auteur et la propriété industrielle.</p>
      <p>La consultation et l'utilisation sont autorisées uniquement à des fins personnelles, éducatives ou touristiques non commerciales. Toute reproduction, modification ou exploitation commerciale sans accord écrit préalable de la Municipalité de Braga est interdite.</p>

      <h3><i class="fa-solid fa-user-shield" aria-hidden="true"></i> 3. Traitement des Données Personnelles (RGPD)</h3>
      <p>La Municipalité de Braga veille au strict respect du Règlement Général sur la Protection des Données (Règlement UE 2016/679) et de la loi portugaise n° 58/2019 :</p>
      <ul>
        <li><strong>Finalité et Minimisation :</strong> Ce site est strictement informatif et touristique ; il ne nécessite aucune inscription et ne collecte aucune donnée personnelle directement identifiable.</li>
        <li><strong>Données Techniques d'Accès :</strong> Les journaux techniques (adresse IP et journaux serveur) sont traités sur la base de l'intérêt légitime afin d'assurer la sécurité et l'intégrité du service.</li>
        <li><strong>Sécurité :</strong> Nous ne partageons, ne vendons ni ne cédons aucune donnée à des tiers à des fins publicitaires ou commerciales.</li>
      </ul>

      <h3><i class="fa-solid fa-cookie-bite" aria-hidden="true"></i> 4. Cookies et Stockage Local</h3>
      <p>Conformément à la loi n° 41/2004, modifiée par la loi n° 46/2012 (transposition de la directive européenne ePrivacy) :</p>
      <ul>
        <li><strong>Stockage Strictement Nécessaire :</strong> Nous utilisons uniquement le stockage local essentiel (LocalStorage et cache hors ligne PWA) sur votre appareil afin de mémoriser votre langue et rendre le guide accessible hors ligne.</li>
        <li><strong>Aucun Suivi Tiers :</strong> Nous n'utilisons aucun cookie analytique intrusif, pixel de réseau social ni cookie publicitaire comportemental.</li>
        <li><strong>Gestion des Préférences :</strong> Vous pouvez à tout moment bloquer ou supprimer ces données dans les paramètres de votre navigateur.</li>
      </ul>

      <h3><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> 5. Droits des Personnes Concernées</h3>
      <p>Vous disposez d'un droit d'accès, de rectification, d'opposition, de limitation et d'effacement de vos données conformément à la loi, ainsi que du droit d'introduire une réclamation auprès de la CNPD (<a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>).</p>

      <h3><i class="fa-solid fa-address-card" aria-hidden="true"></i> 6. Contacts Officiels et Délégué à la Protection des Données</h3>
      <p>Pour toute question ou pour exercer vos droits en matière de confidentialité :</p>
      <ul>
        <li><strong>Délégué à la Protection des Données (DPO) :</strong> <a href="mailto:dpo@cm-braga.pt">dpo@cm-braga.pt</a></li>
        <li><strong>Office de Tourisme de Braga :</strong> Av. da Liberdade, nº 1, 4710-305 Braga | Tél. : +351 253 262 550 | <a href="mailto:turismo@cm-braga.pt">turismo@cm-braga.pt</a></li>
        <li><strong>Mairie de Braga (Siège) :</strong> Praça do Município, 4700-435 Braga | Tél. : +351 253 616 060 | <a href="mailto:municipe@cm-braga.pt">municipe@cm-braga.pt</a></li>
      </ul>
      <p>Consultez la version intégrale des mentions légales de la Municipalité sur : <a href="https://cm-braga.pt/pt/0107/avisos-legais" target="_blank" rel="noopener noreferrer">cm-braga.pt/pt/0107/avisos-legais</a></p>
    `,

    // Real-Time TUB Urban Bus Schedules
    tubLiveCardTitle: 'Horaires TUB en Temps Réel',
    tubLiveCardSub: 'Prochains départs par arrêt, GPS et lignes actives',
    tubHomeBannerTitle: 'Horaires TUB en Temps Réel',
    tubHomeBannerSub: 'Prochains bus par arrêt, GPS ou ligne active à Braga',
    tubModalTitle: 'Horaires TUB en Temps Réel',
    tubModalClose: 'Fermer',
    tubTabStops: 'Par Arrêt',
    tubTabLines: 'Lignes Actives',
    tubStopSearchPlaceholder: 'Rechercher un arrêt TUB (ex : Central, Bom Jesus, Gare)...',
    tubLineSearchPlaceholder: 'Filtrer une ligne (ex : 2, 88, 24, Bom Jesus)...',
    tubNearbyBtn: 'Autour de moi',
    tubRefreshAria: 'Actualiser les horaires TUB',
    tubStopGpsLabel: 'Itinéraire GPS',
    tubSourceNote: 'API Mobilité · TUB Braga · Actualisation 30s',
    tubOpenMapBtn: 'Carte TUB',
    tubSpotCentral: 'Av. Central I',
    tubSpotCentral3: 'Av. Central III',
    tubSpotTrain: 'Gare CP',
    tubSpotBusTerminal: 'Gare Routière',
    tubSpotBomJesus: 'Bom Jesus',
    tubSpotSameiro: 'Sameiro',
    tubSpotUminho: 'U. Minho',
    tubSpotHospital: 'Hôpital',
    tubNow: 'Maintenant',
    tubInMinutes: 'dans {min} min',
    tubAllLines: 'Toutes',
    tubStatusLive: 'Temps réel',
    tubStatusScheduled: 'Prévu',
    tubStatusCancelled: 'Supprimé',
    tubLoadingDepartures: 'Chargement des prochains départs TUB...',
    tubLoadingLines: 'Chargement des lignes actives à Braga...',
    tubLoadingTrip: 'Chargement des arrêts du trajet...',
    tubSearchingStops: 'Recherche d’arrêts TUB...',
    tubNoDepartures: 'Aucun départ prévu prochainement pour cet arrêt.',
    tubNoStopsFound: 'Aucun arrêt TUB trouvé.',
    tubNoLinesFound: 'Aucune ligne active ne correspond à ce filtre.',
    tubNoItinerary: 'Liste détaillée des arrêts indisponible pour ce trajet.',
    tubSearchResultsTitle: 'Arrêts trouvés',
    tubNearbyResultsTitle: 'Arrêts TUB les plus proches',
    tubActiveLinesCount: '{count} lignes en circulation actuellement',
    tubActiveTripsLabel: '{n} trajets actifs',
    tubBackToLines: 'Retour aux lignes',
    tubViewStopHint: 'Voir les départs de cet arrêt',
    tubGeoLocating: 'Recherche des arrêts TUB à proximité...',
    tubGeoUnavailable: 'La géolocalisation n’est pas prise en charge par ce navigateur.',
    tubGeoDenied: 'Autorisation de localisation refusée. Utilisez la recherche d’arrêts.',
    tubGeoOutsideBraga: 'Votre position est en dehors de Braga. Choisissez un arrêt ci-dessus.',
    tubOfflineError: 'Hors ligne. Reconnectez-vous pour consulter les horaires en temps réel.',
    tubErrorFetch: 'Impossible de charger les horaires TUB pour le moment. Réessayez.',
    tubTabPlanner: 'Destination',
    tubSpotBragaParque: 'Braga Parque',
    tubPlanFromLabel: 'Départ',
    tubPlanToLabel: 'Destination',
    tubPlanFromPlaceholder: 'D’où partez-vous ? (ex : Av. Central, Gare)...',
    tubPlanToPlaceholder: 'Où allez-vous ? (ex : Bom Jesus, Braga Parque, Hôpital)...',
    tubPlanGpsAria: 'Utiliser ma position actuelle comme départ',
    tubPlanSwapAria: 'Inverser départ et destination',
    tubPlanSubmitBtn: 'Voir quel bus prendre',
    tubPlanQuickLabel: 'Destinations fréquentes à Braga :',
    tubPlanMyLocation: 'Ma position (GPS)',
    tubPlanStopBadge: 'Arrêt TUB',
    tubPlanEmptyHint: 'Choisissez une destination ci-dessus (ou un lieu fréquent) pour voir quel bus TUB prendre.',
    tubPlanSearching: 'Recherche du meilleur bus TUB...',
    tubPlanPickBoth: 'Veuillez indiquer un point de départ et une destination à Braga.',
    tubPlanSamePlace: 'Le départ et la destination sont identiques. Choisissez une autre destination.',
    tubPlanNoPlaces: 'Aucun arrêt ou lieu trouvé à Braga.',
    tubPlanNoRoutes: 'Aucune liaison TUB disponible actuellement pour ce trajet.',
    tubPlanWalkOnly: 'Cette destination est proche à pied : environ {min} min ({dist}), sans besoin de bus.',
    tubPlanWalkOption: 'Également accessible à pied en environ {min} min ({dist}).',
    tubPlanTakeBusLabel: 'Prendre le bus',
    tubPlanTakeBusesLabel: 'Prendre les bus',
    tubPlanDirect: 'Direct',
    tubPlanOneTransfer: '1 correspondance',
    tubPlanTransfers: '{n} correspondances',
    tubPlanWalkStepDist: 'Marcher {min} min ({dist}) jusqu’à {to}',
    tubPlanWalkStep: 'Marcher {min} min jusqu’à {to}',
    tubPlanDestinationWord: 'la destination',
    tubPlanBusLinePrefix: 'Ligne',
    tubPlanStopsCount: '{n} arrêts',
    tubPlanViewBoardingStop: 'Voir l’arrêt',
    tubPlanShowStops: 'Arrêts ({n})',
    tubFavoritesLabel: 'Arrêts Favoris',
    tubFavAdd: 'Enregistrer',
    tubFavAdded: 'Enregistré',
    tubFavAddAria: 'Enregistrer {name} dans les arrêts favoris',
    tubFavRemoveAria: 'Retirer {name} des arrêts favoris',

    // Integrated Car Parking Modal (Parking à Braga)
    parkingModalTitle: 'Parking à Braga',
    parkingModalSubtitle: 'Choisissez une option ci-dessous pour plus d’informations et options de paiement.',
    parkingBackToCity: 'Retour à Se Déplacer',
    parkingHolidayBanner: 'Stationnement en Surface Gratuit Aujourd’hui !',
    parkingSurfaceTitle: 'Parking en surface',
    parkingSurfaceNote: 'Payant en semaine (09:00 – 19:00) et le samedi (09:00 – 13:00). Gratuit le dimanche et les jours fériés.',
    parkingUndergroundTitle: 'Parking souterrain',
    parkingUndergroundNote: 'Payant 24h/24.',
    parkingParksGroupTitle: 'Parkings à Braga',
    parkingParksGroupHint: 'Parkings souterrains et zones en surface',
    parkingUndergroundLabel: 'Parking Souterrain',
    parkingUndergroundSub: 'Localiser les parkings souterrains sur Google Maps',
    parkingSurfaceLabel: 'Parking en Surface (EUB)',
    parkingSurfaceSub: 'Zones, cartes et informations officielles EUB Braga',
    parkingAppsGroupTitle: 'Applications de Paiement',
    parkingAppsGroupHint: 'Réglez votre stationnement depuis votre téléphone',
    parkingIparqueAppLabel: 'iParque (App)',
    parkingIparqueAppSub: 'Paiement mobile du stationnement en surface',
    parkingViaverdeAppLabel: 'Via Verde (App)',
    parkingViaverdeAppSub: 'Démarrer, prolonger ou arrêter le stationnement',
    parkingEasyparkAppLabel: 'EasyPark (App)',
    parkingEasyparkAppSub: 'Application internationale de paiement de parking',

    // Home Quick Shortcuts & Global Search
    homeQuickTitle: 'Accès rapide',
    quickTubLabel: 'Prochain bus TUB',
    quickTubSub: 'Horaires en direct & trajets',
    quickBomJesusLabel: 'Bom Jesus & Sameiro',
    quickBomJesusSub: 'Lignes 2 & 88 en direct + funiculaire',
    quickParkingLabel: 'Se garer maintenant',
    quickParkingSub: 'Horaires, tarifs & applis',
    quickAirportLabel: 'Aéroport OPO ↔ Braga',
    quickAirportSub: 'GetBus, train & voiture',
    homeSearchPlaceholder: 'Tout rechercher : Bom Jesus, aéroport, péages, parking, TUB...',
    homeSearchAriaLabel: 'Rechercher dans tous les services de mobilité à Braga',
    homeSearchEmpty: 'Aucun service trouvé. Essayez « Bom Jesus », « péages » ou « parking ».',
    homeSearchGroupArrive: 'Voyager vers Braga',
    homeSearchGroupAround: 'Se Déplacer',
    homeSearchOpenView: 'Ouvrir dans l’app',

    // Sanctuaries Live Departures (Line 2 & Line 88)
    sanctuariesLiveTitle: 'Prochains départs TUB depuis Av. Central',
    sanctuariesLiveFrom: 'Arrêt : Central I (Av. Central)',
    sanctuariesLiveLoading: 'Chargement des prochains départs Lignes 2 et 88...',
    sanctuariesLiveNone: 'Aucun départ prévu pour le moment',
    sanctuariesLiveError: 'Horaires en direct temporairement indisponibles.',
    sanctuariesLiveOpenTub: 'Voir tous les horaires TUB',
    sanctuariesLine2Dest: 'Bom Jesus (Funiculaire)',
    sanctuariesLine88Dest: 'Sanctuaire du Sameiro',
    sanctuariesRefreshAria: 'Actualiser les départs vers Bom Jesus et Sameiro',

    // Airport OPO <-> Braga Comparator
    airportCompareTitle: 'Aéroport de Porto (OPO) ↔ Braga en un coup d’œil',
    airportCompareHint: 'Comparatif rapide des 3 options principales',
    airportGetbusTitle: 'GetBus Direct',
    airportGetbusTime: '~50 min',
    airportGetbusDesc: 'Navette directe du terminal à la gare routière de Braga (CCTB).',
    airportTrainTitle: 'Métro + Train CP',
    airportTrainTime: '~1h30',
    airportTrainDesc: 'Métro Ligne E jusqu’à Campanhã + train CP Urbain direct.',
    airportCarTitle: 'Voiture / Taxi (A3)',
    airportCarTime: '~45 min',
    airportCarDesc: 'Trajet direct par l’autoroute A3 (~55 km jusqu’au centre).'
  },

  ...EXTRA_TRANSLATIONS
};

for (const [langCode, extraDict] of Object.entries(TOURISM_TRANSLATIONS)) {
  if (TRANSLATIONS[langCode]) {
    Object.assign(TRANSLATIONS[langCode], extraDict);
  }
}

/**
 * Mapping between DOM element IDs and their textContent translation keys.
 */
export const TEXT_BINDINGS = {
  'title': 'title',
  'description': 'description',
  'quick-guide-label': 'quickGuideBtn',
  'pwa-install-label': 'pwaInstallBtn',
  'offline-banner-text': 'offlineBannerText',
  'btn-arrive': 'btnArrive',
  'btn-arrive-sub': 'btnArriveSub',
  'btn-around': 'btnAround',
  'btn-around-sub': 'btnAroundSub',
  'home-quick-title': 'homeQuickTitle',
  'quick-tub-label': 'quickTubLabel',
  'quick-tub-sub': 'quickTubSub',
  'quick-bomjesus-label': 'quickBomJesusLabel',
  'quick-bomjesus-sub': 'quickBomJesusSub',
  'quick-parking-label': 'quickParkingLabel',
  'quick-parking-sub': 'quickParkingSub',
  'quick-airport-label': 'quickAirportLabel',
  'quick-airport-sub': 'quickAirportSub',
  'tab-arrive-label': 'tabArrive',
  'tab-around-label': 'tabAround',
  'label-back': 'labelBack',
  'search-empty-text': 'searchEmptyText',
  'search-switch-label': 'searchSwitchBtn',
  'tip-car': 'tipCar',
  'tip-plane': 'tipPlane',
  'tip-sanctuaries': 'tipSanctuaries',
  'tip-walking': 'tipWalking',
  'label-cp': 'cp',
  'sub-cp': 'subCp',
  'label-rome2rio': 'rome2rio',
  'sub-rome2rio': 'subRome2rio',
  'label-cctb': 'cctb',
  'sub-cctb': 'subCctb',
  'label-re': 're',
  'sub-re': 'subRe',
  'label-flix': 'flix',
  'sub-flix': 'subFlix',
  'label-get': 'get',
  'sub-get': 'subGet',
  'label-cavado': 'cavado',
  'sub-cavado': 'subCavado',
  'label-ave': 'ave',
  'sub-ave': 'subAve',
  'subgroup-tolls-links-label': 'subgroupTollsLinks',
  'subgroup-tolls-links-hint': 'subgroupTollsLinksHint',
  'label-tolls': 'tolls',
  'sub-tolls': 'subTolls',
  'label-tollcard': 'tollcard',
  'sub-tollcard': 'subTollcard',
  'label-viaverde': 'viaverde',
  'sub-viaverde': 'subViaverde',
  'label-tolls-fines': 'tollsFines',
  'sub-tolls-fines': 'subTollsFines',
  'label-directions-braga': 'directionsBraga',
  'sub-directions-braga': 'subDirectionsBraga',
  'label-waze-traffic': 'wazeTraffic',
  'sub-waze-traffic': 'subWazeTraffic',
  'label-ana': 'ana',
  'sub-ana': 'subAna',
  'airport-compare-title': 'airportCompareTitle',
  'airport-compare-hint': 'airportCompareHint',
  'airport-getbus-title': 'airportGetbusTitle',
  'airport-getbus-time': 'airportGetbusTime',
  'airport-getbus-desc': 'airportGetbusDesc',
  'airport-train-title': 'airportTrainTitle',
  'airport-train-time': 'airportTrainTime',
  'airport-train-desc': 'airportTrainDesc',
  'airport-car-title': 'airportCarTitle',
  'airport-car-time': 'airportCarTime',
  'airport-car-desc': 'airportCarDesc',
  'label-skyscanner': 'skyscanner',
  'sub-skyscanner': 'subSkyscanner',
  'label-google-flights': 'googleFlights',
  'sub-google-flights': 'subGoogleFlights',
  'label-rentalcars': 'rentalcars',
  'sub-rentalcars': 'subRentalcars',
  'label-kayak': 'kayak',
  'sub-kayak': 'subKayak',
  'label-blablacar': 'blablacar',
  'sub-blablacar': 'subBlablacar',
  'label-tub': 'tub',
  'sub-tub': 'subTub',
  'label-tub-map': 'tubMap',
  'sub-tub-map': 'subTubMap',
  'label-spot-tourist-office': 'spotTouristOffice',
  'sub-spot-tourist-office': 'subSpotTouristOffice',
  'label-spot-train-station': 'spotTrainStation',
  'sub-spot-train-station': 'subSpotTrainStation',
  'label-spot-bus-terminal': 'spotBusTerminal',
  'sub-spot-bus-terminal': 'subSpotBusTerminal',
  'label-spot-historic-center': 'spotHistoricCenter',
  'sub-spot-historic-center': 'subSpotHistoricCenter',
  'label-bom-jesus-elevator': 'bomJesusElevator',
  'sub-bom-jesus-elevator': 'subBomJesusElevator',
  'label-bom-jesus-transit': 'bomJesusTransit',
  'sub-bom-jesus-transit': 'subBomJesusTransit',
  'label-sameiro-transit': 'sameiroTransit',
  'sub-sameiro-transit': 'subSameiroTransit',
  'label-walking-map': 'walkingMap',
  'sub-walking-map': 'subWalkingMap',
  'label-cycling-network': 'cyclingNetwork',
  'sub-cycling-network': 'subCyclingNetwork',
  'sanctuaries-live-title': 'sanctuariesLiveTitle',
  'sanctuaries-live-from': 'sanctuariesLiveFrom',
  'sanctuaries-live-open-tub-label': 'sanctuariesLiveOpenTub',
  'subgroup-taxis-label': 'subgroupTaxis',
  'subgroup-taxis-hint': 'subgroupTaxisHint',
  'subgroup-tvde-label': 'subgroupTvde',
  'subgroup-tvde-hint': 'subgroupTvdeHint',
  'label-bragataxis': 'bragataxis',
  'sub-bragataxis': 'subBragataxis',
  'label-economicotaxis': 'economicotaxis',
  'sub-economicotaxis': 'subEconomicotaxis',
  'label-taxi24': 'taxi24',
  'sub-taxi24': 'subTaxi24',
  'label-taxibraga': 'taxibraga',
  'sub-taxibraga': 'subTaxibraga',
  'label-taxisandique': 'taxisandique',
  'sub-taxisandique': 'subTaxisandique',
  'label-bolt': 'bolt',
  'sub-bolt': 'subBolt',
  'label-pop': 'pop',
  'sub-pop': 'subPop',
  'label-uber': 'uber',
  'sub-uber': 'subUber',
  'label-parking-car': 'parkingCar',
  'sub-parking-car': 'subParkingCar',
  'label-parking-bike': 'parkingBike',
  'sub-parking-bike': 'subParkingBike',
  'label-park4night': 'park4night',
  'sub-park4night': 'subPark4night',
  'parking-meters-desc': 'parkingMetersDesc',
  'parking-rates-title': 'parkingRatesTitle',
  'rate-15min-label': 'rate15minLabel',
  'rate-1h-label': 'rate1hLabel',
  'rate-2h-label': 'rate2hLabel',
  'label-mobie': 'mobie',
  'sub-mobie': 'subMobie',
  'label-electromaps': 'electromaps',
  'sub-electromaps': 'subElectromaps',
  'label-tesla': 'tesla',
  'sub-tesla': 'subTesla',
  'label-plugshare': 'plugshare',
  'sub-plugshare': 'subPlugshare',
  'label-chargemap': 'chargemap',
  'sub-chargemap': 'subChargemap',
  'label-opencharge': 'opencharge',
  'sub-opencharge': 'subOpencharge',
  'label-dgeg': 'dgeg',
  'sub-dgeg': 'subDgeg',
  'label-maisgasolina': 'maisgasolina',
  'sub-maisgasolina': 'subMaisgasolina',
  'label-google-gas': 'googleGas',
  'sub-google-gas': 'subGoogleGas',
  'tub-tab-stops-label': 'tubTabStops',
  'tub-tab-planner-label': 'tubTabPlanner',
  'tub-tab-lines-label': 'tubTabLines',
  'tub-plan-from-label': 'tubPlanFromLabel',
  'tub-plan-to-label': 'tubPlanToLabel',
  'tub-plan-submit-label': 'tubPlanSubmitBtn',
  'tub-plan-quick-label': 'tubPlanQuickLabel',
  'tub-favorites-label': 'tubFavoritesLabel',
  'tub-nearby-label': 'tubNearbyBtn',
  'tub-stop-gps-label': 'tubStopGpsLabel',
  'tub-source-note': 'tubSourceNote',
  'tub-open-map-label': 'tubOpenMapBtn',
  'guide-modal-title': 'guideModalTitle',
  'close-guide-modal': 'guideModalClose',
  'ios-modal-title': 'iosModalTitle',
  'close-ios-modal': 'iosModalClose',
  'footer-copyright': 'footerCopyright',
  'footer-contacts': 'footerContacts',
  'footer-address': 'footerAddress',
  'footer-privacy': 'footerPrivacy',
  'modal-title': 'modalTitle',
  'close-privacy-modal': 'modalClose',
  'tolls-guide-intro': 'tollsGuideIntro',
  'tolls-manual-title': 'tollsManualTitle',
  'tolls-manual-desc': 'tollsManualDesc',
  'tolls-manual-lane-ok': 'tollsManualLaneOk',
  'tolls-manual-lane-warn': 'tollsManualLaneWarn',
  'tolls-electronic-title': 'tollsElectronicTitle',
  'tolls-scut-sign-caption': 'tollsScutSignCaption',
  'tolls-tips-title': 'tollsTipsTitle',
  'tolls-viaverde-sign-caption': 'tollsViaverdeSignCaption',
  'tolls-tips-receipt': 'tollsTipsReceipt',
  'tolls-tips-closing': 'tollsTipsClosing',
  'parking-modal-title': 'parkingModalTitle',
  'parking-modal-subtitle': 'parkingModalSubtitle',
  'parking-back-label': 'parkingBackToCity',
  'parking-holiday-text': 'parkingHolidayBanner',
  'parking-surface-title': 'parkingSurfaceTitle',
  'parking-surface-note': 'parkingSurfaceNote',
  'parking-underground-title': 'parkingUndergroundTitle',
  'parking-underground-note': 'parkingUndergroundNote',
  'parking-parks-group-label': 'parkingParksGroupTitle',
  'parking-parks-group-hint': 'parkingParksGroupHint',
  'parking-underground-label': 'parkingUndergroundLabel',
  'parking-underground-sub': 'parkingUndergroundSub',
  'parking-surface-label': 'parkingSurfaceLabel',
  'parking-surface-sub': 'parkingSurfaceSub',
  'parking-apps-group-label': 'parkingAppsGroupTitle',
  'parking-apps-group-hint': 'parkingAppsGroupHint',
  'parking-iparque-app-label': 'parkingIparqueAppLabel',
  'parking-iparque-app-sub': 'parkingIparqueAppSub',
  'parking-viaverde-app-label': 'parkingViaverdeAppLabel',
  'parking-viaverde-app-sub': 'parkingViaverdeAppSub',
  'parking-easypark-app-label': 'parkingEasyparkAppLabel',
  'parking-easypark-app-sub': 'parkingEasyparkAppSub',
  ...TOURISM_TEXT_BINDINGS
};

/**
 * Mapping between DOM element IDs and their innerHTML translation keys (trusted static dictionary).
 */
export const HTML_BINDINGS = {
  'train-heading': 'trainHeading',
  'bus-heading': 'busHeading',
  'tolls-heading': 'tollsHeading',
  'tolls-guide-heading': 'tollsGuideHeading',
  'tolls-electronic-intro': 'tollsElectronicIntroHtml',
  'tolls-easytoll-desc': 'tollsEasytollDescHtml',
  'tolls-tollcard-desc': 'tollsTollcardDescHtml',
  'tolls-viaverde-desc': 'tollsViaverdeDescHtml',
  'tolls-tips-viaverde': 'tollsTipsViaverdeHtml',
  'plane-heading': 'planeHeading',
  'rentacar-heading': 'rentacarHeading',
  'carpool-heading': 'carpoolHeading',
  'tub-live-heading': 'tubLiveHeading',
  'urban-heading': 'urbanHeading',
  'key-spots-heading': 'keySpotsHeading',
  'sanctuaries-heading': 'sanctuariesHeading',
  'soft-mobility-heading': 'softMobilityHeading',
  'taxis-heading': 'taxisHeading',
  'parking-heading': 'parkingHeading',
  'ev-heading': 'evHeading',
  'fuel-heading': 'fuelHeading',
  'guide-modal-body': 'guideBodyHtml',
  'ios-modal-body': 'iosModalBodyHtml',
  'privacy-modal-body': 'privacyBodyHtml',
  ...TOURISM_HTML_BINDINGS
};
