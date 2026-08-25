export default function SmartaSamhallet() {
  return (
    <div className="space-y-6">

      {/* Hero */}
      <div className="bg-slu-dark text-white rounded-lg p-6">
        <div className="text-xs text-slu-accent uppercase tracking-widest mb-2">
          Finansieringsprogram · 2027–2030
        </div>
        <h2 className="text-2xl font-bold mb-3">Smarta Samhället</h2>
        <p className="text-slu-accent leading-relaxed max-w-3xl">
          Program för genomförande och skalning av grön och digital omställning. Sverige är bättre på
          att utveckla och demonstrera lösningar än på att implementera, institutionalisera och skala
          dem. Smarta Samhället ska överbrygga detta gap – från{' '}
          <em>behov → innovation → demonstration → implementering → ordinarie verksamhet → skalning.</em>
        </p>
      </div>

      {/* Nationell naturrestaureringsplan – regulatorisk drivkraft */}
      <div className="bg-green-50 border border-green-300 rounded-lg p-5">
        <div className="flex items-start gap-3 mb-3">
          <span className="bg-green-700 text-white text-xs font-bold px-2 py-1 rounded whitespace-nowrap">Aktuellt</span>
          <div>
            <h3 className="font-bold text-green-900 leading-tight">
              SLU kan få nationellt uppdrag om urbana grönytor
            </h3>
            <a
              href="https://movium.slu.se/nyheter/slu-kan-faa-nationellt-uppdrag-om-urbana-groenytor/"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-green-600 hover:underline"
            >
              movium.slu.se → Movium, SLU
            </a>
          </div>
        </div>
        <p className="text-green-800 text-sm leading-relaxed mb-3">
          SLU föreslås få uppdrag för två av åtgärderna för urbana ekosystem i förslaget till nationell
          naturrestaureringsplan: (1) utveckla ett <strong>nationellt uppföljningssystem för urbana
          grönytor och trädkrontäckning</strong>, och (2) ta fram vägledning för att stärka urbana
          ekosystem i fysisk planering. En forskargrupp under ledning av <strong>Hanna Fors</strong>{' '}
          har redan beviljats 300 000 kr för att utreda förutsättningarna.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div className="bg-white border border-green-200 rounded p-3 text-sm">
            <div className="font-semibold text-green-900 mb-1">EU:s naturrestaureringsförordning (2024)</div>
            <p className="text-green-700 text-xs">
              Bindande krav på restaurering av ekosystem. För urbana områden: ingen nettoförlust av
              grönyta eller trädkrontäckning till 2030, därefter ökningskrav.
            </p>
          </div>
          <div className="bg-white border border-green-200 rounded p-3 text-sm">
            <div className="font-semibold text-green-900 mb-1">Fyra fokusområden för miljöövervakning</div>
            <ul className="text-green-700 text-xs space-y-0.5">
              {['Fjärranalys', 'Inventering i fält', 'Tillgänglig miljöövervakning', 'Medborgarbaserad övervakning'].map(f => (
                <li key={f}>· {f}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bg-green-100 rounded p-3 text-xs text-green-800">
          <strong>Koppling till RECON/RECON Next:</strong> Hanna Fors och Harald Klein – båda centrala
          i det nationella uppdraget – är projektledare respektive koordinator i RECON-konsortiet.
          RECON-plattformen är en direkt operationalisering av det nationella övervakningsuppdraget.
        </div>
      </div>

      {/* Kärnutmaning */}
      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-5">
        <h3 className="font-bold text-amber-900 mb-2">Det strukturella gapet</h3>
        <p className="text-amber-800 text-sm leading-relaxed">
          Kommunernas digitala miljö har vuxit fram verksamhet för verksamhet och system för system.
          Data är fragmenterad, tekniska och semantiska standarder varierar, innovation finansieras i
          tidsbegränsade projekt och ansvar för skalning är otydligt. Den gröna och digitala
          omställningen är därför inte primärt en <strong>teknisk</strong> utmaning – den är en{' '}
          <strong>systemomställning</strong>.
        </p>
      </div>

      {/* Marcus Matterby – transformationsforskning */}
      <div className="bg-white border-2 border-slu-dark rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="bg-slu-dark text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap mt-1">
            Möjliggörare
          </div>
          <div>
            <h3 className="text-lg font-bold text-slu-dark mb-1">
              Praktiknära transformationsforskning – Marcus Matterby
            </h3>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">
              SCDI · Göteborgs universitet · Inbäddad doktorand
            </p>
            <p className="text-gray-800 text-sm leading-relaxed mb-4">
              Smarta Samhället etableras som en långsiktig forsknings- och implementationsmiljö i
              samverkan med SCDI vid Göteborgs universitet. Marcus Matterbys forskning integreras
              direkt i programmets genomförande – inte som parallell akademisk aktivitet utan som en
              inbäddad analytisk funktion som systematiskt följer och analyserar faktiska
              transformationsprocesser.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <div className="bg-blue-50 rounded p-3 text-sm">
                <div className="font-bold text-blue-900 mb-1">Styrning &amp; kollektiv transformation</div>
                <div className="text-blue-700">
                  Hur offentliga organisationer koordinerar digital transformation över
                  organisatoriska gränser.
                </div>
              </div>
              <div className="bg-green-50 rounded p-3 text-sm">
                <div className="font-bold text-green-900 mb-1">Arkitektur &amp; digital infrastruktur</div>
                <div className="text-green-700">
                  Tekniska och institutionella förutsättningar för interoperabel och återanvändbar
                  digital infrastruktur.
                </div>
              </div>
              <div className="bg-purple-50 rounded p-3 text-sm">
                <div className="font-bold text-purple-900 mb-1">Innovation → implementering</div>
                <div className="text-purple-700">
                  Mekanismer som avgör om en innovation stannar som pilot eller blir permanent och
                  skalbar förändring.
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded p-4">
              <div className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                Återkopplingsloop
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-gray-700">
                {[
                  'Genomförande',
                  'Observation',
                  'Analys',
                  'Lärande',
                  'Förändrat arbetssätt',
                  'Nytt genomförande',
                ].map((step, i, arr) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="bg-slu-dark text-white px-2 py-0.5 rounded text-xs">{step}</span>
                    {i < arr.length - 1 && <span className="text-gray-400">→</span>}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Forskningsresultaten omsätts direkt i programmets modeller och arbetssätt –
                kontinuerlig lärande som förbättrar nästa implementeringscykel.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Programstruktur */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slu-dark mb-4">Programstruktur</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              label: 'A – Energi och resurseffektiva samhällen',
              color: 'bg-green-100 text-green-900',
              desc: 'AI-baserad energioptimering, effektstyrning, flexibilitet och lokal energiproduktion.',
            },
            {
              label: 'B – AI och automatiserad samhällsdrift',
              color: 'bg-blue-100 text-blue-900',
              desc: 'Säker och skalbar AI inom fastighetsdrift, VA, gata och park, underhåll och beslutsstöd.',
            },
            {
              label: 'C – Digital samhällsbild',
              color: 'bg-purple-100 text-purple-900',
              desc: 'Geodata, IoT, satellitdata och digitala tvillingar som besluts- och analyslager. RECON ingår här.',
            },
            {
              label: 'D – Nya samhällstillämpningar',
              color: 'bg-orange-100 text-orange-900',
              desc: 'Öppet tillämpningsområde. Prioriteras utifrån samhällsnytta + genomförbarhet + återanvändbarhet.',
            },
          ].map(item => (
            <div key={item.label} className={`${item.color} rounded p-3 text-sm`}>
              <div className="font-bold mb-1">{item.label}</div>
              <div className="opacity-80">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Finansieringsportfölj */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slu-dark mb-1">Finansieringsportfölj</h3>
        <p className="text-sm text-gray-500 mb-4">
          Programmet är inte beroende av en enskild finansiär.{' '}
          <strong>Finansieringen ska följa programmets roadmap – inte tvärtom.</strong>
        </p>
        <div className="space-y-2">
          {[
            {
              typ: 'Basfinansiering',
              akt: 'Kommuner &amp; kommunala bolag',
              syfte: 'Långsiktigt ägarskap och övergång till ordinarie verksamhet',
              color: 'border-gray-400',
            },
            {
              typ: 'Nationell innovations- och forskningsfinansiering',
              akt: 'Vinnova, Rymdstyrelsen m.fl.',
              syfte: 'Forskning, utveckling, demonstration och validering',
              color: 'border-blue-400',
            },
            {
              typ: 'Regional finansiering',
              akt: 'Region Västernorrland m.fl.',
              syfte: 'Implementering, kapacitetsuppbyggnad och regional skalning',
              color: 'border-green-400',
            },
            {
              typ: 'Europeisk finansiering',
              akt: 'Horizon Europe, DIGITAL m.fl.',
              syfte: 'Gemensam digital infrastruktur och europeisk replikering',
              color: 'border-purple-400',
            },
            {
              typ: 'Privat medfinansiering',
              akt: 'Teknik- och innovationspartners',
              syfte: 'Nya lösningar, tjänster och marknader ovanpå gemensamma standarder',
              color: 'border-orange-400',
            },
          ].map(f => (
            <div
              key={f.typ}
              className={`border-l-4 ${f.color} pl-3 py-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4`}
            >
              <div className="font-semibold text-sm min-w-[220px]">{f.typ}</div>
              <div
                className="text-xs text-gray-500 min-w-[160px]"
                dangerouslySetInnerHTML={{ __html: f.akt }}
              />
              <div className="text-xs text-gray-700">{f.syfte}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slu-dark mb-4">Roadmap 2026–2030</h3>
        <div className="grid grid-cols-5 gap-2 text-xs">
          {[
            { år: '2026', fas: 'Mobilisering', items: ['Konsortium', 'Baslinje & effektmål', 'Finansieringsportfölj', 'Större ansökningar'] },
            { år: '2027', fas: 'Grundförmåga', items: ['Data & interoperabilitet', 'Referensarkitektur', 'Governance', 'Forskningsmiljö'] },
            { år: '2028', fas: 'Implementering', items: ['AI & automatisering', 'Energi', 'Digital samhällsbild', 'Nya datakällor'] },
            { år: '2029', fas: 'Skalning', items: ['Fler kommuner', 'Replikering', 'Nationell samverkan', 'Europeisk samverkan'] },
            { år: '2030', fas: 'Institutionalisering', items: ['Ordinarie strukturer', 'Etablerad arkitektur', 'Transformationsmodell', 'Nationell/EU-spridning'] },
          ].map((f, i) => (
            <div key={f.år} className={`rounded p-2 ${i === 0 ? 'bg-yellow-50 border border-yellow-300' : 'bg-gray-50 border border-gray-200'}`}>
              <div className={`font-bold text-sm mb-0.5 ${i === 0 ? 'text-yellow-800' : 'text-gray-700'}`}>{f.år}</div>
              <div className="font-semibold text-gray-600 mb-1">{f.fas}</div>
              <ul className="space-y-0.5">
                {f.items.map(item => (
                  <li key={item} className="text-gray-500">· {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-2">2026 är aktivt – programmet mobiliseras nu.</p>
      </div>

      {/* Skalning */}
      <div className="bg-slu-light border border-slu-accent rounded-lg p-5 text-sm text-slu-dark">
        <h3 className="font-bold mb-2">Skalningsambition</h3>
        <div className="flex flex-wrap items-center gap-3 font-medium">
          {['Sundsvall + Ånge', 'Regional modell', 'Nationell modell', 'Europeisk replikering'].map(
            (s, i, arr) => (
              <span key={s} className="flex items-center gap-3">
                <span className="bg-slu-dark text-white px-3 py-1 rounded">{s}</span>
                {i < arr.length - 1 && <span className="text-gray-400">→</span>}
              </span>
            )
          )}
        </div>
        <p className="text-gray-600 mt-3 text-xs">
          Sundsvall och Ånge representerar olika kommunala förutsättningar (storstad / landsbygd) och
          möjliggör tidig identifiering av vad som är generellt och vad som behöver anpassas.
        </p>
      </div>

    </div>
  )
}
