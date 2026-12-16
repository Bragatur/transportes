/**
 * Feature: Extended Multilingual Dictionaries (German & Italian)
 *
 * Provides complete, idiomatic German (de) and Italian (it) translations for
 * the "Mobilidade em Braga — Visit Braga" portal, maintaining 100% key parity
 * with the primary dictionaries (pt, en, es, fr) in translations.js.
 *
 * Use cases:
 * - Serving German- and Italian-speaking visitors with native navigation,
 *   TUB live bus schedules, sanctuary departures, airport comparisons,
 *   parking rules, highway tolls guide, and legal/privacy information.
 */

export const EXTRA_TRANSLATIONS = {
  de: {
    pageTitle: 'Mobilität in Braga — Visit Braga',
    metaDescription: 'Planen Sie Ihre Reise nach Braga und bewegen Sie sich mühelos in der Stadt: Züge, Busse, Maut, Flughafen Porto, Stadtbusse (TUB), Taxis, Parken, Wohnmobile und Bom Jesus.',
    title: 'Mobilität in Braga',
    description: 'Planen Sie Ihre Reise und erkunden Sie die Stadt:',
    quickGuideBtn: 'Kurzguide',
    pwaInstallBtn: 'App installieren',
    offlineBannerText: 'Offline-Modus — Kurzguide, Buslinien und Kontakte bleiben verfügbar.',
    btnArrive: 'Anreise nach Braga',
    btnArriveSub: 'Züge, Busse, Auto, Live-Verkehr & Flughafen',
    btnAround: 'In der Stadt',
    btnAroundSub: 'TUB-Busse, GPS-Orte, Bom Jesus, zu Fuß & Parken',
    tabArrive: 'Anreise nach Braga',
    tabAround: 'In der Stadt',
    labelBack: 'Start',
    brandHomeAria: 'Zur Startseite zurückkehren — Visit Braga',
    searchPlaceholder: 'Suchen: Maut, Flughafen, Bom Jesus, Wohnmobil...',
    searchAriaLabel: 'Mobilitätsdienste durchsuchen',
    searchClearAria: 'Suche löschen',
    searchEmptyText: 'Keine Dienste in diesem Bereich gefunden.',
    searchSwitchBtn: 'Ergebnisse im anderen Bereich anzeigen',
    langAriaLabel: 'Sprache ändern',
    externalLinkTitle: 'Öffnet in einem neuen Tab',

    // Headings
    trainHeading: "<i class='fas fa-train' aria-hidden='true'></i> Züge & Routenplaner",
    busHeading: "<i class='fas fa-bus' aria-hidden='true'></i> Busse",
    tollsHeading: "<i class='fas fa-road' aria-hidden='true'></i> Auto & Verkehr",
    planeHeading: "<i class='fas fa-plane-departure' aria-hidden='true'></i> Flugzeug",
    rentacarHeading: "<i class='fas fa-car' aria-hidden='true'></i> Mietwagen",
    carpoolHeading: "<i class='fas fa-car-side' aria-hidden='true'></i> Mitfahrgelegenheiten",
    tubLiveHeading: "<i class='fas fa-clock' aria-hidden='true'></i> TUB Echtzeit-Fahrpläne",
    urbanHeading: "<i class='fas fa-city' aria-hidden='true'></i> Öffentlicher Nahverkehr",
    keySpotsHeading: "<i class='fas fa-location-crosshairs' aria-hidden='true'></i> Wichtige Orte (GPS)",
    sanctuariesHeading: "<i class='fas fa-mountain' aria-hidden='true'></i> Bom Jesus & Sameiro",
    softMobilityHeading: "<i class='fas fa-person-walking' aria-hidden='true'></i> Zu Fuß & Fahrrad",
    taxisHeading: "<i class='fas fa-taxi' aria-hidden='true'></i> Taxis & Fahrdienste",
    parkingHeading: "<i class='fas fa-square-parking' aria-hidden='true'></i> Parken & Wohnmobile",
    evHeading: "<i class='fas fa-charging-station' aria-hidden='true'></i> E-Ladestationen",
    fuelHeading: "<i class='fas fa-gas-pump' aria-hidden='true'></i> Tankstellen",

    // Contextual tips
    tipCar: 'Sie erreichen Braga über die Autobahnen A3 (Porto/Valença) und A11 (Guimarães/Barcelos). Informieren Sie sich vorab im Bereich Maut & Bezahlung unten.',
    tollsGuideHeading: "<i class='fa-solid fa-credit-card' aria-hidden='true'></i> Maut & Bezahlung",
    tollsGuideIntro: 'Wenn Sie in Portugal Auto fahren, treffen Sie auf zwei Arten von Autobahnen:',
    tollsManualTitle: '1) Manuelle Mautstellen',
    tollsManualDesc: 'Dies sind klassische Mautkabinen, an denen Sie anhalten und bar oder mit Bankkarte zahlen können. Wählen Sie stets die gekennzeichneten Zahlungsspuren. Ohne „Via Verde“-Gerät folgen Sie immer der Spur mit Schranke.',
    tollsManualLaneOk: 'Spuren mit Schranke / Zahlung (Bar oder Karte)',
    tollsManualLaneWarn: 'Grüne „V“-Spur exklusiv für Via Verde',
    tollsElectronicTitle: '2) Elektronische Maut (ex-SCUT)',
    tollsElectronicIntroHtml: 'Hier gibt es keine Kabinen, sondern Mautbrücken, die Ihr Kennzeichen automatisch erfassen. Die <a href="https://infraestruturas.maps.arcgis.com/apps/webappviewer/index.html?id=b2fe6aea0090417a9eb5a35799baae8e" target="_blank" rel="noopener noreferrer">Karte der Autobahnen mit elektronischer Maut finden Sie hier</a>. Die Bezahlung erfolgt elektronisch oder im Voraus. Für ausländische Fahrzeuge gibt es mehrere Optionen:',
    tollsEasytollDescHtml: 'Verknüpft Ihr Kennzeichen direkt mit Ihrer Bankkarte. Registrieren Sie sich vorab online oder direkt nach der Grenze über <a href="https://www.portugaltolls.com/" target="_blank" rel="noopener noreferrer">Portugal Tolls</a> an einem EasyToll-Terminal (meist an der ersten Raststätte). Standorte der EasyToll-Punkte finden Sie <a href="https://www.portugaltolls.com/sites/default/files/2026-02/Mapas_Geral_2026_1.pdf" target="_blank" rel="noopener noreferrer">auf dieser Karte</a>.',
    tollsTollcardDescHtml: 'Prepaid-Karte, erhältlich online (<a href="https://www.tollcard.pt/" target="_blank" rel="noopener noreferrer">tollcard.pt</a>), an Tankstellen oder in CTT-Postfilialen. Aktivierung per SMS verknüpft das Guthaben mit Ihrem Kennzeichen. Guthaben prüfen Sie <a href="https://www.tollcard.pt/fapes/app/consultarsaldo.jsf" target="_blank" rel="noopener noreferrer">unter diesem Link</a> mit Kennzeichen und Aktivierungscode.',
    tollsViaverdeDescHtml: 'Wenn Sie bereits <a href="https://www.viaverde.pt/" target="_blank" rel="noopener noreferrer">Via Verde</a> (Portugal), Via T (Spanien) oder Télépéage (Frankreich) nutzen, fahren Sie sorgenfrei weiter. Nutzen Sie an manuellen Stellen die „Via Verde“-Spuren; elektronische Portale buchen automatisch ab.',
    tollsScutSignCaption: 'Vor einer elektronischen Mautstelle (ex-SCUT) sehen Sie dieses Verkehrsschild.',
    tollsTipsTitle: '3) Wichtige Hinweise',
    tollsTipsViaverdeHtml: 'Nutzen Sie keine „Via Verde“-Spuren ohne entsprechendes Gerät. Sollten Sie versehentlich durchgefahren sein, können Sie die Maut innerhalb von 15 Tagen ohne Bußgeld bei Via Verde, in einer CTT-Filiale oder auf <a href="https://www.pagamentodeportagens.pt/" target="_blank" rel="noopener noreferrer">pagamentodeportagens.pt</a> begleichen.',
    tollsViaverdeSignCaption: 'Exklusive „Via Verde“-Spuren sind mit diesem grünen „V“-Symbol markiert.',
    tollsTipsReceipt: 'Bewahren Sie den Beleg Ihrer EasyToll-Registrierung oder TollCard-Aufladung stets auf.',
    tollsTipsClosing: 'Mit jeder dieser Optionen fahren Sie entspannt nach Braga und durch ganz Portugal.',
    subgroupTollsLinks: 'Registrierung & Online-Zahlung',
    subgroupTollsLinksHint: 'Offizielle Portale für in- und ausländische Fahrzeuge',
    tipPlane: 'Der Flughafen Porto (OPO) liegt rund 45 Min. von Braga entfernt, mit direktem Bus-Shuttle (GetBus) oder Bahnverbindung (CP).',
    tipSanctuaries: 'Die TUB-Linie 2 verbindet das Zentrum mit der Standseilbahn Bom Jesus; die Linie 88 fährt weiter bis zum Heiligtum Sameiro.',
    tipWalking: 'Bragas Altstadt ist weitgehend Fußgängerzone: Der CP-Bahnhof liegt ca. 10 Min. und der Busbahnhof ca. 8 Min. zu Fuß entfernt.',

    // Card titles
    cp: 'CP - Züge',
    rome2rio: 'Rome2Rio (Routenplaner)',
    cctb: 'Zentraler Busbahnhof',
    re: 'Rede Expressos',
    flix: 'FlixBus',
    get: 'GetBus (Flughafen)',
    cavado: 'Cávado Mobilidade',
    ave: 'AVE Mobilidade',
    tolls: 'PT Tolls / EasyToll',
    tollcard: 'TollCard',
    viaverde: 'Via Verde Go Toll',
    tollsFines: 'Offene Mautgebühren',
    directionsBraga: 'Route nach Braga',
    wazeTraffic: 'Waze (Verkehr in Braga)',
    ana: 'Flughafen Porto',
    skyscanner: 'Skyscanner',
    googleFlights: 'Google Flights',
    rentalcars: 'Rentalcars',
    kayak: 'Kayak (Mietwagen)',
    blablacar: 'BlaBlaCar',
    tub: 'TUB (Stadtbusse)',
    tubMap: 'TUB — Interaktive Karte',
    moovit: 'Moovit (Braga)',
    spotTouristOffice: 'Touristeninformation',
    spotTrainStation: 'Bahnhof (CP)',
    spotBusTerminal: 'Zentraler Busbahnhof',
    spotHistoricCenter: 'Altstadt / Kathedrale (Sé)',
    bomJesusElevator: 'Standseilbahn Bom Jesus',
    bomJesusTransit: 'Bus zum Bom Jesus',
    sameiroTransit: 'Bus zum Sameiro',
    walkingMap: 'Altstadt zu Fuß',
    cyclingNetwork: 'Radwegenetz Braga',
    subgroupTaxis: 'Taxis',
    subgroupTaxisHint: 'Direktanruf oder offizielle Website',
    subgroupTvde: 'Fahrdienste (TVDE)',
    subgroupTvdeHint: 'Fahrten bequem per App bestellen',
    subgroupParkingGeneral: 'Parken & Wohnmobile',
    subgroupParkingMeters: 'Parkuhren im Freien',
    subgroupParkingMetersHint: 'Zahlung am Automaten oder per App',
    bragataxis: 'Braga Táxis',
    economicotaxis: 'Eco-Nómico Táxis',
    taxi24: 'Taxi24',
    taxibraga: 'TaxiBraga',
    taxisandique: 'Táxis Andique',
    bolt: 'Bolt',
    pop: 'POP',
    uber: 'Uber',
    parkingCar: 'Parken (PKW)',
    parkingBike: 'Fahrradparkplätze',
    park4night: 'Wohnmobile (Park4Night)',
    parkingMetersDesc: 'Besucher können Straßenparkplätze direkt an den Parkuhren oder bequem über mobile Apps wie Via Verde Estacionar, iParque Driver oder EasyPark bezahlen — Starten, Verlängern und Beenden mit wenigen Tipps.',
    parkingRatesTitle: 'Tarife für Straßenparkplätze',
    rate15minLabel: '15 Minuten',
    rate1hLabel: '1 Stunde',
    rate2hLabel: '2 Stunden',
    viaverdeEstacionar: 'Via Verde Estacionar',
    iparqueDriver: 'iParque Driver',
    mobie: 'Rede Mobi.e',
    electromaps: 'Electromaps',
    tesla: 'Tesla',
    plugshare: 'PlugShare',
    chargemap: 'Charge Map',
    opencharge: 'Open Charge',
    dgeg: 'DGEG (Kraftstoff)',
    maisgasolina: 'Mais Gasolina',
    googleGas: 'Google Maps (Braga)',

    // Card subtitles
    subCp: 'Vorortzüge (Porto) und Alfa Pendular',
    subRome2rio: 'Flug, Zug und Bus nach Braga kombinieren',
    subCctb: 'Zentraler Busbahnhof Braga & Fahrpläne',
    subRe: 'Nationales Fernbusnetz in Portugal',
    subFlix: 'Nationale und europäische Buslinien',
    subGet: 'Direktshuttle Flughafen Porto ↔ Braga',
    subCavado: 'Regionalbusse in der Region Cávado',
    subAve: 'Regionalbusse in der Region Ave',
    subTolls: 'Leitfaden & Anmeldung elektronische Maut',
    subTollcard: 'Prepaid-Karte und Guthabenabfrage',
    subViaverde: 'Mautzahlung für ausländische Besucher',
    subTollsFines: 'Prüfen und innerhalb von 15 Tagen zahlen',
    subDirectionsBraga: 'Autoroute in Google Maps planen',
    subWazeTraffic: 'Aktuelle Verkehrslage und Live-Warnungen',
    subAna: 'Fluginformationen und Anfahrt (OPO)',
    subSkyscanner: 'Flüge nach Porto vergleichen',
    subGoogleFlights: 'Flugpreise und Flugzeiten suchen',
    subRentalcars: 'Mietwagenanbieter vergleichen',
    subKayak: 'Mietwagen in Portugal finden',
    subBlablacar: 'Mitfahrgelegenheiten zwischen Städten',
    subTub: 'Städtisches Busnetz von Braga',
    subTubMap: 'Liniennetz, Haltestellen und Echtzeitkarte',
    subMoovit: 'Multimodaler Bus- und Zugplaner',
    subSpotTouristOffice: 'Av. da Liberdade · GPS-Fußweg',
    subSpotTrainStation: 'ca. 10 Min. zu Fuß ins Zentrum · GPS-Route',
    subSpotBusTerminal: 'ca. 8 Min. zu Fuß ins Zentrum · GPS-Route',
    subSpotHistoricCenter: 'Fußgängerzone · GPS-Fußweg',
    subBomJesusElevator: 'Historische wasserbetriebene Standseilbahn',
    subBomJesusTransit: 'TUB Linie 2 · Live-Verbindungen',
    subSameiroTransit: 'TUB Linie 88 · Live-Verbindungen',
    subWalkingMap: 'Fußweg zur Praça da República',
    subCyclingNetwork: 'Radwege und Fahrrad-Servicepunkte',
    subBragataxis: '24h-Taxizentrale · bragataxis.pt',
    subEconomicotaxis: 'Taxis & Transfers · economicotaxis.pt',
    subTaxi24: '24h-Taxiservice · Facebook',
    subTaxibraga: 'Taxis in Braga · taxibraga.pt',
    subTaxisandique: 'Taxis & Transfers · taxisbraga.pt',
    subBolt: 'Fahrdienst per App · bolt.eu',
    subPop: 'Portugiesische Fahrdienst-App · vaidepop.pt',
    subUber: 'Fahrdienst per App · uber.com',
    subParkingCar: 'Parkhäuser, Zeiten, Tarife & Zahlungs-Apps',
    subParkingBike: 'Karte der Fahrradstellplätze',
    subPark4night: 'Wohnmobil-Stell- und Serviceplätze',
    subViaverdeEstacionar: 'Parken in der App starten, verlängern oder beenden',
    subIparqueDriver: 'Mobiles Bezahlen an Parkuhren in Braga',
    subMobie: 'Nationales öffentliches Ladenetz Portugals',
    subElectromaps: 'Live-Ladekarte und Verfügbarkeit',
    subTesla: 'Tesla Supercharger & Ziel-Ladestationen',
    subPlugshare: 'Globale E-Lade-Community-Karte',
    subChargemap: 'Routenplaner für Elektrofahrzeuge',
    subOpencharge: 'Offenes Verzeichnis von Ladepunkten',
    subDgeg: 'Offizieller Kraftstoffpreisvergleich',
    subMaisgasolina: 'Aktuelle Tankstellen und Preise',
    subGoogleGas: 'Nächstgelegene Tankstellen in Braga',

    // Quick Mobility Guide Modal
    guideModalTitle: 'Kurzguide Mobilität in Braga',
    guideModalClose: 'Guide schließen',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Flughafen Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Schnellste Option (Direkt ca. 50 Min.):</strong> Direkter <strong>GetBus</strong>-Shuttle vom Flughafen zum Zentralen Busbahnhof Braga (CCTB).</li>
        <li><strong>Bahnoption (ca. 1h30):</strong> Metro do Porto (Linie E — Violett) bis <em>Campanhã</em>, dann direkter <strong>CP-Vorortzug</strong> nach Braga.</li>
      </ul>

      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Stadtbusse (TUB) nutzen</h3>
      <ul>
        <li><strong>Tickets:</strong> Einzeltickets erhalten Sie direkt beim Fahrer oder Sie laden eine Karte an TUB-Verkaufsstellen auf.</li>
        <li><strong>Heiligtümer:</strong> <strong>Linie 2</strong> fährt zur Standseilbahn Bom Jesus; <strong>Linie 88</strong> fährt weiter zum Heiligtum Sameiro.</li>
      </ul>

      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Altstadt zu Fuß</h3>
      <ul>
        <li><strong>Bahnhof (CP) → Zentrum:</strong> ca. 10 Minuten zu Fuß.</li>
        <li><strong>Busbahnhof (CCTB) → Zentrum:</strong> ca. 8 Minuten zu Fuß.</li>
        <li><strong>Touristeninformation → Kathedrale (Sé):</strong> ca. 5 Minuten zu Fuß.</li>
      </ul>

      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Autofahren & Maut</h3>
      <p>Die Autobahnen A3 und A11 nutzen manuelle und elektronische Mautstellen. Mit ausländischem Kennzeichen verknüpfen Sie Ihre Zahlungskarte vorab (PT Tolls / Via Verde Visitors).</p>

      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Wichtige Kontakte (Offline verfügbar)</h3>
      <ul>
        <li><strong>Touristeninformation Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>Europäischer Notruf:</strong> <a href="tel:112">112</a></li>
      </ul>
    `,

    // iOS Install Modal
    iosModalTitle: 'Auf iPhone / iPad installieren',
    iosModalClose: 'Verstanden',
    iosModalBodyHtml: `
      <p>Fügen Sie <strong>Mobilität in Braga</strong> zum Home-Bildschirm hinzu, um den Kurzguide und Kontakte auch offline sofort zu öffnen:</p>
      <ul>
        <li><strong>1.</strong> Tippen Sie in Safari auf <strong>Teilen</strong> <i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i>.</li>
        <li><strong>2.</strong> Scrollen Sie nach unten und wählen Sie <strong>Zum Home-Bildschirm</strong>.</li>
        <li><strong>3.</strong> Bestätigen Sie mit <strong>Hinzufügen</strong>.</li>
      </ul>
    `,

    // Footer & Privacy Modal
    footerCopyright: '© 2026 Tourismusbüro - DAET | CM Braga',
    footerContacts: 'KONTAKT',
    footerAddress: 'Tourismusbüro Braga | Avenida da Liberdade, nº 1 - 4710-305 Braga',
    footerPrivacy: 'Datenschutzrichtlinie',
    modalTitle: 'Rechtliche Hinweise & Datenschutz',
    modalClose: 'Verstanden & Schließen',
    privacyBodyHtml: `
      <h3><i class="fa-solid fa-landmark" aria-hidden="true"></i> 1. Verantwortliche Stelle</h3>
      <p>Dieses digitale Tourismus- und Mobilitätsportal wird von der Stadtverwaltung Braga (NIF 506 901 495), Praça do Município, 4700-435 Braga, über die Tourismusabteilung (DAET) und das Tourismusbüro in der Avenida da Liberdade, nº 1, 4710-305 Braga bereitgestellt.</p>

      <h3><i class="fa-solid fa-copyright" aria-hidden="true"></i> 2. Urheberrecht</h3>
      <p>Alle Inhalte dieser Plattform — Texte, Fotos, Karten, Marken („Visit Braga“), Logos und Grafiken — sind urheber- und markenrechtlich geschützt.</p>
      <p>Die Nutzung ist ausschließlich für private, touristische oder nicht-kommerzielle Zwecke gestattet.</p>

      <h3><i class="fa-solid fa-user-shield" aria-hidden="true"></i> 3. Datenschutz (DSGVO)</h3>
      <p>Die Stadtverwaltung Braga hält die Datenschutz-Grundverordnung (EU 2016/679) strikt ein:</p>
      <ul>
        <li><strong>Datenminimierung:</strong> Dieses Portal ist rein informativ, erfordert keine Registrierung und erhebt keine direkt identifizierenden personenbezogenen Daten.</li>
        <li><strong>Technische Zugriffsdaten:</strong> Server-Logs dienen ausschließlich der Sicherheit und Stabilität des Dienstes.</li>
        <li><strong>Keine Weitergabe:</strong> Es werden keine Daten zu Werbe- oder Marketingzwecken an Dritte weitergegeben.</li>
      </ul>

      <h3><i class="fa-solid fa-cookie-bite" aria-hidden="true"></i> 4. Lokaler Speicher & Cookies</h3>
      <p>Wir verwenden ausschließlich technisch notwendigen lokalen Speicher (LocalStorage und PWA-Offline-Cache), um Ihre gewählte Sprache, favorisierte Haltestellen und Offline-Informationen zu speichern — ohne Tracking-Cookies.</p>

      <h3><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> 5. Betroffenenrechte</h3>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Widerspruch und Löschung sowie das Beschwerderecht bei der portugiesischen Datenschutzbehörde CNPD (<a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>).</p>

      <h3><i class="fa-solid fa-address-card" aria-hidden="true"></i> 6. Kontakte & Datenschutzbeauftragter</h3>
      <ul>
        <li><strong>Datenschutzbeauftragter (DPO):</strong> <a href="mailto:dpo@cm-braga.pt">dpo@cm-braga.pt</a></li>
        <li><strong>Tourismusbüro Braga:</strong> Av. da Liberdade, nº 1, 4710-305 Braga | Tel: +351 253 262 550 | <a href="mailto:turismo@cm-braga.pt">turismo@cm-braga.pt</a></li>
        <li><strong>Stadtverwaltung Braga:</strong> Praça do Município, 4700-435 Braga | Tel: +351 253 616 060 | <a href="mailto:municipe@cm-braga.pt">municipe@cm-braga.pt</a></li>
      </ul>
      <p>Vollständige rechtliche Hinweise: <a href="https://cm-braga.pt/pt/0107/avisos-legais" target="_blank" rel="noopener noreferrer">cm-braga.pt/pt/0107/avisos-legais</a></p>
    `,

    // Real-Time TUB Urban Bus Schedules
    tubLiveCardTitle: 'TUB Echtzeit-Fahrpläne',
    tubLiveCardSub: 'Nächste Abfahrten je Haltestelle, GPS & aktive Linien',
    tubHomeBannerTitle: 'TUB Echtzeit-Fahrpläne',
    tubHomeBannerSub: 'Nächste Busse nach Haltestelle, GPS oder aktiver Linie in Braga',
    tubModalTitle: 'TUB Echtzeit-Fahrpläne',
    tubModalClose: 'Schließen',
    tubTabStops: 'Haltestelle',
    tubTabLines: 'Aktive Linien',
    tubStopSearchPlaceholder: 'TUB-Haltestelle suchen (z. B. Central, Bom Jesus, Bahnhof)...',
    tubLineSearchPlaceholder: 'Linie filtern (z. B. 2, 88, 24, Bom Jesus)...',
    tubNearbyBtn: 'In meiner Nähe',
    tubRefreshAria: 'TUB-Fahrpläne aktualisieren',
    tubStopGpsLabel: 'GPS-Route',
    tubSourceNote: 'Mobilitäts-API · TUB Braga · Aktualisierung 30s',
    tubOpenMapBtn: 'TUB-Karte',
    tubSpotCentral: 'Av. Central I',
    tubSpotCentral3: 'Av. Central III',
    tubSpotTrain: 'Bahnhof CP',
    tubSpotBusTerminal: 'Busbahnhof',
    tubSpotBomJesus: 'Bom Jesus',
    tubSpotSameiro: 'Sameiro',
    tubSpotUminho: 'U. Minho',
    tubSpotHospital: 'Krankenhaus',
    tubNow: 'Jetzt',
    tubInMinutes: 'in {min} Min.',
    tubAllLines: 'Alle',
    tubStatusLive: 'Echtzeit',
    tubStatusScheduled: 'Planmäßig',
    tubStatusCancelled: 'Entfällt',
    tubLoadingDepartures: 'Nächste TUB-Abfahrten werden geladen...',
    tubLoadingLines: 'Aktive Linien in Braga werden geladen...',
    tubLoadingTrip: 'Haltestellen der Fahrt werden geladen...',
    tubSearchingStops: 'TUB-Haltestellen werden gesucht...',
    tubNoDepartures: 'Derzeit keine Abfahrten an dieser Haltestelle geplant.',
    tubNoStopsFound: 'Keine TUB-Haltestelle gefunden.',
    tubNoLinesFound: 'Keine aktive Linie für diesen Filter gefunden.',
    tubNoItinerary: 'Detaillierter Fahrtverlauf für diese Fahrt nicht verfügbar.',
    tubSearchResultsTitle: 'Gefundene Haltestellen',
    tubNearbyResultsTitle: 'Nächstgelegene Haltestellen',
    tubActiveLinesCount: '{count} Linien derzeit unterwegs',
    tubActiveTripsLabel: '{n} aktive Fahrten',
    tubBackToLines: 'Zurück zu den Linien',
    tubViewStopHint: 'Abfahrten dieser Haltestelle anzeigen',
    tubGeoLocating: 'Haltestellen in Ihrer Nähe werden gesucht...',
    tubGeoUnavailable: 'Standortbestimmung wird von diesem Browser nicht unterstützt.',
    tubGeoDenied: 'Standortzugriff verweigert. Nutzen Sie die Haltestellensuche.',
    tubGeoOutsideBraga: 'Ihr Standort liegt außerhalb von Braga. Wählen Sie eine Haltestelle oben.',
    tubOfflineError: 'Keine Internetverbindung. Verbinden Sie sich für Echtzeit-Fahrpläne.',
    tubErrorFetch: 'TUB-Fahrpläne konnten gerade nicht geladen werden. Bitte erneut versuchen.',
    tubTabPlanner: 'Ziel',
    tubSpotBragaParque: 'Braga Parque',
    tubPlanFromLabel: 'Start',
    tubPlanToLabel: 'Ziel',
    tubPlanFromPlaceholder: 'Wo starten Sie? (z. B. Av. Central, Bahnhof)...',
    tubPlanToPlaceholder: 'Wohin möchten Sie? (z. B. Bom Jesus, Braga Parque)...',
    tubPlanGpsAria: 'Aktuellen GPS-Standort als Start verwenden',
    tubPlanSwapAria: 'Start und Ziel tauschen',
    tubPlanSubmitBtn: 'Passenden Bus anzeigen',
    tubPlanQuickLabel: 'Beliebte Ziele in Braga:',
    tubPlanMyLocation: 'Mein Standort (GPS)',
    tubPlanStopBadge: 'TUB-Haltestelle',
    tubPlanEmptyHint: 'Wählen Sie ein Ziel oben (oder ein Schnellziel), um den passenden TUB-Bus anzuzeigen.',
    tubPlanSearching: 'Beste TUB-Busverbindung wird berechnet...',
    tubPlanPickBoth: 'Bitte Start und Ziel in Braga angeben.',
    tubPlanSamePlace: 'Start und Ziel sind identisch. Bitte ein anderes Ziel wählen.',
    tubPlanNoPlaces: 'Kein passender Ort oder Halt in Braga gefunden.',
    tubPlanNoRoutes: 'Aktuell keine TUB-Verbindung für diese Strecke verfügbar.',
    tubPlanWalkOnly: 'Dieses Ziel ist gut zu Fuß erreichbar: ca. {min} Min. ({dist}), kein Bus nötig.',
    tubPlanWalkOption: 'Auch zu Fuß erreichbar in ca. {min} Min. ({dist}).',
    tubPlanTakeBusLabel: 'Bus nehmen',
    tubPlanTakeBusesLabel: 'Busse nehmen',
    tubPlanDirect: 'Direkt',
    tubPlanOneTransfer: '1 Umstieg',
    tubPlanTransfers: '{n} Umstiege',
    tubPlanWalkStepDist: '{min} Min. ({dist}) zu Fuß bis {to}',
    tubPlanWalkStep: '{min} Min. zu Fuß bis {to}',
    tubPlanDestinationWord: 'zum Ziel',
    tubPlanBusLinePrefix: 'Linie',
    tubPlanStopsCount: '{n} Halte',
    tubPlanViewBoardingStop: 'Haltestelle',
    tubPlanShowStops: 'Halte ({n})',
    tubFavoritesLabel: 'Favorisierte Haltestellen',
    tubFavAdd: 'Merken',
    tubFavAdded: 'Gemerkt',
    tubFavAddAria: '{name} zu Favoriten hinzufügen',
    tubFavRemoveAria: '{name} aus Favoriten entfernen',

    // Integrated Car Parking View
    parkingModalTitle: 'Parken in Braga',
    parkingModalSubtitle: 'Zeiten, Tarife, Parkhäuser und mobile Zahlungs-Apps auf einen Blick.',
    parkingBackToCity: 'Zurück zu In der Stadt',
    parkingHolidayBanner: 'Heute kostenloses Straßenparken!',
    parkingSurfaceTitle: 'Straßenparken (Oberfläche)',
    parkingSurfaceNote: 'Kostenpflichtig werktags (09:00 – 19:00) und samstags (09:00 – 13:00). Kostenlos an Sonn- und Feiertagen.',
    parkingUndergroundTitle: 'Tiefgaragen',
    parkingUndergroundNote: '24 Stunden kostenpflichtig.',
    parkingParksGroupTitle: 'Parkplätze in Braga',
    parkingParksGroupHint: 'Tiefgaragen und Straßenparkzonen',
    parkingUndergroundLabel: 'Tiefgaragen',
    parkingUndergroundSub: 'Tiefgaragen in Google Maps finden',
    parkingSurfaceLabel: 'Straßenparken (EUB)',
    parkingSurfaceSub: 'Zonen, Karten und offizielle EUB-Infos',
    parkingAppsGroupTitle: 'Zahlungs-Apps',
    parkingAppsGroupHint: 'Parkgebühren bequem per Smartphone zahlen',
    parkingIparqueAppLabel: 'iParque (App)',
    parkingIparqueAppSub: 'Mobiles Bezahlen für Straßenparkplätze',
    parkingViaverdeAppLabel: 'Via Verde (App)',
    parkingViaverdeAppSub: 'Parkvorgang starten, verlängern oder stoppen',
    parkingEasyparkAppLabel: 'EasyPark (App)',
    parkingEasyparkAppSub: 'Internationale App zum mobilen Parken',

    // Home Quick Shortcuts & Global Search
    homeQuickTitle: 'Direktzugriff',
    quickTubLabel: 'Nächster TUB-Bus',
    quickTubSub: 'Echtzeit-Abfahrten & Routen',
    quickBomJesusLabel: 'Bom Jesus & Sameiro',
    quickBomJesusSub: 'Linien 2 & 88 live + Seilbahn',
    quickParkingLabel: 'Jetzt parken',
    quickParkingSub: 'Zeiten, Tarife & Apps',
    quickAirportLabel: 'Flughafen OPO ↔ Braga',
    quickAirportSub: 'GetBus, Zug & Auto im Vergleich',
    homeSearchPlaceholder: 'Alles durchsuchen: Bom Jesus, Flughafen, Maut, Parken, TUB...',
    homeSearchAriaLabel: 'Alle Mobilitätsdienste in Braga durchsuchen',
    homeSearchEmpty: 'Kein passender Dienst gefunden. Versuchen Sie z. B. „Bom Jesus“, „Maut“ oder „Parken“.',
    homeSearchGroupArrive: 'Anreise nach Braga',
    homeSearchGroupAround: 'In der Stadt',
    homeSearchOpenView: 'In der App öffnen',

    // Sanctuaries Live Departures (Line 2 & Line 88)
    sanctuariesLiveTitle: 'Nächste TUB-Abfahrten ab Av. Central',
    sanctuariesLiveFrom: 'Haltestelle: Central I (Av. Central)',
    sanctuariesLiveLoading: 'Nächste Abfahrten der Linien 2 & 88 werden geladen...',
    sanctuariesLiveNone: 'Derzeit keine Abfahrten geplant',
    sanctuariesLiveError: 'Echtzeitdaten vorübergehend nicht verfügbar.',
    sanctuariesLiveOpenTub: 'Alle TUB-Zeiten ansehen',
    sanctuariesLine2Dest: 'Bom Jesus (Standseilbahn)',
    sanctuariesLine88Dest: 'Santuário do Sameiro',
    sanctuariesRefreshAria: 'Abfahrten nach Bom Jesus & Sameiro aktualisieren',

    // Airport OPO <-> Braga Comparator
    airportCompareTitle: 'Flughafen Porto (OPO) ↔ Braga im Überblick',
    airportCompareHint: 'Vergleich der 3 schnellsten Optionen',
    airportGetbusTitle: 'GetBus Direkt',
    airportGetbusTime: '~50 Min.',
    airportGetbusDesc: 'Direktbus vom Terminal bis zum Busbahnhof Braga (CCTB).',
    airportTrainTitle: 'Metro + Zug CP',
    airportTrainTime: '~1h30',
    airportTrainDesc: 'Metro Linie E bis Campanhã + direkter CP-Vorortzug.',
    airportCarTitle: 'Auto / Taxi (A3)',
    airportCarTime: '~45 Min.',
    airportCarDesc: 'Direkte Anfahrt über die Autobahn A3 (ca. 55 km).'
  },

  it: {
    pageTitle: 'Mobilità a Braga — Visit Braga',
    metaDescription: 'Pianifica il tuo viaggio a Braga e spostati facilmente in città: treni, autobus, pedaggi, aeroporto di Porto, bus urbani (TUB), taxi, parcheggi, camper e Bom Jesus.',
    title: 'Mobilità a Braga',
    description: 'Pianifica il tuo viaggio e spostati in città:',
    quickGuideBtn: 'Guida Rapida',
    pwaInstallBtn: 'Installa App',
    offlineBannerText: 'Modalità offline — Guida rapida, linee e contatti disponibili.',
    btnArrive: 'Viaggiare verso Braga',
    btnArriveSub: 'Treni, autobus, auto, traffico live e aeroporto',
    btnAround: 'In Città',
    btnAroundSub: 'Bus TUB, punti GPS, Bom Jesus, a piedi e parcheggi',
    tabArrive: 'Viaggiare verso Braga',
    tabAround: 'In Città',
    labelBack: 'Home',
    brandHomeAria: 'Torna alla schermata iniziale — Visit Braga',
    searchPlaceholder: 'Cerca: pedaggi, aeroporto, Bom Jesus, camper...',
    searchAriaLabel: 'Cerca servizi di mobilità',
    searchClearAria: 'Cancella ricerca',
    searchEmptyText: 'Nessun servizio trovato in questa sezione.',
    searchSwitchBtn: "Vedi risultati nell'altra sezione",
    langAriaLabel: 'Cambia lingua',
    externalLinkTitle: 'Si apre in una nuova scheda',

    // Headings
    trainHeading: "<i class='fas fa-train' aria-hidden='true'></i> Treni e Pianificatore",
    busHeading: "<i class='fas fa-bus' aria-hidden='true'></i> Autobus",
    tollsHeading: "<i class='fas fa-road' aria-hidden='true'></i> Auto e Traffico",
    planeHeading: "<i class='fas fa-plane-departure' aria-hidden='true'></i> Aereo",
    rentacarHeading: "<i class='fas fa-car' aria-hidden='true'></i> Noleggio Auto",
    carpoolHeading: "<i class='fas fa-car-side' aria-hidden='true'></i> Viaggi Condivisi",
    tubLiveHeading: "<i class='fas fa-clock' aria-hidden='true'></i> Orari TUB in Tempo Reale",
    urbanHeading: "<i class='fas fa-city' aria-hidden='true'></i> Trasporto Pubblico",
    keySpotsHeading: "<i class='fas fa-location-crosshairs' aria-hidden='true'></i> Punti Chiave (GPS)",
    sanctuariesHeading: "<i class='fas fa-mountain' aria-hidden='true'></i> Bom Jesus e Sameiro",
    softMobilityHeading: "<i class='fas fa-person-walking' aria-hidden='true'></i> A Piedi e Bici",
    taxisHeading: "<i class='fas fa-taxi' aria-hidden='true'></i> Taxi e App NCC",
    parkingHeading: "<i class='fas fa-square-parking' aria-hidden='true'></i> Parcheggi e Camper",
    evHeading: "<i class='fas fa-charging-station' aria-hidden='true'></i> Colonnine di Ricarica",
    fuelHeading: "<i class='fas fa-gas-pump' aria-hidden='true'></i> Stazioni di Servizio",

    // Contextual tips
    tipCar: 'Raggiungi Braga tramite le autostrade A3 (Porto/Valença) e A11 (Guimarães/Barcelos). Consulta la sezione Pedaggi e Pagamenti qui sotto prima di partire.',
    tollsGuideHeading: "<i class='fa-solid fa-credit-card' aria-hidden='true'></i> Pedaggi e Pagamenti",
    tollsGuideIntro: 'Se guidi in Portogallo incontrerai due tipi di autostrade:',
    tollsManualTitle: '1) Pedaggi Manuali',
    tollsManualDesc: 'Sono i caselli tradizionali dove fermarsi e pagare in contanti o con carta bancaria. Scegli sempre le corsie segnalate per il pagamento. Senza dispositivo «Via Verde», segui sempre la corsia con sbarra in uscita.',
    tollsManualLaneOk: 'Corsie con sbarra / Pagamento (contanti o carta)',
    tollsManualLaneWarn: 'Corsia verde «V» riservata a Via Verde',
    tollsElectronicTitle: '2) Pedaggi Elettronici (ex-SCUT)',
    tollsElectronicIntroHtml: 'Qui non ci sono caselli, ma portali che rilevano automaticamente la targa del veicolo. Consulta la <a href="https://infraestruturas.maps.arcgis.com/apps/webappviewer/index.html?id=b2fe6aea0090417a9eb5a35799baae8e" target="_blank" rel="noopener noreferrer">mappa delle autostrade con pedaggio elettronico qui</a>. Il pagamento va effettuato in modalità elettronica o anticipata. Per veicoli stranieri esistono varie opzioni:',
    tollsEasytollDescHtml: 'Associa la targa dell’auto alla tua carta bancaria. Puoi aderire online prima del viaggio o all’ingresso in Portogallo tramite <a href="https://www.portugaltolls.com/" target="_blank" rel="noopener noreferrer">Portugal Tolls</a> presso i punti EasyToll di frontiera (di solito nella prima area di servizio). Consulta i punti EasyToll <a href="https://www.portugaltolls.com/sites/default/files/2026-02/Mapas_Geral_2026_1.pdf" target="_blank" rel="noopener noreferrer">su questa mappa</a>.',
    tollsTollcardDescHtml: 'Carta prepagata acquistabile online (<a href="https://www.tollcard.pt/" target="_blank" rel="noopener noreferrer">tollcard.pt</a>), nelle stazioni di servizio o negli uffici postali CTT. Si attiva via SMS associando il credito alla targa. Verifica il saldo disponibile <a href="https://www.tollcard.pt/fapes/app/consultarsaldo.jsf" target="_blank" rel="noopener noreferrer">a questo link</a> inserendo targa e codice di attivazione.',
    tollsViaverdeDescHtml: 'Se utilizzi già <a href="https://www.viaverde.pt/" target="_blank" rel="noopener noreferrer">Via Verde</a> (Portogallo), Via T (Spagna) o Télépéage (Francia), puoi circolare senza pensieri. Ai caselli manuali usa le corsie «Via Verde» e ai portali elettronici l’addebito è automatico.',
    tollsScutSignCaption: 'Prima di un portale di pedaggio elettronico (ex-SCUT) troverai questo segnale.',
    tollsTipsTitle: '3) Consigli Importanti',
    tollsTipsViaverdeHtml: 'Non utilizzare le corsie «Via Verde» senza dispositivo dedicato. In caso di passaggio accidentale, puoi regolarizzare il pedaggio senza sanzione entro 15 giorni presso Via Verde, poste CTT o su <a href="https://www.pagamentodeportagens.pt/" target="_blank" rel="noopener noreferrer">pagamentodeportagens.pt</a>.',
    tollsViaverdeSignCaption: 'Le corsie esclusive «Via Verde» sono contrassegnate da questo simbolo verde «V».',
    tollsTipsReceipt: 'Conserva sempre la ricevuta di adesione a EasyToll o di ricarica della TollCard.',
    tollsTipsClosing: 'Con una qualsiasi di queste opzioni, raggiungere Braga e girare il Portogallo sarà semplice e comodo.',
    subgroupTollsLinks: 'Registrazione e Pagamenti Online',
    subgroupTollsLinksHint: 'Portali ufficiali per veicoli nazionali ed esteri',
    tipPlane: "L'Aeroporto di Porto (OPO) dista circa 45 min da Braga, con navetta diretta (GetBus) o collegamento ferroviario (CP).",
    tipSanctuaries: 'La Linea 2 TUB collega il centro alla Funicolare di Bom Jesus; la Linea 88 prosegue fino al Santuario di Sameiro.',
    tipWalking: 'Il centro storico di Braga è in gran parte pedonale: la stazione CP dista ~10 min e il terminal autobus ~8 min a piedi.',

    // Card titles
    cp: 'CP - Treni',
    rome2rio: 'Rome2Rio (Pianificatore)',
    cctb: 'Terminal Autobus',
    re: 'Rede Expressos',
    flix: 'FlixBus',
    get: 'GetBus (Aeroporto)',
    cavado: 'Cávado Mobilidade',
    ave: 'AVE Mobilidade',
    tolls: 'PT Tolls / EasyToll',
    tollcard: 'TollCard',
    viaverde: 'Via Verde Go Toll',
    tollsFines: 'Pedaggi da Pagare',
    directionsBraga: 'Indicazioni per Braga',
    wazeTraffic: 'Waze (Traffico a Braga)',
    ana: 'Aeroporto di Porto',
    skyscanner: 'Skyscanner',
    googleFlights: 'Google Flights',
    rentalcars: 'Rentalcars',
    kayak: 'Kayak (Auto)',
    blablacar: 'BlaBlaCar',
    tub: 'TUB (Bus Urbani)',
    tubMap: 'TUB — Mappa Interattiva',
    moovit: 'Moovit (Braga)',
    spotTouristOffice: 'Ufficio del Turismo',
    spotTrainStation: 'Stazione Ferroviaria (CP)',
    spotBusTerminal: 'Terminal Autobus (CCTB)',
    spotHistoricCenter: 'Centro Storico / Cattedrale',
    bomJesusElevator: 'Funicolare di Bom Jesus',
    bomJesusTransit: 'Bus per Bom Jesus',
    sameiroTransit: 'Bus per il Sameiro',
    walkingMap: 'Centro Storico a Piedi',
    cyclingNetwork: 'Rete Ciclabile di Braga',
    subgroupTaxis: 'Taxi',
    subgroupTaxisHint: 'Chiamata diretta o sito ufficiale',
    subgroupTvde: 'Servizi App (TVDE)',
    subgroupTvdeHint: 'Corse prenotabili tramite app mobile',
    subgroupParkingGeneral: 'Parcheggi e Camper',
    subgroupParkingMeters: 'Parchimetri su Strada',
    subgroupParkingMetersHint: 'Pagamento al parchimetro o via app',
    bragataxis: 'Braga Táxis',
    economicotaxis: 'Eco-Nómico Táxis',
    taxi24: 'Taxi24',
    taxibraga: 'TaxiBraga',
    taxisandique: 'Táxis Andique',
    bolt: 'Bolt',
    pop: 'POP',
    uber: 'Uber',
    parkingCar: 'Parcheggio (Auto)',
    parkingBike: 'Parcheggio (Bici)',
    park4night: 'Camper (Park4Night)',
    parkingMetersDesc: 'I visitatori possono pagare la sosta direttamente ai parchimetri o ancora più comodamente tramite app mobili come Via Verde Estacionar, iParque Driver o EasyPark, avviando, prolungando o terminando la sosta dal telefono.',
    parkingRatesTitle: 'Tariffe dei parchimetri',
    rate15minLabel: '15 minuti',
    rate1hLabel: '1 ora',
    rate2hLabel: '2 ore',
    viaverdeEstacionar: 'Via Verde Estacionar',
    iparqueDriver: 'iParque Driver',
    mobie: 'Rede Mobi.e',
    electromaps: 'Electromaps',
    tesla: 'Tesla',
    plugshare: 'PlugShare',
    chargemap: 'Charge Map',
    opencharge: 'Open Charge',
    dgeg: 'DGEG (Carburante)',
    maisgasolina: 'Mais Gasolina',
    googleGas: 'Google Maps (Braga)',

    // Card subtitles
    subCp: 'Treni urbani (Porto) e Alfa Pendular',
    subRome2rio: 'Combinare volo, treno e bus per Braga',
    subCctb: 'Stazione centrale autobus di Braga',
    subRe: 'Rete nazionale di autobus a lunga percorrenza',
    subFlix: 'Tratte nazionali ed europee',
    subGet: 'Navetta diretta Aeroporto di Porto ↔ Braga',
    subCavado: 'Autobus regionali dell’area del Cávado',
    subAve: 'Autobus regionali dell’area dell’Ave',
    subTolls: 'Guida e adesione ai pedaggi elettronici',
    subTollcard: 'Carta prepagata e controllo saldo',
    subViaverde: 'Pagamento pedaggi per visitatori',
    subTollsFines: 'Controllo e pagamento entro 15 giorni',
    subDirectionsBraga: 'Percorso in auto su Google Maps',
    subWazeTraffic: 'Condizioni del traffico e avvisi live',
    subAna: 'Info voli e collegamenti aeroporto (OPO)',
    subSkyscanner: 'Confronta voli per Porto',
    subGoogleFlights: 'Ricerca tariffe e orari dei voli',
    subRentalcars: 'Confronta autonoleggi',
    subKayak: 'Ricerca auto a noleggio in Portogallo',
    subBlablacar: 'Viaggi condivisi tra città',
    subTub: 'Rete municipale di autobus urbani di Braga',
    subTubMap: 'Mappa di linee, fermate e bus in diretta',
    subMoovit: 'Pianificatore multimodale bus e treni',
    subSpotTouristOffice: 'Av. da Liberdade · Percorso GPS a piedi',
    subSpotTrainStation: '~10 min a piedi dal centro · Percorso GPS',
    subSpotBusTerminal: '~8 min a piedi dal centro · Percorso GPS',
    subSpotHistoricCenter: 'Zona pedonale · Percorso GPS a piedi',
    subBomJesusElevator: 'Storica funicolare azionata ad acqua',
    subBomJesusTransit: 'TUB Linea 2 · Percorsi in tempo reale',
    subSameiroTransit: 'TUB Linea 88 · Percorsi in tempo reale',
    subWalkingMap: 'Percorso a piedi verso Praça da República',
    subCyclingNetwork: 'Piste ciclabili e punti di supporto bici',
    subBragataxis: 'Centrale taxi 24h · bragataxis.pt',
    subEconomicotaxis: 'Taxi e transfer · economicotaxis.pt',
    subTaxi24: 'Servizio taxi 24h · Facebook',
    subTaxibraga: 'Taxi locali a Braga · taxibraga.pt',
    subTaxisandique: 'Taxi e transfer · taxisbraga.pt',
    subBolt: 'Corse tramite app · bolt.eu',
    subPop: 'Piattaforma portoghese via app · vaidepop.pt',
    subUber: 'Corse tramite app · uber.com',
    subParkingCar: 'Parcheggi, orari, tariffe e app di pagamento',
    subParkingBike: 'Mappa parcheggi per biciclette',
    subPark4night: 'Aree di sosta e servizi camper a Braga',
    subViaverdeEstacionar: 'Avvia, prolunga o termina la sosta in app',
    subIparqueDriver: 'Pagamento mobile parchimetri a Braga',
    subMobie: 'Rete pubblica nazionale di ricarica EV',
    subElectromaps: 'Mappa colonnine e disponibilità live',
    subTesla: 'Tesla Supercharger e colonnine Tesla',
    subPlugshare: 'Mappa globale della community EV',
    subChargemap: 'Pianificatore di percorsi elettrici',
    subOpencharge: 'Directory aperta dei punti di ricarica',
    subDgeg: 'Comparatore ufficiale prezzi carburante',
    subMaisgasolina: 'Distributori e prezzi aggiornati',
    subGoogleGas: 'Distributori più vicini a Braga',

    // Quick Mobility Guide Modal
    guideModalTitle: 'Guida Rapida alla Mobilità a Braga',
    guideModalClose: 'Chiudi Guida',
    guideBodyHtml: `
      <h3><i class="fa-solid fa-plane-arrival" aria-hidden="true"></i> Aeroporto di Porto (OPO) ↔ Braga</h3>
      <ul>
        <li><strong>Opzione più veloce (Diretto ~50 min):</strong> Navetta <strong>GetBus</strong> diretta dall'Aeroporto al Terminal Autobus di Braga (CCTB).</li>
        <li><strong>Opzione treno (~1h30):</strong> Prendi la Metro do Porto (Linea E — Viola) fino a <em>Campanhã</em> e poi il treno <strong>CP Urbano</strong> diretto a Braga.</li>
      </ul>

      <h3><i class="fa-solid fa-bus-simple" aria-hidden="true"></i> Come usare i Bus Urbani (TUB)</h3>
      <ul>
        <li><strong>Biglietti:</strong> Acquista il biglietto singolo a bordo dall’autista oppure ricarica una tessera presso i punti vendita TUB.</li>
        <li><strong>Santuari:</strong> La <strong>Linea 2</strong> porta alla Funicolare di Bom Jesus; la <strong>Linea 88</strong> sale al Santuario di Sameiro.</li>
      </ul>

      <h3><i class="fa-solid fa-person-walking" aria-hidden="true"></i> Centro Storico Pedonale</h3>
      <ul>
        <li><strong>Stazione Treni (CP) → Centro:</strong> ~10 minuti a piedi.</li>
        <li><strong>Terminal Autobus (CCTB) → Centro:</strong> ~8 minuti a piedi.</li>
        <li><strong>Ufficio Turismo → Cattedrale (Sé):</strong> ~5 minuti a piedi.</li>
      </ul>

      <h3><i class="fa-solid fa-road" aria-hidden="true"></i> Guida e Pedaggi</h3>
      <p>Le autostrade A3 e A11 combinano pedaggi manuali ed elettronici. Con targa straniera associa la carta bancaria alla targa (PT Tolls / Via Verde Visitors).</p>

      <h3><i class="fa-solid fa-phone" aria-hidden="true"></i> Contatti Utili (Disponibili Offline)</h3>
      <ul>
        <li><strong>Ufficio del Turismo di Braga:</strong> <a href="tel:+351253262550">+351 253 262 550</a> (Av. da Liberdade, nº 1)</li>
        <li><strong>Emergenza Europea:</strong> <a href="tel:112">112</a></li>
      </ul>
    `,

    // iOS Install Modal
    iosModalTitle: 'Installa su iPhone / iPad',
    iosModalClose: 'Ho capito',
    iosModalBodyHtml: `
      <p>Aggiungi <strong>Mobilità a Braga</strong> alla schermata Home per accedere subito e consultare offline la Guida Rapida e i contatti:</p>
      <ul>
        <li><strong>1.</strong> Tocca <strong>Condividi</strong> <i class="fa-solid fa-arrow-up-from-bracket" aria-hidden="true"></i> nella barra di Safari.</li>
        <li><strong>2.</strong> Scorri e seleziona <strong>Aggiungi alla schermata Home</strong>.</li>
        <li><strong>3.</strong> Conferma toccando <strong>Aggiungi</strong>.</li>
      </ul>
    `,

    // Footer & Privacy Modal
    footerCopyright: '© 2026 Ufficio del Turismo - DAET | CM Braga',
    footerContacts: 'CONTATTI',
    footerAddress: 'Ufficio del Turismo di Braga | Avenida da Liberdade, nº 1 - 4710-305 Braga',
    footerPrivacy: 'Informativa sulla Privacy',
    modalTitle: 'Note Legali e Informativa sulla Privacy',
    modalClose: 'Ho capito e Chiudi',
    privacyBodyHtml: `
      <h3><i class="fa-solid fa-landmark" aria-hidden="true"></i> 1. Titolarità e Identificazione</h3>
      <p>Questo portale digitale di informazione turistica e mobilità è gestito dal Comune di Braga (NIF 506 901 495), Praça do Município, 4700-435 Braga, tramite la Divisione Turismo (DAET) e l'Ufficio del Turismo in Avenida da Liberdade, nº 1, 4710-305 Braga.</p>

      <h3><i class="fa-solid fa-copyright" aria-hidden="true"></i> 2. Proprietà Intellettuale</h3>
      <p>Tutti i contenuti presenti — testi, immagini, mappe, marchi («Visit Braga»), loghi ed elementi grafici — sono protetti dalle leggi sul diritto d'autore.</p>
      <p>La consultazione è consentita esclusivamente per scopi personali, educativi o turistici non commerciali.</p>

      <h3><i class="fa-solid fa-user-shield" aria-hidden="true"></i> 3. Trattamento dei Dati Personali (GDPR)</h3>
      <p>Il Comune di Braga garantisce il pieno rispetto del Regolamento UE 2016/679 (GDPR):</p>
      <ul>
        <li><strong>Minimizzazione:</strong> Il portale è puramente informativo, non richiede registrazione e non raccoglie dati personali direttamente identificativi.</li>
        <li><strong>Dati Tecnici:</strong> I log tecnici di accesso sono trattati esclusivamente per garantire sicurezza e continuità del servizio.</li>
        <li><strong>Sicurezza:</strong> Non cediamo né vendiamo dati a terzi per scopi pubblicitari.</li>
      </ul>

      <h3><i class="fa-solid fa-cookie-bite" aria-hidden="true"></i> 4. Archiviazione Locale e Cookie</h3>
      <p>Utilizziamo solo archiviazione locale strettamente necessaria (LocalStorage e cache offline PWA) per ricordare la lingua scelta, le fermate preferite e la guida offline, senza cookie di tracciamento.</p>

      <h3><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> 5. Diritti dell'Interessato</h3>
      <p>Hai diritto di accesso, rettifica, opposizione e cancellazione dei dati, nonché di reclamo presso l'autorità portoghese CNPD (<a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>).</p>

      <h3><i class="fa-solid fa-address-card" aria-hidden="true"></i> 6. Contatti Ufficiali e DPO</h3>
      <ul>
        <li><strong>Responsabile Protezione Dati (DPO):</strong> <a href="mailto:dpo@cm-braga.pt">dpo@cm-braga.pt</a></li>
        <li><strong>Ufficio del Turismo di Braga:</strong> Av. da Liberdade, nº 1, 4710-305 Braga | Tel: +351 253 262 550 | <a href="mailto:turismo@cm-braga.pt">turismo@cm-braga.pt</a></li>
        <li><strong>Comune di Braga:</strong> Praça do Município, 4700-435 Braga | Tel: +351 253 616 060 | <a href="mailto:municipe@cm-braga.pt">municipe@cm-braga.pt</a></li>
      </ul>
      <p>Note legali complete: <a href="https://cm-braga.pt/pt/0107/avisos-legais" target="_blank" rel="noopener noreferrer">cm-braga.pt/pt/0107/avisos-legais</a></p>
    `,

    // Real-Time TUB Urban Bus Schedules
    tubLiveCardTitle: 'Orari TUB in Tempo Reale',
    tubLiveCardSub: 'Prossime partenze per fermata, GPS e linee attive',
    tubHomeBannerTitle: 'Orari TUB in Tempo Reale',
    tubHomeBannerSub: 'Prossimi bus per fermata, GPS o linea attiva a Braga',
    tubModalTitle: 'Orari TUB in Tempo Reale',
    tubModalClose: 'Chiudi',
    tubTabStops: 'Per Fermata',
    tubTabLines: 'Linee Attive',
    tubStopSearchPlaceholder: 'Cerca fermata TUB (es: Central, Bom Jesus, Stazione)...',
    tubLineSearchPlaceholder: 'Filtra linea (es: 2, 88, 24, Bom Jesus)...',
    tubNearbyBtn: 'Vicino a me',
    tubRefreshAria: 'Aggiorna orari TUB',
    tubStopGpsLabel: 'Percorso GPS',
    tubSourceNote: 'API Mobilità · TUB Braga · Aggiornamento 30s',
    tubOpenMapBtn: 'Mappa TUB',
    tubSpotCentral: 'Av. Central I',
    tubSpotCentral3: 'Av. Central III',
    tubSpotTrain: 'Stazione CP',
    tubSpotBusTerminal: 'Terminal Bus',
    tubSpotBomJesus: 'Bom Jesus',
    tubSpotSameiro: 'Sameiro',
    tubSpotUminho: 'U. Minho',
    tubSpotHospital: 'Ospedale',
    tubNow: 'Ora',
    tubInMinutes: 'tra {min} min',
    tubAllLines: 'Tutte',
    tubStatusLive: 'In tempo reale',
    tubStatusScheduled: 'Previsto',
    tubStatusCancelled: 'Soppresso',
    tubLoadingDepartures: 'Caricamento prossime partenze TUB...',
    tubLoadingLines: 'Caricamento linee attive a Braga...',
    tubLoadingTrip: 'Caricamento fermate del percorso...',
    tubSearchingStops: 'Ricerca fermate TUB...',
    tubNoDepartures: 'Nessuna partenza prevista al momento per questa fermata.',
    tubNoStopsFound: 'Nessuna fermata TUB trovata.',
    tubNoLinesFound: 'Nessuna linea attiva trovata con questo filtro.',
    tubNoItinerary: 'Percorso dettagliato non disponibile per questa corsa.',
    tubSearchResultsTitle: 'Fermate trovate',
    tubNearbyResultsTitle: 'Fermate più vicine a te',
    tubActiveLinesCount: '{count} linee in circolazione ora',
    tubActiveTripsLabel: '{n} corse attive',
    tubBackToLines: 'Torna alle linee',
    tubViewStopHint: 'Vedi partenze di questa fermata',
    tubGeoLocating: 'Ricerca fermate TUB nelle vicinanze...',
    tubGeoUnavailable: 'Geolocalizzazione non supportata da questo browser.',
    tubGeoDenied: 'Permesso posizione negato. Usa la ricerca fermate.',
    tubGeoOutsideBraga: 'La tua posizione è fuori Braga. Scegli una fermata sopra.',
    tubOfflineError: 'Nessuna connessione internet. Connettiti per gli orari in tempo reale.',
    tubErrorFetch: 'Impossibile caricare gli orari TUB al momento. Riprova.',
    tubTabPlanner: 'Destinazione',
    tubSpotBragaParque: 'Braga Parque',
    tubPlanFromLabel: 'Partenza',
    tubPlanToLabel: 'Destinazione',
    tubPlanFromPlaceholder: 'Da dove parti? (es: Av. Central, Stazione CP)...',
    tubPlanToPlaceholder: 'Dove vai? (es: Bom Jesus, Braga Parque, Ospedale)...',
    tubPlanGpsAria: 'Usa la mia posizione GPS come partenza',
    tubPlanSwapAria: 'Inverti partenza e destinazione',
    tubPlanSubmitBtn: 'Vedi quale autobus prendere',
    tubPlanQuickLabel: 'Destinazioni frequenti a Braga:',
    tubPlanMyLocation: 'La mia posizione (GPS)',
    tubPlanStopBadge: 'Fermata TUB',
    tubPlanEmptyHint: 'Scegli una destinazione sopra (o tocca una destinazione rapida) per vedere quale bus TUB prendere.',
    tubPlanSearching: 'Calcolo del miglior autobus TUB...',
    tubPlanPickBoth: 'Indica una partenza e una destinazione a Braga.',
    tubPlanSamePlace: 'Partenza e destinazione coincidono. Scegli una destinazione diversa.',
    tubPlanNoPlaces: 'Nessun luogo o fermata trovata a Braga.',
    tubPlanNoRoutes: 'Nessun collegamento TUB disponibile al momento per questo tragitto.',
    tubPlanWalkOnly: 'Destinazione vicina a piedi: circa {min} min ({dist}), senza autobus.',
    tubPlanWalkOption: 'Raggiungibile anche a piedi in circa {min} min ({dist}).',
    tubPlanTakeBusLabel: 'Prendi autobus',
    tubPlanTakeBusesLabel: 'Prendi autobus',
    tubPlanDirect: 'Diretto',
    tubPlanOneTransfer: '1 cambio',
    tubPlanTransfers: '{n} cambi',
    tubPlanWalkStepDist: 'Cammina {min} min ({dist}) fino a {to}',
    tubPlanWalkStep: 'Cammina {min} min fino a {to}',
    tubPlanDestinationWord: 'destinazione',
    tubPlanBusLinePrefix: 'Linea',
    tubPlanStopsCount: '{n} fermate',
    tubPlanViewBoardingStop: 'Vedi fermata',
    tubPlanShowStops: 'Fermate ({n})',
    tubFavoritesLabel: 'Fermate Preferite',
    tubFavAdd: 'Salva',
    tubFavAdded: 'Salvata',
    tubFavAddAria: 'Salva {name} tra le fermate preferite',
    tubFavRemoveAria: 'Rimuovi {name} dalle fermate preferite',

    // Integrated Car Parking View
    parkingModalTitle: 'Parcheggio a Braga',
    parkingModalSubtitle: 'Orari, tariffe, parcheggi e app di pagamento in un unico posto.',
    parkingBackToCity: 'Torna a In Città',
    parkingHolidayBanner: 'Parcheggio in Superficie Gratuito Oggi!',
    parkingSurfaceTitle: 'Parcheggio in superficie',
    parkingSurfaceNote: 'A pagamento nei giorni feriali (09:00 – 19:00) e il sabato (09:00 – 13:00). Gratuito domenica e festivi.',
    parkingUndergroundTitle: 'Parcheggio sotterraneo',
    parkingUndergroundNote: 'A pagamento 24 ore su 24.',
    parkingParksGroupTitle: 'Parcheggi a Braga',
    parkingParksGroupHint: 'Sotterranei e aree in superficie',
    parkingUndergroundLabel: 'Parcheggio Sotterraneo',
    parkingUndergroundSub: 'Trova parcheggi sotterranei su Google Maps',
    parkingSurfaceLabel: 'Parcheggio in Superficie (EUB)',
    parkingSurfaceSub: 'Zone, mappe e info ufficiali EUB Braga',
    parkingAppsGroupTitle: 'App di Pagamento',
    parkingAppsGroupHint: 'Paga la sosta direttamente dallo smartphone',
    parkingIparqueAppLabel: 'iParque (App)',
    parkingIparqueAppSub: 'Pagamento mobile della sosta in superficie',
    parkingViaverdeAppLabel: 'Via Verde (App)',
    parkingViaverdeAppSub: 'Avvia, prolunga o termina la sosta',
    parkingEasyparkAppLabel: 'EasyPark (App)',
    parkingEasyparkAppSub: 'App internazionale per pagare il parcheggio',

    // Home Quick Shortcuts & Global Search
    homeQuickTitle: 'Accesso rapido',
    quickTubLabel: 'Prossimo Bus TUB',
    quickTubSub: 'Partenze live e percorsi',
    quickBomJesusLabel: 'Bom Jesus e Sameiro',
    quickBomJesusSub: 'Linee 2 e 88 live + funicolare',
    quickParkingLabel: 'Parcheggiare ora',
    quickParkingSub: 'Orari, tariffe e app',
    quickAirportLabel: 'Aeroporto OPO ↔ Braga',
    quickAirportSub: 'Confronto GetBus, treno e auto',
    homeSearchPlaceholder: 'Cerca ovunque: Bom Jesus, aeroporto, pedaggi, parcheggio, TUB...',
    homeSearchAriaLabel: 'Cerca tutti i servizi di mobilità a Braga',
    homeSearchEmpty: 'Nessun servizio trovato. Prova con «Bom Jesus», «pedaggi» o «parcheggio».',
    homeSearchGroupArrive: 'Viaggiare verso Braga',
    homeSearchGroupAround: 'In Città',
    homeSearchOpenView: "Apri nell'app",

    // Sanctuaries Live Departures (Line 2 & Line 88)
    sanctuariesLiveTitle: 'Prossime partenze TUB da Av. Central',
    sanctuariesLiveFrom: 'Fermata: Central I (Av. Central)',
    sanctuariesLiveLoading: 'Caricamento prossime partenze Linee 2 e 88...',
    sanctuariesLiveNone: 'Nessuna partenza prevista al momento',
    sanctuariesLiveError: 'Dati in tempo reale temporaneamente non disponibili.',
    sanctuariesLiveOpenTub: 'Vedi tutti gli orari TUB',
    sanctuariesLine2Dest: 'Bom Jesus (Funicolare)',
    sanctuariesLine88Dest: 'Santuario di Sameiro',
    sanctuariesRefreshAria: 'Aggiorna partenze per Bom Jesus e Sameiro',

    // Airport OPO <-> Braga Comparator
    airportCompareTitle: 'Aeroporto di Porto (OPO) ↔ Braga',
    airportCompareHint: 'Confronto delle 3 opzioni principali',
    airportGetbusTitle: 'GetBus Diretto',
    airportGetbusTime: '~50 min',
    airportGetbusDesc: "Autobus diretto dal terminal al Terminal di Braga (CCTB).",
    airportTrainTitle: 'Metro + Treno CP',
    airportTrainTime: '~1h30',
    airportTrainDesc: 'Metro Linea E fino a Campanhã + treno urbano CP.',
    airportCarTitle: 'Auto / Taxi (A3)',
    airportCarTime: '~45 min',
    airportCarDesc: 'Collegamento diretto via autostrada A3 (~55 km).'
  }
};
