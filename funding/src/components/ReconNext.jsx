export default function ReconNext() {
  return (
    <div className="space-y-6">

      {/* Hero */}
      <div className="bg-slu-dark text-white rounded-lg p-6">
        <div className="text-xs text-slu-accent uppercase tracking-widest mb-2">
          Uppföljningsprojekt · Rymdstyrelsen · Upp till 24 månader
        </div>
        <h2 className="text-2xl font-bold mb-1">RECON Next</h2>
        <p className="text-slu-accent text-sm mb-3">
          Forskningsdriven skalning av AI-baserat satellitstöd för kommunal miljöförvaltning
        </p>
        <div className="flex flex-wrap gap-4 text-sm mt-4">
          <div className="bg-white/10 rounded px-3 py-2">
            <div className="text-xs text-slu-accent uppercase tracking-wide mb-0.5">Projektvolym</div>
            <div className="font-bold">4,8–5,0 MSEK</div>
          </div>
          <div className="bg-white/10 rounded px-3 py-2">
            <div className="text-xs text-slu-accent uppercase tracking-wide mb-0.5">Projektstart</div>
            <div className="font-bold">27 oktober 2026</div>
          </div>
          <div className="bg-white/10 rounded px-3 py-2">
            <div className="text-xs text-slu-accent uppercase tracking-wide mb-0.5">Projektägare</div>
            <div className="font-bold">SLU</div>
          </div>
          <div className="bg-white/10 rounded px-3 py-2">
            <div className="text-xs text-slu-accent uppercase tracking-wide mb-0.5">Löptid</div>
            <div className="font-bold">Upp till 24 månader</div>
          </div>
        </div>
      </div>

      {/* Utgångspunkt */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slu-dark mb-3">Projektets utgångspunkt</h3>
        <p className="text-gray-800 text-sm leading-relaxed mb-4">
          RECON etablerar en konkret grund med kommunala användningsfall, satellit- och verksamhetsdata,
          AI-modeller, integrationskomponenter och testmiljöer. RECON Next använder denna investering
          som forsknings- och implementeringsplattform. Projektets nya bidrag är att utveckla och
          validera den metodik, kompetens och införandeförmåga som krävs för att lösningen ska bli{' '}
          <strong>tillförlitlig, överförbar och förvaltningsbar</strong> i flera kommuner.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 border border-gray-200 rounded p-4">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Befintlig grund (RECON)</div>
            <ul className="text-sm text-gray-700 space-y-1">
              {['Testfall', 'Dataflöden', 'AI-modeller', 'API:er', 'Kommunala testmiljöer'].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded p-4">
            <div className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-2">Ny utveckling (RECON Next)</div>
            <ul className="text-sm text-blue-800 space-y-1">
              {['Valideringsramverk', 'Modellöverföring', 'Kvalitetsuppföljning', 'Införandestöd', 'Kompetenspaket'].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-blue-400">+</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded p-4">
            <div className="text-xs font-bold text-green-700 uppercase tracking-wide mb-2">Måltillstånd</div>
            <p className="text-sm text-green-800 leading-relaxed">
              En repeterbar modell där nya kommuner kan ansluta, validera och förvalta lösningen
              med kortare startsträcka.
            </p>
          </div>
        </div>
      </div>

      {/* Forskningsfråga */}
      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-5">
        <h3 className="font-bold text-amber-900 mb-2">Forskningsfråga</h3>
        <p className="text-amber-800 text-sm leading-relaxed italic">
          "Hur kan AI-modeller baserade på satellit- och verksamhetsdata valideras, överföras och
          förvaltas så att de ger tillförlitligt beslutsstöd i kommuner med olika geografiska,
          datamässiga och organisatoriska förutsättningar?"
        </p>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { title: 'Generaliserbarhet', desc: 'och lokal modellanpassning' },
            { title: 'Datakvalitet', desc: 'osäkerhet och förklarbarhet' },
            { title: 'Människa–AI-samspel', desc: 'i verksamhetsbeslut' },
            { title: 'Organisatoriska villkor', desc: 'för införande och förvaltning' },
          ].map(k => (
            <div key={k.title} className="bg-white rounded p-3 text-sm border border-amber-200">
              <div className="font-semibold text-amber-900 mb-0.5">{k.title}</div>
              <div className="text-amber-700 text-xs">{k.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Förväntade resultat */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slu-dark mb-4">Förväntade resultat</h3>
        <div className="space-y-3">
          {[
            {
              nr: '01',
              text: 'Vetenskapligt grundat ramverk för validering och överföring av satellitbaserade AI-modeller.',
              color: 'bg-blue-600',
            },
            {
              nr: '02',
              text: 'Implementeringspaket med teknik, process, kompetens och förvaltningsstöd.',
              color: 'bg-green-600',
            },
            {
              nr: '03',
              text: 'Validering i Sundsvall som referensmiljö och i en ny kommun med andra förutsättningar.',
              color: 'bg-purple-600',
            },
            {
              nr: '04',
              text: 'Öppet metodstöd, dokumentation och plan för bredare kommunal spridning.',
              color: 'bg-orange-600',
            },
          ].map(r => (
            <div key={r.nr} className="flex items-start gap-4">
              <div className={`${r.color} text-white text-xs font-bold px-2 py-1 rounded flex-shrink-0 mt-0.5`}>{r.nr}</div>
              <p className="text-gray-800 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SLU:s roll */}
      <div className="bg-white border-2 border-slu-dark rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="bg-slu-dark text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap mt-1">
            Projektägare
          </div>
          <div className="w-full">
            <h3 className="text-lg font-bold text-slu-dark mb-1">Föreslagen roll för SLU</h3>
            <p className="text-sm text-gray-500 mb-3">Huvudsökande, projektägare och vetenskaplig ledare</p>
            <div className="bg-green-50 border border-green-200 rounded p-3 text-xs text-green-800 mb-3">
              <strong>Nationellt mandat:</strong> SLU föreslås i nationell naturrestaureringsplan få uppdrag
              att utveckla ett nationellt uppföljningssystem för urbana grönytor och trädkrontäckning.
              Hanna Fors (projektledare) och Harald Klein (koordinator) är centrala i båda uppdragen.{' '}
              <a
                href="https://movium.slu.se/nyheter/slu-kan-faa-nationellt-uppdrag-om-urbana-groenytor/"
                target="_blank"
                rel="noreferrer"
                className="underline text-green-700"
              >
                Läs mer på Movium →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                'Formulera forskningsdesign, hypoteser och valideringsramverk',
                'Leda arbetet med AI, fjärranalys, generalisering och modellkvalitet',
                'Säkerställa vetenskaplig kvalitet, analys, publikation och kunskapsspridning',
                'Bygga gemensam kompetens tillsammans med behovsägare och teknikpartner',
                'Samordna projektets akademiska bidrag med konkret kommunal implementering',
              ].map(ansvar => (
                <div key={ansvar} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-slu-dark font-bold mt-0.5">→</span>
                  <span>{ansvar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Genomförande */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slu-dark mb-4">Genomförande i fem sammanhängande delar</h3>
        <div className="space-y-3">
          {[
            {
              nr: 1,
              rubrik: 'Baslinje och skalningsbehov',
              beskrivning: 'Verifiera vilka RECON-resultat som kan återanvändas och precisera det nya behovet.',
              color: 'border-blue-400 bg-blue-50',
              textColor: 'text-blue-900',
            },
            {
              nr: 2,
              rubrik: 'Metod och gemensam förmåga',
              beskrivning: 'Utveckla valideringsmetodik och genomföra gemensamma AI- och satellitdatalabb.',
              color: 'border-green-400 bg-green-50',
              textColor: 'text-green-900',
            },
            {
              nr: 3,
              rubrik: 'Konkret utveckling',
              beskrivning: 'Utveckla stöd för modellöverföring, osäkerhet, uppföljning och standardiserad integration.',
              color: 'border-purple-400 bg-purple-50',
              textColor: 'text-purple-900',
            },
            {
              nr: 4,
              rubrik: 'Fältvalidering',
              beskrivning: 'Pröva metodik och lösning i Sundsvall och en ny kommun.',
              color: 'border-orange-400 bg-orange-50',
              textColor: 'text-orange-900',
            },
            {
              nr: 5,
              rubrik: 'Införande och spridning',
              beskrivning: 'Etablera förvaltningsmodell, öppet metodstöd och plan för fortsatt skalning.',
              color: 'border-red-400 bg-red-50',
              textColor: 'text-red-900',
            },
          ].map(del => (
            <div key={del.nr} className={`border-l-4 ${del.color} rounded-r-lg pl-4 pr-3 py-3 flex items-start gap-4`}>
              <div className={`font-bold text-lg ${del.textColor} flex-shrink-0 w-5`}>{del.nr}</div>
              <div>
                <div className={`font-semibold text-sm ${del.textColor}`}>{del.rubrik}</div>
                <div className="text-sm text-gray-600 mt-0.5">{del.beskrivning}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Konsortium och ekonomi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-300 rounded-lg p-6">
          <h3 className="text-lg font-bold text-slu-dark mb-4">Konsortium</h3>
          <div className="space-y-3">
            {[
              { aktor: 'SLU', roll: 'Projektägare, vetenskaplig ledare', budget: '1,7 MSEK', color: 'bg-slu-dark' },
              { aktor: 'Sundsvalls kommun', roll: 'Avancerad referens- och behovsmiljö', budget: 'ingår i kommuner', color: 'bg-blue-700' },
              { aktor: 'Möjlig ny kommun', roll: 'Valideringsmiljö med andra förutsättningar', budget: 'ingår i kommuner', color: 'bg-blue-500' },
              { aktor: 'BruhnBruhn Innovation', roll: 'Satellitdatakompetens', budget: 'ingår i teknik/data', color: 'bg-green-700' },
              { aktor: 'TechSeed', roll: 'Teknik- och implementeringspartner', budget: 'ingår i teknik/data', color: 'bg-green-600' },
            ].map(a => (
              <div key={a.aktor} className="flex items-center gap-3">
                <div className={`${a.color} text-white text-xs font-bold px-2 py-1 rounded flex-shrink-0 min-w-[90px] text-center`}>
                  {a.aktor}
                </div>
                <div className="text-sm text-gray-700 flex-1">{a.roll}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-4">
            Fördelningen fastställs gemensamt utifrån arbetsinnehåll, stödgrund och bidragsnivåer.
          </p>
        </div>

        <div className="bg-white border border-gray-300 rounded-lg p-6">
          <h3 className="text-lg font-bold text-slu-dark mb-4">Illustrativ budgetfördelning</h3>
          <div className="space-y-3">
            {[
              { part: 'SLU', belopp: 1.7, color: 'bg-slu-dark', pct: 34 },
              { part: 'Kommuner', belopp: 1.0, color: 'bg-blue-600', pct: 20 },
              { part: 'Teknik & data', belopp: 2.3, color: 'bg-green-600', pct: 46 },
            ].map(b => (
              <div key={b.part}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{b.part}</span>
                  <span className="text-gray-500">{b.belopp} MSEK</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${b.color} rounded-full`} style={{ width: `${b.pct}%` }} />
                </div>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between text-sm font-bold">
              <span>Total projektvolym</span>
              <span>4,8–5,0 MSEK</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
