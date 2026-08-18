import { Satellite, Layers, Radar, Network, Eye, Cpu, ShieldCheck, Workflow, Database, Share2, BookOpen } from 'lucide-react'
import Reveal from './Reveal'

/**
 * Tekniska förmågor – RECON
 * Principen "Prata förmåga, inte funktion" (möte 2026-03-13):
 * varje förmåga uttrycks som något plattformen ska KUNNA, inte hur den är byggd.
 *
 * governance[]: styrningsbehov utifrån federerad informationsarkitektur –
 * vem äger vad, vilka avtal krävs, hur hanteras versioner och tillitsmodell.
 */

const CAPABILITY_GROUPS = [
  {
    id: 'observation',
    label: 'Observation & insamling',
    color: 'accent',
    Icon: Satellite,
    intro: 'Förmåga att hämta in, bearbeta och tidsstämpla satellitobservationer med spårbarhet till källa och kvalitet – drönare/flyg och markbundna sensorer kan tillkomma som komplement.',
    items: [
      {
        title: 'Satellitdatainsamling',
        desc: 'Hämta in observationer från satellit (Sentinel/Copernicus, kommersiell) som primär källa i ett gemensamt, automatiserat flöde. Drönare/flyg och markbundna sensorer hanteras som sekundära komplement vid specifika use case.',
      },
      {
        title: 'Tidsserieobservation',
        desc: 'Bygga konsistenta tidsserier för samma yta över veckor, månader och år – grunden för förändringsdetektion.',
      },
      {
        title: 'Kvalitets- och härkomstmärkning',
        desc: 'Varje observation bär med sig källa, sensor, upplösning, molntäcke och bearbetningsnivå.',
      },
    ],
    governance: [
      'Källgodkännande: varje datakälla (sensor, leverantör) kräver utsedd ägare och godkännandeflöde innan inmatning i det gemensamma flödet.',
      'Metadatakrav: gemensamma minimikrav på härkomst (provenance) och kvalitetsmärkning som alla federationsparter följer – definieras i datakontrakt.',
      'Insamlingsavtal: avtal med Lantmäteriet, ESA/Copernicus och kommersiella leverantörer ägs av namngiven juridisk enhet och registreras i ett tillgångsregister.',
    ],
  },
  {
    id: 'detection',
    label: 'Analys & förändringsdetektion',
    color: 'violet',
    Icon: Radar,
    intro: 'Förmåga att gå från rådata till beslutsunderlag – upptäcka, kvantifiera och förklara förändring i landskapet.',
    items: [
      {
        title: 'Förändringsdetektion över tid',
        desc: 'NDVI och liknande index för att se hur grönytor, hårdgjorda ytor och skog förändras mellan mätpunkter.',
      },
      {
        title: 'Klassificering av marktäcke',
        desc: 'Skilja på lövskog, barrskog, vegetation, hårdyta och vatten – med konfidensvärde per pixel/objekt.',
      },
      {
        title: 'Egen modellkörning',
        desc: 'Kommunen ska kunna köra modellerna själv – inte bara läsa rapporter från en leverantör.',
      },
    ],
    governance: [
      'Modellregister: alla analysmodeller versionshanteras och godkänns av utsedd modellägarfunktion innan de används för beslutsunderlag som delas i federationen.',
      'Konfidensavtal: parterna enas om minimigränser för konfidensvärden och hur osäkerhet kommuniceras i delade analysprodukter.',
      'Reproducerbarhet: varje analys ska kunna återskapas – krav på dokumenterade modellversioner, dataset-versioner och bearbetningssteg vid delning.',
    ],
  },
  {
    id: 'lagesbild',
    label: 'Lägesbild & visualisering',
    color: 'success',
    Icon: Eye,
    intro: 'Förmåga att presentera samma underlag på olika nivåer – ingenjör, handläggare, beslutsfattare – utan att förenkla bort innebörden.',
    items: [
      {
        title: 'Lagrad lägesbild',
        desc: 'Samma karta, olika lager. Tekniskt detaljerade vyer för drift, aggregerade vyer för ledning.',
      },
      {
        title: 'Kombinerad miljöbild',
        desc: 'Luftkvalitet, grönyta, hårdyta, skog och vatten i en samlad vy – inte i fem olika system.',
      },
      {
        title: 'Tidsresa',
        desc: 'Bläddra bakåt i tiden för att se hur ett område förändrats – stöd för planärenden och uppföljning.',
      },
    ],
    governance: [
      'Åtkomststyrning: rollbaserade vyer definieras gemensamt i federationen – vilken aktör ser vilket lager, och vem beslutar om höjd behörighet.',
      'Klassificering per lager: varje datalager märks med sekretessnivå och ägarskapsanspråk av den part som bidrar med underlaget, innan det publiceras.',
      'Uppdateringsansvar: namngiven informationsägare per datalager ansvarar mot avtalad uppdateringscykel; inaktuell data flaggas automatiskt.',
    ],
  },
  {
    id: 'interop',
    label: 'Interoperabilitet & öppenhet',
    color: 'accent',
    Icon: Network,
    intro: 'Förmåga att samverka med andras system utan att låsa in data eller verksamhet – grunden i MOSA-principen.',
    items: [
      {
        title: 'Öppna gränssnitt (MOSA)',
        desc: 'Modulär arkitektur med öppna standarder – ingen inlåsning i proprietära API:er eller filformat.',
      },
      {
        title: 'Standardiserade datakontrakt',
        desc: 'Gemensamma scheman för observationer, metadata och händelser – så att kommun, region och myndighet kan dela samma underlag.',
      },
      {
        title: 'Befintliga markenheter som bas',
        desc: 'Bygga vidare på det som finns istället för att skapa parallella system – integrera GIS, ärendesystem och driftsystem.',
      },
    ],
    governance: [
      'Schemastyrning: datakontrakt godkänns av ett gemensamt API-råd och versionsmarkeras – ingen part kan ändra ett delat schema ensidigt utan förändringsprocess.',
      'MOSA-efterlevnad: leverantörer och integrationer granskas regelbundet mot öppna standardkrav av utsedd teknisk granskningsfunktion.',
      'Inlåsningsrisk: beroendeanalys genomförs vid varje ny integration; proprietär koppling kräver explicit avvikelsebeslut med dokumenterad exitstrategi.',
    ],
  },
  {
    id: 'federation',
    label: 'Federerad samverkan',
    color: 'violet',
    Icon: Share2,
    intro: 'Förmåga att dela lägesbild över organisationsgränser – utan att aktörer behöver ge upp äganderätten till sina egna system och data.',
    items: [
      {
        title: 'Datadelning med bibehållet ägarskap',
        desc: 'Varje aktör behåller kontrollen över sin data – delning sker via avtalade gränssnitt, inte genom att kopiera in i en central databas.',
      },
      {
        title: 'Tvärsektoriell lägesbild',
        desc: 'Kommun, region, myndighet och bolag kan se samma situation tillsammans när det behövs.',
      },
      {
        title: 'Civil ledningsarkitektur',
        desc: 'Plattformen är en sensor i ett större ekosystem för civil ledning – inte ett isolerat verktyg.',
      },
    ],
    governance: [
      'Tillitsmodell: varje deltagande organisation godkänns och klassificeras (betrodd / villkorligt betrodd) av ett federationsråd med mandat att häva åtkomst.',
      'Dataavtal: bilateral datadelning regleras av ett standardavtal med minimikrav på ändamålsbegränsning, lagringstid, vidarebefordran och revidering.',
      'Incidenthantering: en gemensam eskaleringsväg definieras för dataintrång, felaktig delning eller missbruk – med tydliga återkallelserutiner per aktör.',
    ],
  },
  {
    id: 'plattform',
    label: 'Plattform, säkerhet & drift',
    color: 'success',
    Icon: ShieldCheck,
    intro: 'Förmåga att driva tjänsten över lång tid – med säkerhet, livscykelhantering och spårbarhet som grundvillkor.',
    items: [
      {
        title: 'Säker datahantering',
        desc: 'Behörighet, loggning och klassificering på datanivå – inte enbart på applikationsnivå.',
      },
      {
        title: 'Livscykelhantering av modeller och data',
        desc: 'Versionering av modeller, dataset och konfiguration så att resultat går att återskapa.',
      },
      {
        title: 'Vardagsnytta före krishöjd',
        desc: 'Plattformen ska ge värde i daglig drift – beredskapsförmågan är en konsekvens av god vardagsförvaltning.',
      },
    ],
    governance: [
      'Behörighetsmodell: identitet och tillgångsnivå styrs centralt men respekterar varje aktörs egna rollstrukturer – ingen aktör ska oavsiktligt ge en annan organisation åtkomst.',
      'Revisionsspårbarhet: alla läs- och skrivoperationer på federerade datamängder loggas och sparas tillräckligt länge för efterhandsrevision enligt avtalad retentionstid.',
      'Livscykelansvar: varje aktör i federationen deklarerar livslängden på sina bidrag; inaktuell data tas bort eller arkiveras enligt gemensamt beslutad policy.',
    ],
  },
]

const COLOR = {
  accent:  { ring: 'border-accent/30',  bg: 'bg-accent/5',  text: 'text-accent',  pill: 'bg-accent/10 text-accent border-accent/20' },
  violet:  { ring: 'border-violet/30',  bg: 'bg-violet/5',  text: 'text-violet',  pill: 'bg-violet/10 text-violet border-violet/20' },
  success: { ring: 'border-success/30', bg: 'bg-success/5', text: 'text-success', pill: 'bg-success/10 text-success border-success/20' },
}

const SPIRAL_MAPPING = [
  { spiral: 'S2', label: 'Spiral 2 · Min. samverkan & realtid', focus: 'Observation (grundflöde) · Förändringsdetektion · Federerad samverkan (första iteration) · Plattformsbas · Lägesbild (grundvy)' },
  { spiral: 'S3', label: 'Spiral 3 · AI & automation', focus: 'Egen modellkörning · Klassificering · Interoperabilitet (implementation) · Livscykelhantering' },
  { spiral: 'S4', label: 'Spiral 4 · Federerad intelligens', focus: 'Tvärsektoriell lägesbild · Civil ledningsarkitektur · Skarp samverkan · Full MOSA-efterlevnad' },
]

const VERKSAMHETSSPRIDNING = [
  { steg: 'Första två use case', omr: 'Klimat · SBK · Skog', kommentar: 'Bredd över miljö, fysisk planering och grön resurs' },
  { steg: 'Senare skede',        omr: 'Bolagen · Energi',    kommentar: 'Växer ut portföljen så olika datamängder representeras' },
]

export default function TechnicalCapabilities() {
  return (
    <section className="py-24 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Reveal>
          <div className="mb-4">
            <p className="text-accent/80 text-xs tracking-[0.25em] uppercase font-body mb-3">
              RECON · Plattformsförmågor
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-3">
              Tekniska förmågor
            </h2>
            <p className="text-white/55 text-sm max-w-2xl leading-relaxed">
              Vad plattformen ska <span className="text-white/80">kunna</span> – uttryckt som förmågor,
              inte som funktioner eller produkter. Förmågorna realiseras från <span className="text-white/80">Spiral 2 och framåt</span>.
              Spiral 1 levererar enbart kunskaps- och beslutsunderlag – ingen teknisk förmågeutveckling.
            </p>
          </div>
        </Reveal>

        {/* Princip */}
        <Reveal delay={0.05}>
          <div className="mt-6 rounded-2xl border border-accent/20 bg-accent/5 p-6">
            <p className="text-accent/70 text-xs tracking-widest uppercase mb-2">Princip</p>
            <p className="text-white/75 text-sm leading-relaxed italic">
              "Prata förmåga, inte funktion. Varje bild ska tydligt svara på frågan
              <span className="text-white/90"> 'vilken förmåga ger detta?'</span> – inte beskriva hur
              systemet tekniskt fungerar."
            </p>
            <p className="text-white/40 text-[11px] mt-2">— Arbetsprincip RECON, 2026-03-13</p>
          </div>
        </Reveal>

        {/* Capability groups */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {CAPABILITY_GROUPS.map((group, gi) => {
            const c = COLOR[group.color]
            const { Icon } = group
            return (
              <Reveal key={group.id} delay={0.08 + gi * 0.04}>
                <div className={`h-full rounded-2xl border ${c.ring} ${c.bg} p-6 flex flex-col`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-9 h-9 rounded-xl border ${c.ring} ${c.bg} flex items-center justify-center`}>
                      <Icon size={16} className={c.text} />
                    </div>
                    <div>
                      <p className={`${c.text} text-[10px] uppercase tracking-wider`}>Förmågegrupp</p>
                      <h3 className="text-white font-display text-base font-semibold leading-tight">
                        {group.label}
                      </h3>
                    </div>
                  </div>
                  <p className="text-white/55 text-xs leading-relaxed mb-4">{group.intro}</p>
                  <ul className="space-y-2.5">
                    {group.items.map((it) => (
                      <li key={it.title} className="rounded-xl border border-edge bg-surface/40 p-3">
                        <p className="text-white/85 text-xs font-medium">{it.title}</p>
                        <p className="text-white/50 text-[11px] leading-snug mt-0.5">{it.desc}</p>
                      </li>
                    ))}
                  </ul>

                  {/* Governance per förmåga */}
                  {group.governance && (
                    <div className={`mt-4 rounded-xl border ${c.ring} bg-white/[0.03] p-3`}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <BookOpen size={11} className={c.text} />
                        <p className={`${c.text} text-[10px] uppercase tracking-wider font-medium`}>
                          Styrning · federerad informationsarkitektur
                        </p>
                      </div>
                      <ul className="space-y-1.5">
                        {group.governance.map((g, i) => {
                          const [label, ...rest] = g.split(':')
                          return (
                            <li key={i} className="text-[11px] text-white/55 leading-snug">
                              <span className="text-white/75 font-medium">{label}:</span>
                              {rest.length > 0 && ` ${rest.join(':')}`}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Spiral mapping */}
        <Reveal delay={0.2}>
          <div className="mt-10 rounded-2xl border border-edge bg-surface/40 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Workflow size={14} className="text-accent" />
              <h3 className="text-white/80 text-xs tracking-widest uppercase">
                Förmågor över spiralerna · S2 och framåt
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-white/40 text-[11px] uppercase tracking-wider">
                    <th className="text-left font-medium py-2 pr-4">Spiral</th>
                    <th className="text-left font-medium py-2 pr-4">Period</th>
                    <th className="text-left font-medium py-2">Förmågefokus</th>
                  </tr>
                </thead>
                <tbody className="text-white/70">
                  {SPIRAL_MAPPING.map((row) => (
                    <tr key={row.spiral} className="border-t border-edge">
                      <td className="py-2.5 pr-4">
                        <span className="text-accent text-xs font-bold">{row.spiral}</span>
                      </td>
                      <td className="py-2.5 pr-4 text-white/80 text-xs">{row.label}</td>
                      <td className="py-2.5 text-white/55 text-xs">{row.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Verksamhetsspridning */}
        <Reveal delay={0.25}>
          <div className="mt-6 rounded-2xl border border-edge bg-surface/40 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Layers size={14} className="text-accent" />
              <h3 className="text-white/80 text-xs tracking-widest uppercase">
                Verksamhetsspridning av förmågorna
              </h3>
            </div>
            <p className="text-white/55 text-xs leading-relaxed mb-4 max-w-2xl">
              Förmågorna prövas mot flera olika datadomäner och intressenter så att inte allt
              hamnar inom samma datamängd eller verksamhetsområde (styrgruppsbeslut 2026-06-01).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {VERKSAMHETSSPRIDNING.map((v) => (
                <div key={v.steg} className="rounded-xl border border-edge bg-white/2 p-4">
                  <p className="text-accent/80 text-[10px] uppercase tracking-wider mb-1">{v.steg}</p>
                  <p className="text-white/85 text-sm font-medium">{v.omr}</p>
                  <p className="text-white/45 text-[11px] mt-1">{v.kommentar}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Avgränsning / fail case */}
        <Reveal delay={0.3}>
          <div className="mt-6 rounded-2xl border border-warning/20 bg-warning/5 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Cpu size={14} className="text-warning" />
              <h3 className="text-warning text-xs tracking-widest uppercase">
                Vad förmågorna inte täcker (fail case)
              </h3>
            </div>
            <ul className="space-y-2 text-white/65 text-xs leading-relaxed">
              <li>• Realtidsoperativa beslut under sekunder – Copernicus-latens räcker inte; utreds i Spiral 2 med kommersiell data.</li>
              <li>• Skarp tjänsteleverans inom Spiral 1 – levererar enbart kunskaps- och beslutsunderlag.</li>
              <li>• Heltäckande grundinventering av grönytor – kompletteras med drönare/flyg som första steg.</li>
              <li>• Use cases där värdet inte räcker – avslutas snabbt enligt principen "fail fast".</li>
            </ul>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
