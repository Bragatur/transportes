/**
 * Feature: Multilingual Dictionary for Tourist Mobility Enhancements (PT, EN, ES, FR, DE, IT)
 *
 * Covers:
 * - Home "Perto de Mim" (Near Me) & Interactive Map shortcut
 * - Live CP Trains (Porto <-> Braga)
 * - Multi-Origin Arrival Comparator (OPO Airport, Porto, Lisboa, Vigo/Galiza)
 * - Station Last-Mile Arrival Guide (CP Station & CCTB Bus Terminal)
 * - Sanctuaries Ida / Volta live toggle & Bom Jesus Funicular practical info
 * - TUB Tickets & Braga Card guide, Planner departure time, new tourist chips, walk-to-stop, map
 * - Integrated Interactive Braga Map (Leaflet + OSM)
 * - Day Trips from Braga (Gerês, Guimarães, Ponte de Lima/Viana, Porto)
 * - Accessibility (PMR & Strollers)
 * - Offline cached schedules notice
 */

export const TOURISM_TRANSLATIONS = {
  pt: {
    quickNearbyLabel: 'Perto de mim',
    quickNearbySub: 'TUB, parque e centro por GPS',
    quickMapLabel: 'Mapa de Braga',
    quickMapSub: 'Paragens TUB, parques e centro',
    nearbyTitle: 'Perto da sua localização',
    nearbyLocating: 'A obter localização GPS...',
    nearbyNearestTub: 'Paragem TUB mais próxima',
    nearbyNearestParking: 'Parque mais próximo',
    nearbyTouristOffice: 'Posto de Turismo (Praça da República)',
    nearbyCathedral: 'Sé de Braga (Centro Histórico)',
    nearbyWalkUnit: 'a pé',

    cpTrainsTitle: 'Próximos comboios CP (Porto ↔ Braga)',
    cpDirPortoBraga: 'Porto → Braga',
    cpDirBragaPorto: 'Braga → Porto',
    cpTrainsLoading: 'A carregar horários CP...',
    cpTrainsEmpty: 'Sem partidas CP nas próximas horas.',
    cpTrainsError: 'Não foi possível carregar horários CP agora.',
    cpTrainsDirect: 'Direto',
    cpTrainsTransfer: 'transbordo',
    cpTrainsHint: 'Comboios Urbanos CP (~1h10 · ~3,55€) · Alfa Pendular / Intercidades até Lisboa.',

    originTabOpo: 'Aeroporto OPO',
    originTabPorto: 'Porto',
    originTabLisboa: 'Lisboa',
    originTabVigo: 'Vigo / Galiza',
    originOpoGetbusMeta: '~50 min · ~9€ · Último ~23h45',
    originOpoCpMeta: '~1h30 · ~5,80€ · Metro E + CP',
    originOpoCarMeta: '~45 min · A3 (~55 km) · Táxi ~70–85€',
    originPortoTrainTitle: 'Comboio Urbano CP (São Bento / Campanhã)',
    originPortoTrainMeta: '~1h10 · ~3,55€ · A cada 30–60 min · Último ~23h20',
    originPortoTrainDesc: 'Ligação direta ao centro de Braga (10 min a pé da Sé).',
    originPortoBusTitle: 'Rede Expressos / FlixBus',
    originPortoBusMeta: '~50 min · 4€–8€ · Direto à CCTB',
    originPortoBusDesc: 'Autocarros frequentes do Terminal Intermodal de Campanhã.',
    originLisboaTrainTitle: 'Alfa Pendular / Intercidades (CP)',
    originLisboaTrainMeta: '~3h30–3h50 · 28€–50€ · Direto ou via Porto',
    originLisboaTrainDesc: 'Comboios rápidos desde Lisboa Oriente / Santa Apolónia.',
    originLisboaBusTitle: 'Rede Expressos / FlixBus',
    originLisboaBusMeta: '~4h30 · 10€–25€ · Sete Rios / Oriente',
    originLisboaBusDesc: 'Viagem económica direta até à Central de Camionagem de Braga.',
    originVigoBusTitle: 'FlixBus / Autna / Rede Expressos',
    originVigoBusMeta: '~1h15–1h40 · 8€–18€ · Direto pela A3',
    originVigoBusDesc: 'Ligação direta entre Vigo (Urzaiz / Estação) e a CCTB Braga.',
    originVigoCarTitle: 'Automóvel (A3 / AP-9)',
    originVigoCarMeta: '~1h10 · ~105 km · Atenção às portagens PT',
    originVigoCarDesc: 'Acesso rápido pela fronteira de Valença/Tui; registe EasyToll na entrada.',

    lastMileHeading: '<i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i> Acabei de chegar às Estações',
    lastMileTip: 'Chegou de comboio ou autocarro com malas? Veja a distância real ao centro e os próximos TUB à porta.',
    lastMileCpTitle: 'Estação de Comboios (CP)',
    lastMileCpMeta: '10 min a pé plano até ao Arco da Porta Nova / Sé · Praça de táxis à porta · Cacifos próximos no centro.',
    lastMileCpBtn: 'Próximos TUB na Estação CP',
    lastMileCctbTitle: 'Central de Camionagem (CCTB)',
    lastMileCctbMeta: '6 min a pé até à Av. Central / Praça da República · GetBus, Rede Expressos, FlixBus e autocarros para o Gerês.',
    lastMileCctbBtn: 'Próximos TUB na Central (CCTB)',

    tipSanctuaries: 'A Linha 2 dos TUB liga o centro ao Elevador do Bom Jesus; para o Sameiro use a Linha 88 (dias úteis) ou a Linha 23 (fins de semana e feriados).',
    subSameiroTransit: 'TUB L88 (úteis) · L23 (fins de semana)',
    sanctuariesLiveTitle: 'Próximas partidas TUB do Centro',
    sanctuariesLiveFrom: 'Linhas ativas hoje (dias úteis e fim de semana)',
    sanctuariesDirOutbound: 'Ida (Centro → Santuários)',
    sanctuariesDirReturn: 'Volta (Santuários → Centro)',
    sanctuariesLiveTitleReturn: 'Próximas partidas TUB de regresso ao Centro',
    sanctuariesLiveFromReturn: 'Paragens: Bom Jesus · Sameiro (linhas ativas hoje)',
    sanctuariesReturnLine2Dest: 'Bom Jesus → Centro',
    sanctuariesReturnLine88Dest: 'Sameiro → Centro',
    sanctuariesFunicularTitle: 'Elevador do Bom Jesus & Linhas (Dias Úteis vs. Fim de Semana)',
    sanctuariesFunicularDesc: 'A Linha 2 termina na base do Elevador (~2€ ida / ~3€ ida e volta, a cada ~30 min). Para o Santuário do Sameiro: Linha 88 nos dias úteis (saída Rua do Raio) e Linha 23 aos sábados, domingos e feriados (saída Norton de Matos / Centro).',

    tubTicketsTitle: 'Como pagar nos TUB & Braga Card',
    tubTicketsBoard: 'Bilhete a bordo: ~1,65€ (dinheiro/moedas) · Válido para a viagem.',
    tubTicketsApp: 'App TUB / Cartão recarregável: tarifas mais baixas, transbordo e atenção a linhas diferentes aos fins de semana/feriados.',
    tubTicketsCard: 'Braga Card: inclui viagens TUB, Elevador do Bom Jesus e museus (disponível no Posto de Turismo).',
    tubPlanTimeLabel: 'Partida:',
    tubPlanTimeNow: 'Agora',
    tubPlanWalkToStop: 'Ir a pé até à paragem',
    tubPlanShowOnMap: 'Ver trajeto no mapa',
    tubSpotSe: 'Sé / Porta Nova',
    tubSpotForum: 'Forum Braga',
    tubSpotStadium: 'Estádio (Pedreira)',
    tubSpotTibaes: 'Mosteiro de Tibães',
    tubOfflineCachedNotice: 'Offline — último horário guardado',

    bragaMapHeading: '<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Mapa Interativo de Braga',
    bragaMapTip: 'Explore paragens TUB (clique para ver horários live), parques de estacionamento, pontos-chave e a zona pedonal do Centro Histórico.',
    mapLayerTub: 'Paragens TUB',
    mapLayerSpots: 'Pontos-Chave',
    mapLayerParking: 'Estacionamento',
    mapLayerPedestrian: 'Zona Pedonal',
    mapLocateBtn: 'Onde estou',
    mapLocating: 'A localizar...',
    mapOpenTubLive: 'Ver horários TUB live',
    mapWalkHere: 'Ir a pé',
    mapParkingUnderground: 'Parque subterrâneo 24h',
    mapParkingSurface: 'Parque à superfície',
    mapPedestrianZoneTooltip: 'Zona Pedonal — Centro Histórico (acesso automóvel condicionado)',
    mapOfflineFallback: 'Mapa interativo requer ligação à internet. Use o Guia Rápido offline ou os contactos locais.',

    dayTripsHeading: '<i class="fa-solid fa-compass" aria-hidden="true"></i> Excursões de 1 Dia (Sair de Braga)',
    dayTripsTip: 'Braga é a base ideal para explorar o Minho. Todas as ligações partem da Central de Camionagem (CCTB) ou da Estação CP.',
    dayTripGeresTitle: 'Parque Nacional da Peneda-Gerês',
    dayTripGeresSub: 'Cávado Mobilidade (CCTB) · ~1h15 · Linhas para Vila do Gerês / Campo do Gerês',
    dayTripGuimaraesTitle: 'Guimarães (Património UNESCO)',
    dayTripGuimaraesSub: 'AVE Mobilidade (CCTB) · ~35 min direto · Frequência regular',
    dayTripVianaTitle: 'Ponte de Lima & Viana do Castelo',
    dayTripVianaSub: 'Rede Expressos / FlixBus (CCTB) · ~45–60 min',
    dayTripPortoTitle: 'Porto (Centro Histórico)',
    dayTripPortoSub: 'Comboio Urbano CP · ~1h10 direto a São Bento · ~3,55€',

    accessibilityHeading: '<i class="fa-solid fa-wheelchair" aria-hidden="true"></i> Acessibilidade (PMR & Carrinhos)',
    accessibilityTip: 'Informações práticas para visitantes com mobilidade reduzida ou carrinhos de bebé em Braga.',
    accCenterTitle: 'Centro Histórico Pedonal',
    accCenterDesc: 'Largamente plano em torno da Av. Central, Praça da República e Sé, mas com calçada portuguesa tradicional em algumas ruas.',
    accTubTitle: 'Autocarros TUB Acessíveis',
    accTubDesc: 'A maioria da frota TUB dispõe de piso rebaixado, rampa elétrica e espaço reservado para cadeiras de rodas e carrinhos.',
    accBomJesusTitle: 'Bom Jesus sem Escadórios',
    accBomJesusDesc: 'Evite os 577 degraus usando a Linha 2 até à base + Elevador do Bom Jesus, ou a Linha 88 (dias úteis) / Linha 23 (fins de semana) / carro / TVDE até ao adro superior.',
    accParkingTitle: 'Estacionamento PMR',
    accParkingDesc: 'Parques subterrâneos (Av. Central, Campo da Vinha, Município) têm elevadores diretos para a rua e lugares reservados PMR.'
  },
  en: {
    quickNearbyLabel: 'Near me',
    quickNearbySub: 'Closest TUB, parking & center',
    quickMapLabel: 'Braga Map',
    quickMapSub: 'TUB stops, parking & center',
    nearbyTitle: 'Near your location',
    nearbyLocating: 'Getting GPS location...',
    nearbyNearestTub: 'Nearest TUB stop',
    nearbyNearestParking: 'Nearest car park',
    nearbyTouristOffice: 'Tourist Office (Praça da República)',
    nearbyCathedral: 'Braga Cathedral (Historic Center)',
    nearbyWalkUnit: 'walk',

    cpTrainsTitle: 'Next CP trains (Porto ↔ Braga)',
    cpDirPortoBraga: 'Porto → Braga',
    cpDirBragaPorto: 'Braga → Porto',
    cpTrainsLoading: 'Loading CP train times...',
    cpTrainsEmpty: 'No CP departures in the next hours.',
    cpTrainsError: 'Could not load CP train schedules right now.',
    cpTrainsDirect: 'Direct',
    cpTrainsTransfer: 'transfer',
    cpTrainsHint: 'CP Urban Trains (~1h10 · ~€3.55) · Alfa Pendular / Intercidades to Lisbon.',

    originTabOpo: 'OPO Airport',
    originTabPorto: 'Porto',
    originTabLisboa: 'Lisbon',
    originTabVigo: 'Vigo / Galicia',
    originOpoGetbusMeta: '~50 min · ~€9 · Last ~23:45',
    originOpoCpMeta: '~1h30 · ~€5.80 · Metro E + CP',
    originOpoCarMeta: '~45 min · A3 (~55 km) · Taxi ~€70–85',
    originPortoTrainTitle: 'CP Urban Train (São Bento / Campanhã)',
    originPortoTrainMeta: '~1h10 · ~€3.55 · Every 30–60 min · Last ~23:20',
    originPortoTrainDesc: 'Direct rail link to Braga city center (10 min walk to Cathedral).',
    originPortoBusTitle: 'Rede Expressos / FlixBus',
    originPortoBusMeta: '~50 min · €4–€8 · Direct to CCTB',
    originPortoBusDesc: 'Frequent coaches from Porto Campanhã Intermodal Terminal.',
    originLisboaTrainTitle: 'Alfa Pendular / Intercidades (CP)',
    originLisboaTrainMeta: '~3h30–3h50 · €28–€50 · Direct or via Porto',
    originLisboaTrainDesc: 'Fast intercity trains from Lisbon Oriente / Santa Apolónia.',
    originLisboaBusTitle: 'Rede Expressos / FlixBus',
    originLisboaBusMeta: '~4h30 · €10–€25 · Sete Rios / Oriente',
    originLisboaBusDesc: 'Budget direct coach service to Braga Bus Terminal (CCTB).',
    originVigoBusTitle: 'FlixBus / Autna / Rede Expressos',
    originVigoBusMeta: '~1h15–1h40 · €8–€18 · Direct via A3',
    originVigoBusDesc: 'Direct cross-border coaches between Vigo and Braga CCTB.',
    originVigoCarTitle: 'Car (A3 / AP-9)',
    originVigoCarMeta: '~1h10 · ~105 km · Check Portuguese tolls',
    originVigoCarDesc: 'Fast drive via Valença/Tui border; activate EasyToll at the border.',

    lastMileHeading: '<i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i> Just Arrived at the Stations',
    lastMileTip: 'Arrived by train or bus with luggage? Check walking times to the center and live TUB buses right outside.',
    lastMileCpTitle: 'Braga Train Station (CP)',
    lastMileCpMeta: '10 min flat walk to Arco da Porta Nova / Cathedral · Taxi rank outside · Luggage storage nearby in center.',
    lastMileCpBtn: 'Next TUB buses at CP Station',
    lastMileCctbTitle: 'Braga Bus Terminal (CCTB)',
    lastMileCctbMeta: '6 min walk to Av. Central / Praça da República · GetBus, Rede Expressos, FlixBus & Gerês buses.',
    lastMileCctbBtn: 'Next TUB buses at Bus Terminal',

    tipSanctuaries: 'TUB Line 2 connects the center to the Bom Jesus Funicular; for Sameiro take Line 88 (weekdays) or Line 23 (weekends & holidays).',
    subSameiroTransit: 'TUB L88 (weekdays) · L23 (weekends)',
    sanctuariesLiveTitle: 'Next TUB departures from City Center',
    sanctuariesLiveFrom: 'Active lines today (weekdays & weekends)',
    sanctuariesDirOutbound: 'Outbound (Center → Sanctuaries)',
    sanctuariesDirReturn: 'Return (Sanctuaries → Center)',
    sanctuariesLiveTitleReturn: 'Next TUB buses back to City Center',
    sanctuariesLiveFromReturn: 'Stops: Bom Jesus · Sameiro (active lines today)',
    sanctuariesReturnLine2Dest: 'Bom Jesus → Center',
    sanctuariesReturnLine88Dest: 'Sameiro → Center',
    sanctuariesFunicularTitle: 'Bom Jesus Funicular & Lines (Weekdays vs. Weekends)',
    sanctuariesFunicularDesc: 'Line 2 stops at the Funicular base (~€2 single / ~€3 return, every ~30 min). For Sameiro Sanctuary: Line 88 on weekdays (from Rua do Raio) and Line 23 on Saturdays, Sundays & holidays (from Norton de Matos / Center).',

    tubTicketsTitle: 'How to pay on TUB & Braga Card',
    tubTicketsBoard: 'On-board ticket: ~€1.65 (cash/coins) · Valid for one ride.',
    tubTicketsApp: 'TUB App / Rechargeable card: lower fares & transfers. Note: some TUB line numbers change on weekends/holidays.',
    tubTicketsCard: 'Braga Card: includes TUB buses, Bom Jesus Funicular & museums (sold at the Tourist Office).',
    tubPlanTimeLabel: 'Depart:',
    tubPlanTimeNow: 'Now',
    tubPlanWalkToStop: 'Walk to stop',
    tubPlanShowOnMap: 'View route on map',
    tubSpotSe: 'Cathedral / Porta Nova',
    tubSpotForum: 'Forum Braga',
    tubSpotStadium: 'Stadium (Pedreira)',
    tubSpotTibaes: 'Tibães Monastery',
    tubOfflineCachedNotice: 'Offline — last saved timetable',

    bragaMapHeading: '<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Interactive Braga Map',
    bragaMapTip: 'Explore TUB stops (tap for live schedules), car parks, key sights, and the Historic Center pedestrian zone.',
    mapLayerTub: 'TUB Stops',
    mapLayerSpots: 'Key Sights',
    mapLayerParking: 'Parking',
    mapLayerPedestrian: 'Pedestrian Zone',
    mapLocateBtn: 'Where am I',
    mapLocating: 'Locating...',
    mapOpenTubLive: 'Live TUB departures',
    mapWalkHere: 'Walk here',
    mapParkingUnderground: '24h underground car park',
    mapParkingSurface: 'Surface car park',
    mapPedestrianZoneTooltip: 'Pedestrian Zone — Historic Center (restricted car access)',
    mapOfflineFallback: 'Interactive map requires an internet connection. Use the offline Quick Guide or local contacts.',

    dayTripsHeading: '<i class="fa-solid fa-compass" aria-hidden="true"></i> Day Trips from Braga',
    dayTripsTip: 'Braga is the ideal base to explore Northern Portugal. Connections depart from CCTB Bus Terminal or CP Train Station.',
    dayTripGeresTitle: 'Peneda-Gerês National Park',
    dayTripGeresSub: 'Cávado Mobilidade (CCTB) · ~1h15 · Direct buses to Vila do Gerês',
    dayTripGuimaraesTitle: 'Guimarães (UNESCO Heritage)',
    dayTripGuimaraesSub: 'AVE Mobilidade (CCTB) · ~35 min direct · Frequent service',
    dayTripVianaTitle: 'Ponte de Lima & Viana do Castelo',
    dayTripVianaSub: 'Rede Expressos / FlixBus (CCTB) · ~45–60 min',
    dayTripPortoTitle: 'Porto (Historic Center)',
    dayTripPortoSub: 'CP Urban Train · ~1h10 direct to São Bento · ~€3.55',

    accessibilityHeading: '<i class="fa-solid fa-wheelchair" aria-hidden="true"></i> Accessibility (PRMs & Strollers)',
    accessibilityTip: 'Practical tips for visitors with reduced mobility or baby strollers in Braga.',
    accCenterTitle: 'Pedestrian Historic Center',
    accCenterDesc: 'Mostly flat around Av. Central, Praça da República, and the Cathedral, with traditional Portuguese cobblestones on some streets.',
    accTubTitle: 'Accessible TUB Buses',
    accTubDesc: 'Most TUB buses feature low floors, electric boarding ramps, and dedicated spaces for wheelchairs and strollers.',
    accBomJesusTitle: 'Step-Free Bom Jesus Access',
    accBomJesusDesc: 'Skip the 577 steps by taking Line 2 + Bom Jesus Funicular, or Line 88 (weekdays) / Line 23 (weekends) / car / ride-hailing directly to the upper sanctuary square.',
    accParkingTitle: 'Accessible Parking',
    accParkingDesc: 'Underground car parks (Av. Central, Campo da Vinha, Município) offer direct street elevators and reserved PRM spaces.'
  },
  es: {
    quickNearbyLabel: 'Cerca de mí',
    quickNearbySub: 'TUB, parking y centro por GPS',
    quickMapLabel: 'Mapa de Braga',
    quickMapSub: 'Paradas TUB, parkings y centro',
    nearbyTitle: 'Cerca de tu ubicación',
    nearbyLocating: 'Obteniendo ubicación GPS...',
    nearbyNearestTub: 'Parada TUB más cercana',
    nearbyNearestParking: 'Parking más cercano',
    nearbyTouristOffice: 'Oficina de Turismo (Praça da República)',
    nearbyCathedral: 'Catedral de Braga (Centro Histórico)',
    nearbyWalkUnit: 'a pie',

    cpTrainsTitle: 'Próximos trenes CP (Oporto ↔ Braga)',
    cpDirPortoBraga: 'Oporto → Braga',
    cpDirBragaPorto: 'Braga → Oporto',
    cpTrainsLoading: 'Cargando horarios CP...',
    cpTrainsEmpty: 'Sin salidas CP en las próximas horas.',
    cpTrainsError: 'No se pudieron cargar los horarios CP ahora.',
    cpTrainsDirect: 'Directo',
    cpTrainsTransfer: 'transbordo',
    cpTrainsHint: 'Trenes Urbanos CP (~1h10 · ~3,55€) · Alfa Pendular / Intercidades a Lisboa.',

    originTabOpo: 'Aeropuerto OPO',
    originTabPorto: 'Oporto',
    originTabLisboa: 'Lisboa',
    originTabVigo: 'Vigo / Galicia',
    originOpoGetbusMeta: '~50 min · ~9€ · Último ~23h45',
    originOpoCpMeta: '~1h30 · ~5,80€ · Metro E + CP',
    originOpoCarMeta: '~45 min · A3 (~55 km) · Taxi ~70–85€',
    originPortoTrainTitle: 'Tren Urbano CP (São Bento / Campanhã)',
    originPortoTrainMeta: '~1h10 · ~3,55€ · Cada 30–60 min · Último ~23h20',
    originPortoTrainDesc: 'Conexión directa al centro de Braga (10 min a pie de la Catedral).',
    originPortoBusTitle: 'Rede Expressos / FlixBus',
    originPortoBusMeta: '~50 min · 4€–8€ · Directo a la CCTB',
    originPortoBusDesc: 'Autobuses frecuentes desde la Terminal Intermodal de Campanhã.',
    originLisboaTrainTitle: 'Alfa Pendular / Intercidades (CP)',
    originLisboaTrainMeta: '~3h30–3h50 · 28€–50€ · Directo o vía Oporto',
    originLisboaTrainDesc: 'Trenes rápidos desde Lisboa Oriente / Santa Apolónia.',
    originLisboaBusTitle: 'Rede Expressos / FlixBus',
    originLisboaBusMeta: '~4h30 · 10€–25€ · Sete Rios / Oriente',
    originLisboaBusDesc: 'Autobús económico directo hasta la Estación de Autobuses (CCTB).',
    originVigoBusTitle: 'FlixBus / Autna / Rede Expressos',
    originVigoBusMeta: '~1h15–1h40 · 8€–18€ · Directo por la A3',
    originVigoBusDesc: 'Conexión directa entre Vigo y la estación de autobuses CCTB Braga.',
    originVigoCarTitle: 'Coche (A3 / AP-9)',
    originVigoCarMeta: '~1h10 · ~105 km · Atención a peajes PT',
    originVigoCarDesc: 'Acceso rápido por la frontera Valença/Tui; registre EasyToll al entrar.',

    lastMileHeading: '<i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i> Acabo de llegar a las Estaciones',
    lastMileTip: '¿Llegaste en tren o autobús con maletas? Consulta la distancia real al centro y los próximos TUB en la puerta.',
    lastMileCpTitle: 'Estación de Trenes (CP)',
    lastMileCpMeta: '10 min a pie llano hasta Arco da Porta Nova / Catedral · Parada de taxis en la puerta · Consignas cercanas.',
    lastMileCpBtn: 'Próximos TUB en Estación CP',
    lastMileCctbTitle: 'Estación de Autobuses (CCTB)',
    lastMileCctbMeta: '6 min a pie hasta Av. Central / Praça da República · GetBus, Rede Expressos, FlixBus y buses al Gerês.',
    lastMileCctbBtn: 'Próximos TUB en Estación CCTB',

    tipSanctuaries: 'La Línea 2 de TUB conecta el centro con el Funicular de Bom Jesus; para Sameiro use la Línea 88 (días laborables) o la Línea 23 (fines de semana y festivos).',
    subSameiroTransit: 'TUB L88 (laborables) · L23 (fin de semana)',
    sanctuariesLiveTitle: 'Próximas salidas TUB desde el Centro',
    sanctuariesLiveFrom: 'Líneas activas hoy (laborables y fin de semana)',
    sanctuariesDirOutbound: 'Ida (Centro → Santuarios)',
    sanctuariesDirReturn: 'Vuelta (Santuarios → Centro)',
    sanctuariesLiveTitleReturn: 'Próximas salidas TUB de regreso al Centro',
    sanctuariesLiveFromReturn: 'Paradas: Bom Jesus · Sameiro (líneas activas hoy)',
    sanctuariesReturnLine2Dest: 'Bom Jesus → Centro',
    sanctuariesReturnLine88Dest: 'Sameiro → Centro',
    sanctuariesFunicularTitle: 'Funicular del Bom Jesus y Líneas (Laborables vs. Fin de Semana)',
    sanctuariesFunicularDesc: 'La Línea 2 termina en la base del Funicular (~2€ ida / ~3€ ida y vuelta, cada ~30 min). Al Santuario de Sameiro: Línea 88 en días laborables (Rua do Raio) y Línea 23 sábados, domingos y festivos (Norton de Matos / Centro).',

    tubTicketsTitle: 'Cómo pagar en TUB y Braga Card',
    tubTicketsBoard: 'Billete a bordo: ~1,65€ (efectivo/monedas) · Válido para un trayecto.',
    tubTicketsApp: 'App TUB / Tarjeta recargable: tarifas más económicas, transbordo y atención a líneas distintas en fines de semana/festivos.',
    tubTicketsCard: 'Braga Card: incluye autobuses TUB, Funicular Bom Jesus y museos (en la Oficina de Turismo).',
    tubPlanTimeLabel: 'Salida:',
    tubPlanTimeNow: 'Ahora',
    tubPlanWalkToStop: 'Ir a pie a la parada',
    tubPlanShowOnMap: 'Ver ruta en el mapa',
    tubSpotSe: 'Catedral / Porta Nova',
    tubSpotForum: 'Forum Braga',
    tubSpotStadium: 'Estadio (Pedreira)',
    tubSpotTibaes: 'Monasterio de Tibães',
    tubOfflineCachedNotice: 'Sin conexión — último horario guardado',

    bragaMapHeading: '<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Mapa Interactivo de Braga',
    bragaMapTip: 'Explora paradas TUB (pulsa para ver horarios en vivo), parkings, puntos clave y la zona peatonal del Centro Histórico.',
    mapLayerTub: 'Paradas TUB',
    mapLayerSpots: 'Puntos Clave',
    mapLayerParking: 'Parking',
    mapLayerPedestrian: 'Zona Peatonal',
    mapLocateBtn: 'Dónde estoy',
    mapLocating: 'Localizando...',
    mapOpenTubLive: 'Ver horarios TUB',
    mapWalkHere: 'Ir a pie',
    mapParkingUnderground: 'Parking subterráneo 24h',
    mapParkingSurface: 'Parking en superficie',
    mapPedestrianZoneTooltip: 'Zona Peatonal — Centro Histórico (acceso restringido a coches)',
    mapOfflineFallback: 'El mapa interactivo requiere conexión a internet. Usa la Guía Rápida sin conexión.',

    dayTripsHeading: '<i class="fa-solid fa-compass" aria-hidden="true"></i> Excursiones de 1 Día desde Braga',
    dayTripsTip: 'Braga es la base perfecta para explorar el Norte de Portugal. Salidas desde la CCTB o la Estación CP.',
    dayTripGeresTitle: 'Parque Nacional de Peneda-Gerês',
    dayTripGeresSub: 'Cávado Mobilidade (CCTB) · ~1h15 · Autobuses a Vila do Gerês',
    dayTripGuimaraesTitle: 'Guimarães (Patrimonio UNESCO)',
    dayTripGuimaraesSub: 'AVE Mobilidade (CCTB) · ~35 min directo · Frecuencia regular',
    dayTripVianaTitle: 'Ponte de Lima y Viana do Castelo',
    dayTripVianaSub: 'Rede Expressos / FlixBus (CCTB) · ~45–60 min',
    dayTripPortoTitle: 'Oporto (Centro Histórico)',
    dayTripPortoSub: 'Tren Urbano CP · ~1h10 directo a São Bento · ~3,55€',

    accessibilityHeading: '<i class="fa-solid fa-wheelchair" aria-hidden="true"></i> Accesibilidad (PMR y Carritos)',
    accessibilityTip: 'Información práctica para visitantes con movilidad reducida o carritos de bebé en Braga.',
    accCenterTitle: 'Centro Histórico Peatonal',
    accCenterDesc: 'Mayormente llano alrededor de Av. Central, Praça da República y Catedral, con adoquín portugués tradicional en algunas calles.',
    accTubTitle: 'Autobuses TUB Accesibles',
    accTubDesc: 'La mayoría de la flota TUB cuenta con piso bajo, rampa eléctrica y espacio reservado para sillas de ruedas y carritos.',
    accBomJesusTitle: 'Bom Jesus sin Escaleras',
    accBomJesusDesc: 'Evita los 577 escalones tomando la Línea 2 + Funicular del Bom Jesus, o la Línea 88 (laborables) / Línea 23 (fines de semana) / coche / VTC hasta el santuario superior.',
    accParkingTitle: 'Aparcamiento PMR',
    accParkingDesc: 'Los parkings subterráneos (Av. Central, Campo da Vinha, Município) tienen ascensores directos a la calle y plazas PMR.'
  },
  fr: {
    quickNearbyLabel: 'Autour de moi',
    quickNearbySub: 'TUB, parking et centre par GPS',
    quickMapLabel: 'Carte de Braga',
    quickMapSub: 'Arrêts TUB, parkings et centre',
    nearbyTitle: 'Autour de votre position',
    nearbyLocating: 'Localisation GPS en cours...',
    nearbyNearestTub: 'Arrêt TUB le plus proche',
    nearbyNearestParking: 'Parking le plus proche',
    nearbyTouristOffice: 'Office de Tourisme (Praça da República)',
    nearbyCathedral: 'Cathédrale de Braga (Centre Historique)',
    nearbyWalkUnit: 'à pied',

    cpTrainsTitle: 'Prochains trains CP (Porto ↔ Braga)',
    cpDirPortoBraga: 'Porto → Braga',
    cpDirBragaPorto: 'Braga → Porto',
    cpTrainsLoading: 'Chargement des trains CP...',
    cpTrainsEmpty: 'Aucun départ CP dans les prochaines heures.',
    cpTrainsError: 'Impossible de charger les horaires CP pour le moment.',
    cpTrainsDirect: 'Direct',
    cpTrainsTransfer: 'correspondance',
    cpTrainsHint: 'Trains Urbains CP (~1h10 · ~3,55€) · Alfa Pendular / Intercidades vers Lisbonne.',

    originTabOpo: 'Aéroport OPO',
    originTabPorto: 'Porto',
    originTabLisboa: 'Lisbonne',
    originTabVigo: 'Vigo / Galice',
    originOpoGetbusMeta: '~50 min · ~9€ · Dernier ~23h45',
    originOpoCpMeta: '~1h30 · ~5,80€ · Métro E + CP',
    originOpoCarMeta: '~45 min · A3 (~55 km) · Taxi ~70–85€',
    originPortoTrainTitle: 'Train Urbain CP (São Bento / Campanhã)',
    originPortoTrainMeta: '~1h10 · ~3,55€ · Toutes les 30–60 min · Dernier ~23h20',
    originPortoTrainDesc: 'Liaison directe vers le centre de Braga (10 min à pied de la Cathédrale).',
    originPortoBusTitle: 'Rede Expressos / FlixBus',
    originPortoBusMeta: '~50 min · 4€–8€ · Direct vers la CCTB',
    originPortoBusDesc: 'Cars fréquents depuis le Terminal Intermodal de Campanhã.',
    originLisboaTrainTitle: 'Alfa Pendular / Intercidades (CP)',
    originLisboaTrainMeta: '~3h30–3h50 · 28€–50€ · Direct ou via Porto',
    originLisboaTrainDesc: 'Trains rapides depuis Lisbonne Oriente / Santa Apolónia.',
    originLisboaBusTitle: 'Rede Expressos / FlixBus',
    originLisboaBusMeta: '~4h30 · 10€–25€ · Sete Rios / Oriente',
    originLisboaBusDesc: 'Liaison directe économique jusqu’à la gare routière de Braga (CCTB).',
    originVigoBusTitle: 'FlixBus / Autna / Rede Expressos',
    originVigoBusMeta: '~1h15–1h40 · 8€–18€ · Direct par l’A3',
    originVigoBusDesc: 'Cars directs entre Vigo et la gare routière CCTB de Braga.',
    originVigoCarTitle: 'Voiture (A3 / AP-9)',
    originVigoCarMeta: '~1h10 · ~105 km · Péages portugais',
    originVigoCarDesc: 'Accès rapide par Valença/Tui ; activez EasyToll à la frontière.',

    lastMileHeading: '<i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i> Je viens d’arriver en Gare',
    lastMileTip: 'Arrivé en train ou en bus avec vos bagages ? Distances à pied et prochains bus TUB à la sortie.',
    lastMileCpTitle: 'Gare Ferroviaire (CP)',
    lastMileCpMeta: '10 min à pied plat jusqu’à Arco da Porta Nova / Cathédrale · Taxis devant la gare · Consignes au centre.',
    lastMileCpBtn: 'Prochains bus TUB à la Gare CP',
    lastMileCctbTitle: 'Gare Routière (CCTB)',
    lastMileCctbMeta: '6 min à pied jusqu’à Av. Central · GetBus, Rede Expressos, FlixBus et bus vers le Gerês.',
    lastMileCctbBtn: 'Prochains bus TUB à la CCTB',

    tipSanctuaries: 'La Ligne 2 des TUB relie le centre au Funiculaire du Bom Jesus ; pour le Sameiro, prenez la Ligne 88 (en semaine) ou la Ligne 23 (week-ends et jours fériés).',
    subSameiroTransit: 'TUB L88 (semaine) · L23 (week-end)',
    sanctuariesLiveTitle: 'Prochains départs TUB du Centre',
    sanctuariesLiveFrom: 'Lignes actives aujourd’hui (semaine et week-end)',
    sanctuariesDirOutbound: 'Aller (Centre → Sanctuaires)',
    sanctuariesDirReturn: 'Retour (Sanctuaires → Centre)',
    sanctuariesLiveTitleReturn: 'Prochains bus TUB vers le Centre',
    sanctuariesLiveFromReturn: 'Arrêts : Bom Jesus · Sameiro (lignes actives aujourd’hui)',
    sanctuariesReturnLine2Dest: 'Bom Jesus → Centre',
    sanctuariesReturnLine88Dest: 'Sameiro → Centre',
    sanctuariesFunicularTitle: 'Funiculaire du Bom Jesus & Lignes (Semaine vs. Week-end)',
    sanctuariesFunicularDesc: 'La Ligne 2 s’arrête au pied du Funiculaire (~2€ aller / ~3€ A/R, toutes les ~30 min). Vers le Sameiro : Ligne 88 en semaine (Rua do Raio) et Ligne 23 samedis, dimanches et jours fériés (Norton de Matos / Centre).',

    tubTicketsTitle: 'Comment payer les bus TUB & Braga Card',
    tubTicketsBoard: 'Billet à bord : ~1,65€ (espèces/pièces) · Valable pour un trajet.',
    tubTicketsApp: 'App TUB / Carte rechargeable : tarifs réduits, correspondances (attention : certaines lignes changent le week-end/jours fériés).',
    tubTicketsCard: 'Braga Card : inclut bus TUB, Funiculaire Bom Jesus et musées (à l’Office de Tourisme).',
    tubPlanTimeLabel: 'Départ :',
    tubPlanTimeNow: 'Maintenant',
    tubPlanWalkToStop: 'Marcher vers l’arrêt',
    tubPlanShowOnMap: 'Voir le trajet sur la carte',
    tubSpotSe: 'Cathédrale / Porta Nova',
    tubSpotForum: 'Forum Braga',
    tubSpotStadium: 'Stade (Pedreira)',
    tubSpotTibaes: 'Monastère de Tibães',
    tubOfflineCachedNotice: 'Hors ligne — dernier horaire enregistré',

    bragaMapHeading: '<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Carte Interactive de Braga',
    bragaMapTip: 'Explorez les arrêts TUB (cliquez pour les horaires), parkings, sites clés et la zone piétonne du Centre Historique.',
    mapLayerTub: 'Arrêts TUB',
    mapLayerSpots: 'Sites Clés',
    mapLayerParking: 'Parkings',
    mapLayerPedestrian: 'Zone Piétonne',
    mapLocateBtn: 'Où suis-je',
    mapLocating: 'Localisation...',
    mapOpenTubLive: 'Horaires TUB en direct',
    mapWalkHere: 'Y aller à pied',
    mapParkingUnderground: 'Parking souterrain 24h/24',
    mapParkingSurface: 'Parking de surface',
    mapPedestrianZoneTooltip: 'Zone Piétonne — Centre Historique (accès voitures restreint)',
    mapOfflineFallback: 'La carte interactive nécessite une connexion internet. Utilisez le Guide Rapide hors ligne.',

    dayTripsHeading: '<i class="fa-solid fa-compass" aria-hidden="true"></i> Excursions d’une Journée depuis Braga',
    dayTripsTip: 'Braga est le point de départ idéal pour explorer le Minho. Départs de la gare routière CCTB ou de la gare CP.',
    dayTripGeresTitle: 'Parc National de Peneda-Gerês',
    dayTripGeresSub: 'Cávado Mobilidade (CCTB) · ~1h15 · Bus directs vers Vila do Gerês',
    dayTripGuimaraesTitle: 'Guimarães (Patrimoine UNESCO)',
    dayTripGuimaraesSub: 'AVE Mobilidade (CCTB) · ~35 min direct · Départs fréquents',
    dayTripVianaTitle: 'Ponte de Lima & Viana do Castelo',
    dayTripVianaSub: 'Rede Expressos / FlixBus (CCTB) · ~45–60 min',
    dayTripPortoTitle: 'Porto (Centre Historique)',
    dayTripPortoSub: 'Train Urbain CP · ~1h10 direct jusqu’à São Bento · ~3,55€',

    accessibilityHeading: '<i class="fa-solid fa-wheelchair" aria-hidden="true"></i> Accessibilité (PMR & Poussettes)',
    accessibilityTip: 'Conseils pratiques pour les visiteurs à mobilité réduite ou avec poussette à Braga.',
    accCenterTitle: 'Centre Historique Piéton',
    accCenterDesc: 'Majoritairement plat autour de l’Av. Central, Praça da República et la Cathédrale, avec pavés portugais dans certaines rues.',
    accTubTitle: 'Bus TUB Accessibles',
    accTubDesc: 'La plupart des bus TUB disposent d’un plancher bas, d’une rampe électrique et d’un espace dédié fauteuils et poussettes.',
    accBomJesusTitle: 'Bom Jesus sans Escaliers',
    accBomJesusDesc: 'Évitez les 577 marches avec la Ligne 2 + Funiculaire, ou la Ligne 88 (semaine) / Ligne 23 (week-end) / voiture / VTC jusqu’au sanctuaire supérieur.',
    accParkingTitle: 'Stationnement PMR',
    accParkingDesc: 'Les parkings souterrains (Av. Central, Campo da Vinha, Município) ont des ascenseurs directs et des places PMR.'
  },
  de: {
    quickNearbyLabel: 'In meiner Nähe',
    quickNearbySub: 'TUB, Parkhaus & Zentrum per GPS',
    quickMapLabel: 'Braga-Karte',
    quickMapSub: 'TUB-Haltestellen, Parken & Zentrum',
    nearbyTitle: 'In Ihrer Nähe',
    nearbyLocating: 'GPS-Position wird ermittelt...',
    nearbyNearestTub: 'Nächste TUB-Haltestelle',
    nearbyNearestParking: 'Nächstes Parkhaus',
    nearbyTouristOffice: 'Touristeninformation (Praça da República)',
    nearbyCathedral: 'Kathedrale von Braga (Altstadt)',
    nearbyWalkUnit: 'zu Fuß',

    cpTrainsTitle: 'Nächste CP-Züge (Porto ↔ Braga)',
    cpDirPortoBraga: 'Porto → Braga',
    cpDirBragaPorto: 'Braga → Porto',
    cpTrainsLoading: 'CP-Fahrpläne werden geladen...',
    cpTrainsEmpty: 'Keine CP-Abfahrten in den nächsten Stunden.',
    cpTrainsError: 'CP-Fahrpläne konnten gerade nicht geladen werden.',
    cpTrainsDirect: 'Direkt',
    cpTrainsTransfer: 'Umstieg',
    cpTrainsHint: 'CP-Regionalzüge (~1h10 · ~3,55€) · Alfa Pendular / Intercidades nach Lissabon.',

    originTabOpo: 'Flughafen OPO',
    originTabPorto: 'Porto',
    originTabLisboa: 'Lissabon',
    originTabVigo: 'Vigo / Galicien',
    originOpoGetbusMeta: '~50 Min. · ~9€ · Letzter ~23:45',
    originOpoCpMeta: '~1h30 · ~5,80€ · Metro E + CP',
    originOpoCarMeta: '~45 Min. · A3 (~55 km) · Taxi ~70–85€',
    originPortoTrainTitle: 'CP-Vorortzug (São Bento / Campanhã)',
    originPortoTrainMeta: '~1h10 · ~3,55€ · Alle 30–60 Min. · Letzter ~23:20',
    originPortoTrainDesc: 'Direktverbindung ins Zentrum von Braga (10 Min. zu Fuß zur Kathedrale).',
    originPortoBusTitle: 'Rede Expressos / FlixBus',
    originPortoBusMeta: '~50 Min. · 4€–8€ · Direkt zum Busbahnhof CCTB',
    originPortoBusDesc: 'Häufige Fernbusse ab Terminal Intermodal de Campanhã.',
    originLisboaTrainTitle: 'Alfa Pendular / Intercidades (CP)',
    originLisboaTrainMeta: '~3h30–3h50 · 28€–50€ · Direkt oder über Porto',
    originLisboaTrainDesc: 'Schnellzüge ab Lissabon Oriente / Santa Apolónia.',
    originLisboaBusTitle: 'Rede Expressos / FlixBus',
    originLisboaBusMeta: '~4h30 · 10€–25€ · Sete Rios / Oriente',
    originLisboaBusDesc: 'Günstige Direktbusse zum Busbahnhof Braga (CCTB).',
    originVigoBusTitle: 'FlixBus / Autna / Rede Expressos',
    originVigoBusMeta: '~1h15–1h40 · 8€–18€ · Direkt über die A3',
    originVigoBusDesc: 'Direkte Fernbusse zwischen Vigo und Braga CCTB.',
    originVigoCarTitle: 'Auto (A3 / AP-9)',
    originVigoCarMeta: '~1h10 · ~105 km · Maut in Portugal beachten',
    originVigoCarDesc: 'Schnelle Fahrt über Valença/Tui; EasyToll an der Grenze aktivieren.',

    lastMileHeading: '<i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i> Gerade am Bahnhof angekommen',
    lastMileTip: 'Mit Gepäck per Zug oder Bus angekommen? Gehzeiten ins Zentrum und nächste TUB-Busse direkt vor der Tür.',
    lastMileCpTitle: 'Bahnhof Braga (CP)',
    lastMileCpMeta: '10 Min. ebener Fußweg zum Arco da Porta Nova / Kathedrale · Taxistand vor Ort · Gepäckaufbewahrung im Zentrum.',
    lastMileCpBtn: 'Nächste TUB-Busse am Bahnhof CP',
    lastMileCctbTitle: 'Busbahnhof Braga (CCTB)',
    lastMileCctbMeta: '6 Min. zu Fuß zur Av. Central · GetBus, Rede Expressos, FlixBus & Busse zum Gerês.',
    lastMileCctbBtn: 'Nächste TUB-Busse am CCTB',

    tipSanctuaries: 'Die TUB-Linie 2 verbindet das Zentrum mit der Standseilbahn Bom Jesus; zum Sameiro fährt werktags die Linie 88 und am Wochenende/an Feiertagen die Linie 23.',
    subSameiroTransit: 'TUB L88 (werktags) · L23 (Wochenende)',
    sanctuariesLiveTitle: 'Nächste TUB-Abfahrten ab Zentrum',
    sanctuariesLiveFrom: 'Heute aktive Linien (werktags & Wochenende)',
    sanctuariesDirOutbound: 'Hin (Zentrum → Heiligtümer)',
    sanctuariesDirReturn: 'Zurück (Heiligtümer → Zentrum)',
    sanctuariesLiveTitleReturn: 'Nächste TUB-Busse zurück ins Zentrum',
    sanctuariesLiveFromReturn: 'Haltestellen: Bom Jesus · Sameiro (heute aktive Linien)',
    sanctuariesReturnLine2Dest: 'Bom Jesus → Zentrum',
    sanctuariesReturnLine88Dest: 'Sameiro → Zentrum',
    sanctuariesFunicularTitle: 'Bom-Jesus-Seilbahn & Linien (Werktags vs. Wochenende)',
    sanctuariesFunicularDesc: 'Linie 2 hält an der Talstation (~2€ einfach / ~3€ Hin & Zurück, alle ~30 Min.). Zum Sameiro: Linie 88 werktags (Rua do Raio) und Linie 23 an Samstagen, Sonn- & Feiertagen (Norton de Matos / Zentrum).',

    tubTicketsTitle: 'Tickets bei TUB & Braga Card',
    tubTicketsBoard: 'Ticket beim Fahrer: ~1,65€ (Bargeld/Münzen) · Gilt für eine Fahrt.',
    tubTicketsApp: 'TUB-App / Guthabenkarte: günstigere Tarife & Umstieg (Hinweis: am Wochenende/an Feiertagen gelten teils andere Linien).',
    tubTicketsCard: 'Braga Card: inklusive TUB-Busse, Bom-Jesus-Seilbahn & Museen (in der Touristeninfo).',
    tubPlanTimeLabel: 'Abfahrt:',
    tubPlanTimeNow: 'Jetzt',
    tubPlanWalkToStop: 'Zur Haltestelle gehen',
    tubPlanShowOnMap: 'Route auf Karte zeigen',
    tubSpotSe: 'Kathedrale / Porta Nova',
    tubSpotForum: 'Forum Braga',
    tubSpotStadium: 'Stadion (Pedreira)',
    tubSpotTibaes: 'Kloster Tibães',
    tubOfflineCachedNotice: 'Offline — zuletzt gespeicherter Fahrplan',

    bragaMapHeading: '<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Interaktive Braga-Karte',
    bragaMapTip: 'Entdecken Sie TUB-Haltestellen (klicken für Live-Zeiten), Parkhäuser, Sehenswürdigkeiten und die Fußgängerzone.',
    mapLayerTub: 'TUB-Haltestellen',
    mapLayerSpots: 'Sehenswürdigkeiten',
    mapLayerParking: 'Parken',
    mapLayerPedestrian: 'Fußgängerzone',
    mapLocateBtn: 'Wo bin ich',
    mapLocating: 'Suche Position...',
    mapOpenTubLive: 'TUB-Abfahrten live',
    mapWalkHere: 'Zu Fuß dorthin',
    mapParkingUnderground: 'Tiefgarage 24h',
    mapParkingSurface: 'Oberflächenparkplatz',
    mapPedestrianZoneTooltip: 'Fußgängerzone — Altstadt (eingeschränkte Zufahrt)',
    mapOfflineFallback: 'Die interaktive Karte benötigt eine Internetverbindung. Nutzen Sie den Offline-Kurzführer.',

    dayTripsHeading: '<i class="fa-solid fa-compass" aria-hidden="true"></i> Tagesausflüge ab Braga',
    dayTripsTip: 'Braga ist der perfekte Ausgangspunkt für Nordportugal. Abfahrten ab Busbahnhof CCTB oder Bahnhof CP.',
    dayTripGeresTitle: 'Nationalpark Peneda-Gerês',
    dayTripGeresSub: 'Cávado Mobilidade (CCTB) · ~1h15 · Direktbusse nach Vila do Gerês',
    dayTripGuimaraesTitle: 'Guimarães (UNESCO-Welterbe)',
    dayTripGuimaraesSub: 'AVE Mobilidade (CCTB) · ~35 Min. direkt · Regelmäßige Abfahrten',
    dayTripVianaTitle: 'Ponte de Lima & Viana do Castelo',
    dayTripVianaSub: 'Rede Expressos / FlixBus (CCTB) · ~45–60 Min.',
    dayTripPortoTitle: 'Porto (Altstadt)',
    dayTripPortoSub: 'CP-Regionalzug · ~1h10 direkt bis São Bento · ~3,55€',

    accessibilityHeading: '<i class="fa-solid fa-wheelchair" aria-hidden="true"></i> Barrierefreiheit & Kinderwagen',
    accessibilityTip: 'Praktische Hinweise für Besucher mit eingeschränkter Mobilität oder Kinderwagen in Braga.',
    accCenterTitle: 'Fußgänger-Altstadt',
    accCenterDesc: 'Rund um Av. Central, Praça da República und Kathedrale weitgehend eben, stellenweise traditionelles Kopfsteinpflaster.',
    accTubTitle: 'Barrierefreie TUB-Busse',
    accTubDesc: 'Die meisten TUB-Busse haben Niederflureinstieg, elektrische Rampe und Stellplätze für Rollstühle und Kinderwagen.',
    accBomJesusTitle: 'Bom Jesus ohne Treppen',
    accBomJesusDesc: 'Umgehen Sie die 577 Stufen mit Linie 2 + Standseilbahn oder Linie 88 (werktags) / Linie 23 (Wochenende) / Auto / Fahrdienst direkt bis oben.',
    accParkingTitle: 'Behindertenparkplätze',
    accParkingDesc: 'Die Tiefgaragen (Av. Central, Campo da Vinha, Município) bieten Aufzüge zur Straße und ausgewiesene Stellplätze.'
  },
  it: {
    quickNearbyLabel: 'Vicino a me',
    quickNearbySub: 'TUB, parcheggio e centro GPS',
    quickMapLabel: 'Mappa di Braga',
    quickMapSub: 'Fermate TUB, parcheggi e centro',
    nearbyTitle: 'Vicino alla tua posizione',
    nearbyLocating: 'Rilevamento GPS in corso...',
    nearbyNearestTub: 'Fermata TUB più vicina',
    nearbyNearestParking: 'Parcheggio più vicino',
    nearbyTouristOffice: 'Ufficio Turistico (Praça da República)',
    nearbyCathedral: 'Cattedrale di Braga (Centro Storico)',
    nearbyWalkUnit: 'a piedi',

    cpTrainsTitle: 'Prossimi treni CP (Porto ↔ Braga)',
    cpDirPortoBraga: 'Porto → Braga',
    cpDirBragaPorto: 'Braga → Porto',
    cpTrainsLoading: 'Caricamento orari CP...',
    cpTrainsEmpty: 'Nessuna partenza CP nelle prossime ore.',
    cpTrainsError: 'Impossibile caricare gli orari CP al momento.',
    cpTrainsDirect: 'Diretto',
    cpTrainsTransfer: 'cambio',
    cpTrainsHint: 'Treni Urbani CP (~1h10 · ~3,55€) · Alfa Pendular / Intercidades per Lisbona.',

    originTabOpo: 'Aeroporto OPO',
    originTabPorto: 'Porto',
    originTabLisboa: 'Lisbona',
    originTabVigo: 'Vigo / Galizia',
    originOpoGetbusMeta: '~50 min · ~9€ · Ultimo ~23:45',
    originOpoCpMeta: '~1h30 · ~5,80€ · Metro E + CP',
    originOpoCarMeta: '~45 min · A3 (~55 km) · Taxi ~70–85€',
    originPortoTrainTitle: 'Treno Urbano CP (São Bento / Campanhã)',
    originPortoTrainMeta: '~1h10 · ~3,55€ · Ogni 30–60 min · Ultimo ~23:20',
    originPortoTrainDesc: 'Collegamento diretto per il centro di Braga (10 min a piedi dalla Cattedrale).',
    originPortoBusTitle: 'Rede Expressos / FlixBus',
    originPortoBusMeta: '~50 min · 4€–8€ · Diretto alla CCTB',
    originPortoBusDesc: 'Autobus frequenti dal Terminal Intermodale di Campanhã.',
    originLisboaTrainTitle: 'Alfa Pendular / Intercidades (CP)',
    originLisboaTrainMeta: '~3h30–3h50 · 28€–50€ · Diretto o via Porto',
    originLisboaTrainDesc: 'Treni veloci da Lisbona Oriente / Santa Apolónia.',
    originLisboaBusTitle: 'Rede Expressos / FlixBus',
    originLisboaBusMeta: '~4h30 · 10€–25€ · Sete Rios / Oriente',
    originLisboaBusDesc: 'Autobus economico diretto fino all’Autostazione di Braga (CCTB).',
    originVigoBusTitle: 'FlixBus / Autna / Rede Expressos',
    originVigoBusMeta: '~1h15–1h40 · 8€–18€ · Diretto via A3',
    originVigoBusDesc: 'Autobus diretti tra Vigo e l’autostazione CCTB di Braga.',
    originVigoCarTitle: 'Auto (A3 / AP-9)',
    originVigoCarMeta: '~1h10 · ~105 km · Attenzione ai pedaggi PT',
    originVigoCarDesc: 'Percorso rapido via Valença/Tui; attiva EasyToll al confine.',

    lastMileHeading: '<i class="fa-solid fa-suitcase-rolling" aria-hidden="true"></i> Appena arrivato in Stazione',
    lastMileTip: 'Sei arrivato in treno o autobus con i bagagli? Tempi a piedi per il centro e prossimi bus TUB all’uscita.',
    lastMileCpTitle: 'Stazione Ferroviaria (CP)',
    lastMileCpMeta: '10 min a piedi in piano fino all’Arco da Porta Nova / Cattedrale · Taxi all’uscita · Deposito bagagli in centro.',
    lastMileCpBtn: 'Prossimi bus TUB in Stazione CP',
    lastMileCctbTitle: 'Autostazione (CCTB)',
    lastMileCctbMeta: '6 min a piedi fino ad Av. Central · GetBus, Rede Expressos, FlixBus e bus per il Gerês.',
    lastMileCctbBtn: 'Prossimi bus TUB alla CCTB',

    tipSanctuaries: 'La Linea 2 TUB collega il centro alla Funicolare di Bom Jesus; per il Sameiro usa la Linea 88 (feriali) o la Linea 23 (weekend e festivi).',
    subSameiroTransit: 'TUB L88 (feriali) · L23 (weekend)',
    sanctuariesLiveTitle: 'Prossime partenze TUB dal Centro',
    sanctuariesLiveFrom: 'Linee attive oggi (feriali e weekend)',
    sanctuariesDirOutbound: 'Andata (Centro → Santuari)',
    sanctuariesDirReturn: 'Ritorno (Santuari → Centro)',
    sanctuariesLiveTitleReturn: 'Prossimi bus TUB di rientro al Centro',
    sanctuariesLiveFromReturn: 'Fermate: Bom Jesus · Sameiro (linee attive oggi)',
    sanctuariesReturnLine2Dest: 'Bom Jesus → Centro',
    sanctuariesReturnLine88Dest: 'Sameiro → Centro',
    sanctuariesFunicularTitle: 'Funicolare del Bom Jesus & Linee (Feriali vs. Weekend)',
    sanctuariesFunicularDesc: 'La Linea 2 ferma alla base della Funicolare (~2€ solo andata / ~3€ A/R, ogni ~30 min). Per il Sameiro: Linea 88 nei feriali (Rua do Raio) e Linea 23 sabato, domenica e festivi (Norton de Matos / Centro).',

    tubTicketsTitle: 'Come pagare sui bus TUB & Braga Card',
    tubTicketsBoard: 'Biglietto a bordo: ~1,65€ (contanti/monete) · Valido per una corsa.',
    tubTicketsApp: 'App TUB / Carta ricaricabile: tariffe ridotte e coincidenze (nota: alcune linee cambiano nei weekend e festivi).',
    tubTicketsCard: 'Braga Card: include bus TUB, Funicolare Bom Jesus e musei (all’Ufficio Turistico).',
    tubPlanTimeLabel: 'Partenza:',
    tubPlanTimeNow: 'Ora',
    tubPlanWalkToStop: 'Vai a piedi alla fermata',
    tubPlanShowOnMap: 'Vedi percorso sulla mappa',
    tubSpotSe: 'Cattedrale / Porta Nova',
    tubSpotForum: 'Forum Braga',
    tubSpotStadium: 'Stadio (Pedreira)',
    tubSpotTibaes: 'Monastero di Tibães',
    tubOfflineCachedNotice: 'Offline — ultimo orario salvato',

    bragaMapHeading: '<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Mappa Interattiva di Braga',
    bragaMapTip: 'Esplora fermate TUB (clicca per gli orari live), parcheggi, luoghi chiave e zona pedonale del Centro Storico.',
    mapLayerTub: 'Fermate TUB',
    mapLayerSpots: 'Luoghi Chiave',
    mapLayerParking: 'Parcheggi',
    mapLayerPedestrian: 'Zona Pedonale',
    mapLocateBtn: 'Dove sono',
    mapLocating: 'Localizzazione...',
    mapOpenTubLive: 'Orari TUB in diretta',
    mapWalkHere: 'Vai a piedi',
    mapParkingUnderground: 'Parcheggio sotterraneo 24h',
    mapParkingSurface: 'Parcheggio in superficie',
    mapPedestrianZoneTooltip: 'Zona Pedonale — Centro Storico (accesso auto limitato)',
    mapOfflineFallback: 'La mappa interattiva richiede connessione internet. Usa la Guida Rapida offline.',

    dayTripsHeading: '<i class="fa-solid fa-compass" aria-hidden="true"></i> Gite di 1 Giorno da Braga',
    dayTripsTip: 'Braga è la base ideale per scoprire il Nord del Portogallo. Partenze dall’autostazione CCTB o dalla stazione CP.',
    dayTripGeresTitle: 'Parco Nazionale di Peneda-Gerês',
    dayTripGeresSub: 'Cávado Mobilidade (CCTB) · ~1h15 · Bus diretti per Vila do Gerês',
    dayTripGuimaraesTitle: 'Guimarães (Patrimonio UNESCO)',
    dayTripGuimaraesSub: 'AVE Mobilidade (CCTB) · ~35 min diretto · Corse frequenti',
    dayTripVianaTitle: 'Ponte de Lima & Viana do Castelo',
    dayTripVianaSub: 'Rede Expressos / FlixBus (CCTB) · ~45–60 min',
    dayTripPortoTitle: 'Porto (Centro Storico)',
    dayTripPortoSub: 'Treno Urbano CP · ~1h10 diretto a São Bento · ~3,55€',

    accessibilityHeading: '<i class="fa-solid fa-wheelchair" aria-hidden="true"></i> Accessibilità (PMR & Passeggini)',
    accessibilityTip: 'Consigli pratici per visitatori con mobilità ridotta o passeggini a Braga.',
    accCenterTitle: 'Centro Storico Pedonale',
    accCenterDesc: 'Prevalentemente pianeggiante intorno ad Av. Central, Praça da República e Cattedrale, con pavimentazione in pietra in alcune vie.',
    accTubTitle: 'Autobus TUB Accessibili',
    accTubDesc: 'La maggior parte dei bus TUB ha pianale ribassato, rampa elettrica e posti riservati a sedie a rotelle e passeggini.',
    accBomJesusTitle: 'Bom Jesus senza Scale',
    accBomJesusDesc: 'Evita i 577 gradini con la Linea 2 + Funicolare, oppure Linea 88 (feriali) / Linea 23 (weekend) / auto / NCC direttamente al piazzale superiore.',
    accParkingTitle: 'Parcheggi PMR',
    accParkingDesc: 'I parcheggi sotterranei (Av. Central, Campo da Vinha, Município) dispongono di ascensori diretti e posti riservati.'
  }
};

export const TOURISM_TEXT_BINDINGS = {
  'quick-nearby-label': 'quickNearbyLabel',
  'quick-nearby-sub': 'quickNearbySub',
  'quick-map-label': 'quickMapLabel',
  'quick-map-sub': 'quickMapSub',
  'nearby-me-title': 'nearbyTitle',
  'cp-trains-title': 'cpTrainsTitle',
  'cp-dir-porto-braga': 'cpDirPortoBraga',
  'cp-dir-braga-porto': 'cpDirBragaPorto',
  'cp-trains-hint': 'cpTrainsHint',
  'origin-tab-opo': 'originTabOpo',
  'origin-tab-porto': 'originTabPorto',
  'origin-tab-lisboa': 'originTabLisboa',
  'origin-tab-vigo': 'originTabVigo',
  'origin-opo-getbus-meta': 'originOpoGetbusMeta',
  'origin-opo-cp-meta': 'originOpoCpMeta',
  'origin-opo-car-meta': 'originOpoCarMeta',
  'origin-porto-train-title': 'originPortoTrainTitle',
  'origin-porto-train-meta': 'originPortoTrainMeta',
  'origin-porto-train-desc': 'originPortoTrainDesc',
  'origin-porto-bus-title': 'originPortoBusTitle',
  'origin-porto-bus-meta': 'originPortoBusMeta',
  'origin-porto-bus-desc': 'originPortoBusDesc',
  'origin-lisboa-train-title': 'originLisboaTrainTitle',
  'origin-lisboa-train-meta': 'originLisboaTrainMeta',
  'origin-lisboa-train-desc': 'originLisboaTrainDesc',
  'origin-lisboa-bus-title': 'originLisboaBusTitle',
  'origin-lisboa-bus-meta': 'originLisboaBusMeta',
  'origin-lisboa-bus-desc': 'originLisboaBusDesc',
  'origin-vigo-bus-title': 'originVigoBusTitle',
  'origin-vigo-bus-meta': 'originVigoBusMeta',
  'origin-vigo-bus-desc': 'originVigoBusDesc',
  'origin-vigo-car-title': 'originVigoCarTitle',
  'origin-vigo-car-meta': 'originVigoCarMeta',
  'origin-vigo-car-desc': 'originVigoCarDesc',
  'tip-lastmile': 'lastMileTip',
  'lastmile-cp-title': 'lastMileCpTitle',
  'lastmile-cp-meta': 'lastMileCpMeta',
  'lastmile-cp-tub-label': 'lastMileCpBtn',
  'lastmile-cctb-title': 'lastMileCctbTitle',
  'lastmile-cctb-meta': 'lastMileCctbMeta',
  'lastmile-cctb-tub-label': 'lastMileCctbBtn',
  'sanctuaries-dir-outbound': 'sanctuariesDirOutbound',
  'sanctuaries-dir-return': 'sanctuariesDirReturn',
  'sanctuaries-funicular-title': 'sanctuariesFunicularTitle',
  'sanctuaries-funicular-desc': 'sanctuariesFunicularDesc',
  'tub-tickets-title': 'tubTicketsTitle',
  'tub-tickets-board': 'tubTicketsBoard',
  'tub-tickets-app': 'tubTicketsApp',
  'tub-tickets-card': 'tubTicketsCard',
  'tub-plan-time-label': 'tubPlanTimeLabel',
  'tub-plan-time-now': 'tubPlanTimeNow',
  'tip-braga-map': 'bragaMapTip',
  'map-layer-tub-label': 'mapLayerTub',
  'map-layer-spots-label': 'mapLayerSpots',
  'map-layer-parking-label': 'mapLayerParking',
  'map-layer-paid-parking-label': 'mapLayerPaidParking',
  'map-layer-pedestrian-label': 'mapLayerPedestrian',
  'braga-map-locate-label': 'mapLocateBtn',
  'braga-map-fallback-text': 'mapOfflineFallback',
  'tip-daytrips': 'dayTripsTip',
  'label-daytrip-geres': 'dayTripGeresTitle',
  'sub-daytrip-geres': 'dayTripGeresSub',
  'label-daytrip-guimaraes': 'dayTripGuimaraesTitle',
  'sub-daytrip-guimaraes': 'dayTripGuimaraesSub',
  'label-daytrip-viana': 'dayTripVianaTitle',
  'sub-daytrip-viana': 'dayTripVianaSub',
  'label-daytrip-porto': 'dayTripPortoTitle',
  'sub-daytrip-porto': 'dayTripPortoSub',
  'tip-accessibility': 'accessibilityTip',
  'acc-center-title': 'accCenterTitle',
  'acc-center-desc': 'accCenterDesc',
  'acc-tub-title': 'accTubTitle',
  'acc-tub-desc': 'accTubDesc',
  'acc-bomjesus-title': 'accBomJesusTitle',
  'acc-bomjesus-desc': 'accBomJesusDesc',
  'acc-parking-title': 'accParkingTitle',
  'acc-parking-desc': 'accParkingDesc',
  'open-fullscreen-map-label': 'openFullscreenMapLabel',
  'home-free-parking-label': 'homeFreeParkingLabel',
  'nav-label-home': 'navHome',
  'nav-label-around': 'navAround',
  'nav-label-map': 'navMap',
  'nav-label-arrive': 'navArrive',
  'nav-label-parking': 'navParking',
  'map-style-toggle-label': 'mapStyleToggle',
  'map-style-dark-label': 'mapStyleDark',
  'map-style-voyager-label': 'mapStyleVoyager',
  'map-style-light-label': 'mapStyleLight',
  'map-style-satellite-label': 'mapStyleSatellite',
  'map-style-osm-label': 'mapStyleOsm'
};

export const TOURISM_HTML_BINDINGS = {
  'lastmile-heading': 'lastMileHeading',
  'braga-map-heading': 'bragaMapHeading',
  'daytrips-heading': 'dayTripsHeading',
  'accessibility-heading': 'accessibilityHeading'
};

const APP_SHELL_EXTRAS = {
  pt: {
    navHome: 'Início',
    navAround: 'Cidade',
    navMap: 'Mapa',
    navArrive: 'Chegar',
    navParking: 'Parques',
    mapStyleToggle: 'Vistas',
    mapStyleDark: 'Escuro (Dark)',
    mapStyleVoyager: 'Ruas (Voyager)',
    mapStyleLight: 'Claro (Positron)',
    mapStyleSatellite: 'Satélite',
    mapStyleOsm: 'OpenStreetMap',
    mapLayerPaidParking: 'Zona Paga',
    mapPaidZoneCategory: 'Zona Paga à Superfície · EUB (aprox.)',
    mapPaidZoneTooltip: 'Zona Paga EUB (aprox.) · 0,25€/15m · 1,00€/1h · 2,00€/2h',
    mapPaidZoneTariff: 'Tarifa: 0,25€ (15 min) · 1,00€ (1h) · 2,00€ (2h) · Seg–Sex 08–20h · Sáb 10–20h',
    mapPaidZoneFreeToday: 'Gratuito hoje (domingo ou feriado)',
    mapPaidZonePaidToday: 'Pago no horário tarifado · Apps: iParque, Via Verde, EasyPark',
    mapPaidZoneNote: 'Área aproximada com base nas ruas oficiais da EUB.',
    mapPaidZoneLinkLabel: 'Site EUB',
    mapPaidZoneCentralName: 'Zona Paga — Av. Central / Carmo / Chãos',
    mapPaidZoneCentralStreets: 'Av. Central, Rua do Carmo, Rua dos Chãos, Rua da Boavista, Largo S. João do Souto, Largo Santa Cruz',
    mapPaidZoneHortasName: 'Zona Paga — Campo das Hortas / Caires',
    mapPaidZoneHortasStreets: 'Campo das Hortas, Av. S. Miguel-o-Anjo, Rua Cruz de Pedra, Rua do Caires, Rua dos Bombeiros Voluntários, Rua D. Afonso Henriques',
    mapPaidZoneRaioName: 'Zona Paga — Raio / 25 de Abril / Sá de Miranda',
    mapPaidZoneRaioStreets: 'Rua do Raio, Rua 25 de Abril, Rua Sá de Miranda, Rua Fernando Namora, Praça Mouzinho de Albuquerque, Rua Cardoso Avelino',
    mapPaidZoneJoaoName: 'Zona Paga — João XXI / Carandá / São Gonçalo',
    mapPaidZoneJoaoStreets: 'Praceta João XXI, Rua Bernardo Sequeira, Rua Dr. Francisco Duarte, Ruas de Diu/Damão/Goa, Rua São Gonçalo',
    mapPaidZoneComercioName: 'Zona Paga — Praça do Comércio / Mercado',
    mapPaidZoneComercioStreets: 'Praça do Comércio, Travessa do Carmo, Rua Andrade Corvo, Praceta Padre Diamantino Martins',
    mapEubOfficeName: 'Loja EUB (Apoio ao Estacionamento)',
    mapEubOfficeSub: 'Praça Conde de Agrolongo n.º 174 · Seg–Sex 10:00–12:30 / 14:00–17:30 · Tel: 966 087 593',
    openFullscreenMapLabel: 'Abrir Mapa em Ecrã Inteiro',
    homeFreeParkingLabel: 'Hoje o estacionamento à superfície é gratuito!',
    homeLiveNowTag: 'Agora em Braga',
    homeLiveFavTag: 'Favorita',
    homeLiveTapToView: 'Toque para ver horários ao vivo',
    sanctuariesLastBusLabel: 'Último hoje',
    shareCopiedToast: 'Horário copiado para partilhar!',
    shareFailedToast: 'Não foi possível partilhar automaticamente.',
    tubTicketsApp: 'App TUB / Cartão recarregável: tarifas mais baixas e transbordo. Aos fins de semana e feriados vigora o Passe x2 (ponto de venda Rechicho aberto ao sábado) e algumas linhas mudam de número.',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aeroporto do Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Opção mais rápida (Direto ~50 min):</strong> Autocarro <strong>GetBus</strong> direto do Aeroporto até à Central de Camionagem de Braga (CCTB).</li>
        <li><strong>Opção de comboio (~1h30):</strong> Apanhe o Metro do Porto (Linha E — Violeta) até <em>Campanhã</em> e siga no comboio <strong>CP Urbano</strong> direto para Braga.</li>
      </ul>
      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Como usar os Autocarros Urbanos (TUB)</h3>
      <ul>
        <li><strong>Bilhetes:</strong> Bilhete simples a bordo (~1,65€) ou cartão pré-pago/App TUB. Aos fins de semana e feriados existe o <strong>Passe x2</strong> (posto Rechicho aberto ao sábado).</li>
        <li><strong>Santuários:</strong> A <strong>Linha 2</strong> liga o centro ao Elevador do Bom Jesus. Para o Sameiro: <strong>Linha 88</strong> (dias úteis, Rua do Raio) e <strong>Linha 23</strong> (sábados, domingos e feriados).</li>
      </ul>
      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centro Histórico Pedonal</h3>
      <ul>
        <li><strong>Estação de Comboios (CP) → Centro:</strong> ~10 minutos a pé.</li>
        <li><strong>Central de Camionagem (CCTB) → Centro:</strong> ~6 minutos a pé.</li>
        <li><strong>Posto de Turismo (Av. da Liberdade) → Sé de Braga:</strong> ~5 minutos a pé.</li>
      </ul>
      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Conduzir e Portagens</h3>
      <p>As autoestradas A3 e A11 utilizam portagens manuais e eletrónicas. Se viajar com matrícula estrangeira, associe o cartão bancário à matrícula (PT Tolls / Via Verde Visitors) antes ou logo após entrar em Portugal.</p>
      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contactos Úteis (Disponíveis Offline)</h3>
      <ul>
        <li><strong>Posto de Turismo de Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>Emergência Europeia:</strong> <a href="tel:112">112</a></li>
      </ul>
    `
  },
  en: {
    navHome: 'Home',
    navAround: 'City',
    navMap: 'Map',
    navArrive: 'Arrive',
    navParking: 'Parking',
    mapStyleToggle: 'Views',
    mapStyleDark: 'Dark Matter',
    mapStyleVoyager: 'Streets (Voyager)',
    mapStyleLight: 'Light (Positron)',
    mapStyleSatellite: 'Satellite',
    mapStyleOsm: 'OpenStreetMap',
    mapLayerPaidParking: 'Paid Zone',
    mapPaidZoneCategory: 'Paid Surface Parking · EUB (approx.)',
    mapPaidZoneTooltip: 'EUB Paid Zone (approx.) · €0.25/15m · €1.00/1h · €2.00/2h',
    mapPaidZoneTariff: 'Rate: €0.25 (15 min) · €1.00 (1h) · €2.00 (2h) · Mon–Fri 08–20h · Sat 10–20h',
    mapPaidZoneFreeToday: 'Free today (Sunday or public holiday)',
    mapPaidZonePaidToday: 'Paid during metered hours · Apps: iParque, Via Verde, EasyPark',
    mapPaidZoneNote: 'Approximate area based on official EUB street listings.',
    mapPaidZoneLinkLabel: 'EUB Website',
    mapPaidZoneCentralName: 'Paid Zone — Av. Central / Carmo / Chãos',
    mapPaidZoneCentralStreets: 'Av. Central, Rua do Carmo, Rua dos Chãos, Rua da Boavista, Largo S. João do Souto, Largo Santa Cruz',
    mapPaidZoneHortasName: 'Paid Zone — Campo das Hortas / Caires',
    mapPaidZoneHortasStreets: 'Campo das Hortas, Av. S. Miguel-o-Anjo, Rua Cruz de Pedra, Rua do Caires, Rua dos Bombeiros Voluntários, Rua D. Afonso Henriques',
    mapPaidZoneRaioName: 'Paid Zone — Raio / 25 de Abril / Sá de Miranda',
    mapPaidZoneRaioStreets: 'Rua do Raio, Rua 25 de Abril, Rua Sá de Miranda, Rua Fernando Namora, Praça Mouzinho de Albuquerque, Rua Cardoso Avelino',
    mapPaidZoneJoaoName: 'Paid Zone — João XXI / Carandá / São Gonçalo',
    mapPaidZoneJoaoStreets: 'Praceta João XXI, Rua Bernardo Sequeira, Rua Dr. Francisco Duarte, Diu/Damão/Goa Streets, Rua São Gonçalo',
    mapPaidZoneComercioName: 'Paid Zone — Praça do Comércio / Market',
    mapPaidZoneComercioStreets: 'Praça do Comércio, Travessa do Carmo, Rua Andrade Corvo, Praceta Padre Diamantino Martins',
    mapEubOfficeName: 'EUB Office (Parking Support)',
    mapEubOfficeSub: 'Praça Conde de Agrolongo 174 · Mon–Fri 10:00–12:30 / 14:00–17:30 · Tel: 966 087 593',
    openFullscreenMapLabel: 'Open Full-Screen Map',
    homeFreeParkingLabel: 'Surface parking is FREE today!',
    homeLiveNowTag: 'Live in Braga',
    homeLiveFavTag: 'Favorite',
    homeLiveTapToView: 'Tap to view live departures',
    sanctuariesLastBusLabel: 'Last today',
    shareCopiedToast: 'Copied to share!',
    shareFailedToast: 'Could not share automatically.',
    tubTicketsApp: 'TUB App / Rechargeable card: lower fares & transfers. On weekends/holidays the Passe x2 applies (Rechicho ticket desk open Saturday) and some line numbers change.',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Porto Airport (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Fastest option (Direct ~50 min):</strong> <strong>GetBus</strong> direct shuttle from the airport to Braga Bus Terminal (CCTB).</li>
        <li><strong>By train (~1h30):</strong> Take Metro do Porto (Line E — Purple) to <em>Campanhã</em>, then the direct <strong>CP Urban</strong> train to Braga.</li>
      </ul>
      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Using TUB Urban Buses</h3>
      <ul>
        <li><strong>Tickets:</strong> Single ticket on board (~€1.65) or rechargeable card / TUB App. On weekends/holidays check <strong>Passe x2</strong> (Rechicho desk open Saturday).</li>
        <li><strong>Sanctuaries:</strong> <strong>Line 2</strong> reaches Bom Jesus Funicular. For Sameiro: <strong>Line 88</strong> (weekdays, Rua do Raio) and <strong>Line 23</strong> (Saturdays, Sundays & holidays).</li>
      </ul>
      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Walkable Historic Center</h3>
      <ul>
        <li><strong>Train Station (CP) → Center:</strong> ~10 min walk.</li>
        <li><strong>Bus Terminal (CCTB) → Center:</strong> ~6 min walk.</li>
        <li><strong>Tourist Office → Braga Cathedral:</strong> ~5 min walk.</li>
      </ul>
      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Driving &amp; Tolls</h3>
      <p>The A3 and A11 motorways use both manual and electronic tolls. Foreign-plated cars should register via PT Tolls / EasyToll or Via Verde Visitors.</p>
      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Useful Contacts (Offline)</h3>
      <ul>
        <li><strong>Braga Tourist Office:</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>European Emergency:</strong> <a href="tel:112">112</a></li>
      </ul>
    `
  },
  es: {
    navHome: 'Inicio',
    navAround: 'Ciudad',
    navMap: 'Mapa',
    navArrive: 'Llegar',
    navParking: 'Parking',
    mapStyleToggle: 'Vistas',
    mapStyleDark: 'Oscuro (Dark)',
    mapStyleVoyager: 'Calles (Voyager)',
    mapStyleLight: 'Claro (Positron)',
    mapStyleSatellite: 'Satélite',
    mapStyleOsm: 'OpenStreetMap',
    mapLayerPaidParking: 'Zona de Pago',
    mapPaidZoneCategory: 'Zona de Pago en Superficie · EUB (aprox.)',
    mapPaidZoneTooltip: 'Zona de Pago EUB (aprox.) · 0,25€/15m · 1,00€/1h · 2,00€/2h',
    mapPaidZoneTariff: 'Tarifa: 0,25€ (15 min) · 1,00€ (1h) · 2,00€ (2h) · Lun–Vie 08–20h · Sáb 10–20h',
    mapPaidZoneFreeToday: 'Gratis hoy (domingo o festivo)',
    mapPaidZonePaidToday: 'De pago en horario regulado · Apps: iParque, Via Verde, EasyPark',
    mapPaidZoneNote: 'Área aproximada basada en las calles oficiales de EUB.',
    mapPaidZoneLinkLabel: 'Web EUB',
    mapPaidZoneCentralName: 'Zona de Pago — Av. Central / Carmo / Chãos',
    mapPaidZoneCentralStreets: 'Av. Central, Rua do Carmo, Rua dos Chãos, Rua da Boavista, Largo S. João do Souto, Largo Santa Cruz',
    mapPaidZoneHortasName: 'Zona de Pago — Campo das Hortas / Caires',
    mapPaidZoneHortasStreets: 'Campo das Hortas, Av. S. Miguel-o-Anjo, Rua Cruz de Pedra, Rua do Caires, Rua dos Bombeiros Voluntários, Rua D. Afonso Henriques',
    mapPaidZoneRaioName: 'Zona de Pago — Raio / 25 de Abril / Sá de Miranda',
    mapPaidZoneRaioStreets: 'Rua do Raio, Rua 25 de Abril, Rua Sá de Miranda, Rua Fernando Namora, Praça Mouzinho de Albuquerque, Rua Cardoso Avelino',
    mapPaidZoneJoaoName: 'Zona de Pago — João XXI / Carandá / São Gonçalo',
    mapPaidZoneJoaoStreets: 'Praceta João XXI, Rua Bernardo Sequeira, Rua Dr. Francisco Duarte, Calles de Diu/Damão/Goa, Rua São Gonçalo',
    mapPaidZoneComercioName: 'Zona de Pago — Praça do Comércio / Mercado',
    mapPaidZoneComercioStreets: 'Praça do Comércio, Travessa do Carmo, Rua Andrade Corvo, Praceta Padre Diamantino Martins',
    mapEubOfficeName: 'Oficina EUB (Atención al Estacionamiento)',
    mapEubOfficeSub: 'Praça Conde de Agrolongo 174 · Lun–Vie 10:00–12:30 / 14:00–17:30 · Tel: 966 087 593',
    openFullscreenMapLabel: 'Abrir Mapa a Pantalla Completa',
    homeFreeParkingLabel: '¡Hoy el aparcamiento en superficie es gratuito!',
    homeLiveNowTag: 'Ahora en Braga',
    homeLiveFavTag: 'Favorita',
    homeLiveTapToView: 'Pulsa para ver horarios en vivo',
    sanctuariesLastBusLabel: 'Último hoy',
    shareCopiedToast: '¡Copiado para compartir!',
    shareFailedToast: 'No se pudo compartir automáticamente.',
    tubTicketsApp: 'App TUB / Tarjeta recargable: tarifas más bajas y transbordo. En fines de semana y festivos existe el Passe x2 (punto Rechicho abierto el sábado) y algunas líneas cambian de número.',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aeropuerto de Oporto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Opción más rápida (Directo ~50 min):</strong> Autobús <strong>GetBus</strong> directo hasta la Estación de Autobuses (CCTB).</li>
        <li><strong>En tren (~1h30):</strong> Metro de Oporto (Línea E) hasta <em>Campanhã</em> + tren <strong>CP Urbano</strong> directo a Braga.</li>
      </ul>
      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Autobuses Urbanos (TUB)</h3>
      <ul>
        <li><strong>Billetes:</strong> Billete a bordo (~1,65€) o tarjeta recargable/App TUB. Fines de semana y festivos: <strong>Passe x2</strong> (punto Rechicho abierto sábado).</li>
        <li><strong>Santuarios:</strong> <strong>Línea 2</strong> al Funicular de Bom Jesus. Para Sameiro: <strong>Línea 88</strong> (laborables, Rua do Raio) y <strong>Línea 23</strong> (sábados, domingos y festivos).</li>
      </ul>
      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centro Histórico Peatonal</h3>
      <ul>
        <li><strong>Estación de Trenes (CP) → Centro:</strong> ~10 min a pie.</li>
        <li><strong>Estación de Autobuses (CCTB) → Centro:</strong> ~6 min a pie.</li>
        <li><strong>Oficina de Turismo → Catedral:</strong> ~5 min a pie.</li>
      </ul>
      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Conducir y Peajes</h3>
      <p>Las autopistas A3 y A11 usan peajes manuales y electrónicos. Registre matrículas extranjeras en PT Tolls / EasyToll o Via Verde Visitors.</p>
      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contactos Útiles (Offline)</h3>
      <ul>
        <li><strong>Oficina de Turismo de Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a></li>
        <li><strong>Emergencias:</strong> <a href="tel:112">112</a></li>
      </ul>
    `
  },
  fr: {
    navHome: 'Accueil',
    navAround: 'Ville',
    navMap: 'Carte',
    navArrive: 'Arriver',
    navParking: 'Parkings',
    mapStyleToggle: 'Vues',
    mapStyleDark: 'Sombre (Dark)',
    mapStyleVoyager: 'Rues (Voyager)',
    mapStyleLight: 'Clair (Positron)',
    mapStyleSatellite: 'Satellite',
    mapStyleOsm: 'OpenStreetMap',
    mapLayerPaidParking: 'Zone Payante',
    mapPaidZoneCategory: 'Stationnement Payant en Surface · EUB (env.)',
    mapPaidZoneTooltip: 'Zone Payante EUB (env.) · 0,25€/15m · 1,00€/1h · 2,00€/2h',
    mapPaidZoneTariff: 'Tarif : 0,25€ (15 min) · 1,00€ (1h) · 2,00€ (2h) · Lun–Ven 08–20h · Sam 10–20h',
    mapPaidZoneFreeToday: 'Gratuit aujourd’hui (dimanche ou férié)',
    mapPaidZonePaidToday: 'Payant aux heures indiquées · Apps : iParque, Via Verde, EasyPark',
    mapPaidZoneNote: 'Zone approximative d’après les rues officielles d’EUB.',
    mapPaidZoneLinkLabel: 'Site EUB',
    mapPaidZoneCentralName: 'Zone Payante — Av. Central / Carmo / Chãos',
    mapPaidZoneCentralStreets: 'Av. Central, Rua do Carmo, Rua dos Chãos, Rua da Boavista, Largo S. João do Souto, Largo Santa Cruz',
    mapPaidZoneHortasName: 'Zone Payante — Campo das Hortas / Caires',
    mapPaidZoneHortasStreets: 'Campo das Hortas, Av. S. Miguel-o-Anjo, Rua Cruz de Pedra, Rua do Caires, Rua dos Bombeiros Voluntários, Rua D. Afonso Henriques',
    mapPaidZoneRaioName: 'Zone Payante — Raio / 25 de Abril / Sá de Miranda',
    mapPaidZoneRaioStreets: 'Rua do Raio, Rua 25 de Abril, Rua Sá de Miranda, Rua Fernando Namora, Praça Mouzinho de Albuquerque, Rua Cardoso Avelino',
    mapPaidZoneJoaoName: 'Zone Payante — João XXI / Carandá / São Gonçalo',
    mapPaidZoneJoaoStreets: 'Praceta João XXI, Rua Bernardo Sequeira, Rua Dr. Francisco Duarte, Rues de Diu/Damão/Goa, Rua São Gonçalo',
    mapPaidZoneComercioName: 'Zone Payante — Praça do Comércio / Marché',
    mapPaidZoneComercioStreets: 'Praça do Comércio, Travessa do Carmo, Rua Andrade Corvo, Praceta Padre Diamantino Martins',
    mapEubOfficeName: 'Agence EUB (Assistance Stationnement)',
    mapEubOfficeSub: 'Praça Conde de Agrolongo 174 · Lun–Ven 10:00–12:30 / 14:00–17:30 · Tél : 966 087 593',
    openFullscreenMapLabel: 'Ouvrir la Carte en Plein Écran',
    homeFreeParkingLabel: 'Aujourd’hui, le stationnement de surface est gratuit !',
    homeLiveNowTag: 'En direct à Braga',
    homeLiveFavTag: 'Favorite',
    homeLiveTapToView: 'Touchez pour voir les horaires en direct',
    sanctuariesLastBusLabel: 'Dernier aujourd’hui',
    shareCopiedToast: 'Copié pour partager !',
    shareFailedToast: 'Partage automatique impossible.',
    tubTicketsApp: 'App TUB / Carte rechargeable : tarifs réduits. Le week-end et jours fériés : Passe x2 (guichet Rechicho ouvert samedi) et certaines lignes changent de numéro.',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aéroport de Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Plus rapide (Direct ~50 min) :</strong> Navette <strong>GetBus</strong> directe jusqu’à la gare routière CCTB.</li>
        <li><strong>En train (~1h30) :</strong> Métro de Porto (Ligne E) jusqu’à <em>Campanhã</em> + train <strong>CP Urbain</strong> direct vers Braga.</li>
      </ul>
      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Bus Urbains (TUB)</h3>
      <ul>
        <li><strong>Billets :</strong> Billet à bord (~1,65€) ou carte/App TUB. Week-ends/jours fériés : <strong>Passe x2</strong> (point Rechicho ouvert samedi).</li>
        <li><strong>Sanctuaires :</strong> <strong>Ligne 2</strong> vers le Funiculaire du Bom Jesus. Pour Sameiro : <strong>Ligne 88</strong> (semaine, Rua do Raio) et <strong>Ligne 23</strong> (week-ends et jours fériés).</li>
      </ul>
      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centre Historique Piéton</h3>
      <ul>
        <li><strong>Gare CP → Centre :</strong> ~10 min à pied.</li>
        <li><strong>Gare Routière (CCTB) → Centre :</strong> ~6 min à pied.</li>
        <li><strong>Office de Tourisme → Cathédrale :</strong> ~5 min à pied.</li>
      </ul>
      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Conduite et Péages</h3>
      <p>Les autoroutes A3 et A11 utilisent des péages manuels et électroniques. Enregistrez les véhicules étrangers via PT Tolls / EasyToll ou Via Verde Visitors.</p>
      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contacts Utiles (Hors ligne)</h3>
      <ul>
        <li><strong>Office de Tourisme de Braga :</strong> <a href="tel:+351253262550">+351 253 262 550</a></li>
        <li><strong>Urgences :</strong> <a href="tel:112">112</a></li>
      </ul>
    `
  },
  de: {
    navHome: 'Start',
    navAround: 'Stadt',
    navMap: 'Karte',
    navArrive: 'Anreise',
    navParking: 'Parken',
    mapStyleToggle: 'Ansichten',
    mapStyleDark: 'Dunkel (Dark)',
    mapStyleVoyager: 'Straßen (Voyager)',
    mapStyleLight: 'Hell (Positron)',
    mapStyleSatellite: 'Satellit',
    mapStyleOsm: 'OpenStreetMap',
    mapLayerPaidParking: 'Parkzone',
    mapPaidZoneCategory: 'Kostenpflichtige Parkzone · EUB (ca.)',
    mapPaidZoneTooltip: 'EUB-Parkzone (ca.) · 0,25€/15 Min. · 1,00€/1h · 2,00€/2h',
    mapPaidZoneTariff: 'Tarif: 0,25€ (15 Min.) · 1,00€ (1h) · 2,00€ (2h) · Mo–Fr 08–20h · Sa 10–20h',
    mapPaidZoneFreeToday: 'Heute kostenlos (Sonntag oder Feiertag)',
    mapPaidZonePaidToday: 'Kostenpflichtig zu Parkzeiten · Apps: iParque, Via Verde, EasyPark',
    mapPaidZoneNote: 'Ungefährer Bereich basierend auf den offiziellen EUB-Straßenlisten.',
    mapPaidZoneLinkLabel: 'EUB-Website',
    mapPaidZoneCentralName: 'Parkzone — Av. Central / Carmo / Chãos',
    mapPaidZoneCentralStreets: 'Av. Central, Rua do Carmo, Rua dos Chãos, Rua da Boavista, Largo S. João do Souto, Largo Santa Cruz',
    mapPaidZoneHortasName: 'Parkzone — Campo das Hortas / Caires',
    mapPaidZoneHortasStreets: 'Campo das Hortas, Av. S. Miguel-o-Anjo, Rua Cruz de Pedra, Rua do Caires, Rua dos Bombeiros Voluntários, Rua D. Afonso Henriques',
    mapPaidZoneRaioName: 'Parkzone — Raio / 25 de Abril / Sá de Miranda',
    mapPaidZoneRaioStreets: 'Rua do Raio, Rua 25 de Abril, Rua Sá de Miranda, Rua Fernando Namora, Praça Mouzinho de Albuquerque, Rua Cardoso Avelino',
    mapPaidZoneJoaoName: 'Parkzone — João XXI / Carandá / São Gonçalo',
    mapPaidZoneJoaoStreets: 'Praceta João XXI, Rua Bernardo Sequeira, Rua Dr. Francisco Duarte, Diu-/Damão-/Goa-Straße, Rua São Gonçalo',
    mapPaidZoneComercioName: 'Parkzone — Praça do Comércio / Markt',
    mapPaidZoneComercioStreets: 'Praça do Comércio, Travessa do Carmo, Rua Andrade Corvo, Praceta Padre Diamantino Martins',
    mapEubOfficeName: 'EUB-Büro (Parkservice)',
    mapEubOfficeSub: 'Praça Conde de Agrolongo 174 · Mo–Fr 10:00–12:30 / 14:00–17:30 · Tel.: 966 087 593',
    openFullscreenMapLabel: 'Karte im Vollbild öffnen',
    homeFreeParkingLabel: 'Heute ist das Parken auf der Straße kostenlos!',
    homeLiveNowTag: 'Live in Braga',
    homeLiveFavTag: 'Favorit',
    homeLiveTapToView: 'Tippen für Live-Abfahrten',
    sanctuariesLastBusLabel: 'Letzter heute',
    shareCopiedToast: 'Zum Teilen kopiert!',
    shareFailedToast: 'Automatisches Teilen nicht möglich.',
    tubTicketsApp: 'TUB-App / Guthabenkarte: günstigere Tarife. An Wochenenden/Feiertagen gilt Passe x2 (Verkaufsstelle Rechicho samstags offen) und manche Liniennummern wechseln.',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Flughafen Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Schnellste Option (Direkt ~50 Min.):</strong> <strong>GetBus</strong> direkt zum Busbahnhof Braga (CCTB).</li>
        <li><strong>Mit dem Zug (~1h30):</strong> Metro Porto (Linie E) bis <em>Campanhã</em> + <strong>CP-Regionalzug</strong> direkt nach Braga.</li>
      </ul>
      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> TUB-Stadtbusse</h3>
      <ul>
        <li><strong>Tickets:</strong> Einzelticket beim Fahrer (~1,65€) oder TUB-App/Karte. Wochenende/Feiertag: <strong>Passe x2</strong> (Rechicho samstags geöffnet).</li>
        <li><strong>Heiligtümer:</strong> <strong>Linie 2</strong> zur Standseilbahn Bom Jesus. Zum Sameiro: <strong>Linie 88</strong> (werktags, Rua do Raio) und <strong>Linie 23</strong> (Samstag, Sonntag & Feiertage).</li>
      </ul>
      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Altstadt zu Fuß</h3>
      <ul>
        <li><strong>Bahnhof (CP) → Zentrum:</strong> ~10 Min. zu Fuß.</li>
        <li><strong>Busbahnhof (CCTB) → Zentrum:</strong> ~6 Min. zu Fuß.</li>
        <li><strong>Touristeninformation → Kathedrale:</strong> ~5 Min. zu Fuß.</li>
      </ul>
      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Auto &amp; Maut</h3>
      <p>Die Autobahnen A3 und A11 nutzen manuelle und elektronische Maut. Ausländische Fahrzeuge über PT Tolls / EasyToll oder Via Verde Visitors registrieren.</p>
      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Wichtige Kontakte (Offline)</h3>
      <ul>
        <li><strong>Touristeninformation Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a></li>
        <li><strong>Notruf:</strong> <a href="tel:112">112</a></li>
      </ul>
    `
  },
  it: {
    navHome: 'Home',
    navAround: 'Città',
    navMap: 'Mappa',
    navArrive: 'Arrivo',
    navParking: 'Parcheggi',
    mapStyleToggle: 'Viste',
    mapStyleDark: 'Scuro (Dark)',
    mapStyleVoyager: 'Strade (Voyager)',
    mapStyleLight: 'Chiaro (Positron)',
    mapStyleSatellite: 'Satellite',
    mapStyleOsm: 'OpenStreetMap',
    mapLayerPaidParking: 'Zona a Pagamento',
    mapPaidZoneCategory: 'Parcheggio a Pagamento in Superficie · EUB (ca.)',
    mapPaidZoneTooltip: 'Zona a Pagamento EUB (ca.) · 0,25€/15m · 1,00€/1h · 2,00€/2h',
    mapPaidZoneTariff: 'Tariffa: 0,25€ (15 min) · 1,00€ (1h) · 2,00€ (2h) · Lun–Ven 08–20h · Sab 10–20h',
    mapPaidZoneFreeToday: 'Gratuito oggi (domenica o festivo)',
    mapPaidZonePaidToday: 'A pagamento negli orari tariffati · App: iParque, Via Verde, EasyPark',
    mapPaidZoneNote: 'Area approssimativa basata sulle vie ufficiali di EUB.',
    mapPaidZoneLinkLabel: 'Sito EUB',
    mapPaidZoneCentralName: 'Zona a Pagamento — Av. Central / Carmo / Chãos',
    mapPaidZoneCentralStreets: 'Av. Central, Rua do Carmo, Rua dos Chãos, Rua da Boavista, Largo S. João do Souto, Largo Santa Cruz',
    mapPaidZoneHortasName: 'Zona a Pagamento — Campo das Hortas / Caires',
    mapPaidZoneHortasStreets: 'Campo das Hortas, Av. S. Miguel-o-Anjo, Rua Cruz de Pedra, Rua do Caires, Rua dos Bombeiros Voluntários, Rua D. Afonso Henriques',
    mapPaidZoneRaioName: 'Zona a Pagamento — Raio / 25 de Abril / Sá de Miranda',
    mapPaidZoneRaioStreets: 'Rua do Raio, Rua 25 de Abril, Rua Sá de Miranda, Rua Fernando Namora, Praça Mouzinho de Albuquerque, Rua Cardoso Avelino',
    mapPaidZoneJoaoName: 'Zona a Pagamento — João XXI / Carandá / São Gonçalo',
    mapPaidZoneJoaoStreets: 'Praceta João XXI, Rua Bernardo Sequeira, Rua Dr. Francisco Duarte, Vie di Diu/Damão/Goa, Rua São Gonçalo',
    mapPaidZoneComercioName: 'Zona a Pagamento — Praça do Comércio / Mercato',
    mapPaidZoneComercioStreets: 'Praça do Comércio, Travessa do Carmo, Rua Andrade Corvo, Praceta Padre Diamantino Martins',
    mapEubOfficeName: 'Ufficio EUB (Assistenza Parcheggi)',
    mapEubOfficeSub: 'Praça Conde de Agrolongo 174 · Lun–Ven 10:00–12:30 / 14:00–17:30 · Tel: 966 087 593',
    openFullscreenMapLabel: 'Apri Mappa a Schermo Intero',
    homeFreeParkingLabel: 'Oggi il parcheggio in superficie è gratuito!',
    homeLiveNowTag: 'Ora a Braga',
    homeLiveFavTag: 'Preferita',
    homeLiveTapToView: 'Tocca per gli orari in diretta',
    sanctuariesLastBusLabel: 'Ultimo oggi',
    shareCopiedToast: 'Copiato per condividere!',
    shareFailedToast: 'Impossibile condividere automaticamente.',
    tubTicketsApp: 'App TUB / Carta ricaricabile: tariffe ridotte. Nei weekend e festivi vale il Passe x2 (punto Rechicho aperto sabato) e alcune linee cambiano numero.',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aeroporto di Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Più veloce (Diretto ~50 min):</strong> Navetta <strong>GetBus</strong> diretta all’autostazione CCTB.</li>
        <li><strong>In treno (~1h30):</strong> Metro Porto (Linea E) fino a <em>Campanhã</em> + treno <strong>CP Urbano</strong> diretto a Braga.</li>
      </ul>
      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Autobus Urbani (TUB)</h3>
      <ul>
        <li><strong>Biglietti:</strong> Biglietto a bordo (~1,65€) o App/carta TUB. Weekend e festivi: <strong>Passe x2</strong> (Rechicho aperto sabato).</li>
        <li><strong>Santuari:</strong> <strong>Linea 2</strong> per la Funicolare di Bom Jesus. Per Sameiro: <strong>Linea 88</strong> (feriali, Rua do Raio) e <strong>Linea 23</strong> (sabato, domenica e festivi).</li>
      </ul>
      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centro Storico a Piedi</h3>
      <ul>
        <li><strong>Stazione CP → Centro:</strong> ~10 min a piedi.</li>
        <li><strong>Autostazione (CCTB) → Centro:</strong> ~6 min a piedi.</li>
        <li><strong>Ufficio Turistico → Cattedrale:</strong> ~5 min a piedi.</li>
      </ul>
      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Auto e Pedaggi</h3>
      <p>Le autostrade A3 e A11 utilizzano pedaggi manuali ed elettronici. Registrate le targhe estere con PT Tolls / EasyToll o Via Verde Visitors.</p>
      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contatti Utili (Offline)</h3>
      <ul>
        <li><strong>Ufficio Turistico di Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a></li>
        <li><strong>Emergenza:</strong> <a href="tel:112">112</a></li>
      </ul>
    `
  }
};

for (const [langCode, extras] of Object.entries(APP_SHELL_EXTRAS)) {
  if (TOURISM_TRANSLATIONS[langCode]) {
    Object.assign(TOURISM_TRANSLATIONS[langCode], extras);
  }
}
