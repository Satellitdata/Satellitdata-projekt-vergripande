import { Briefcase, Code2, Satellite, Users, ShieldCheck, Mail, Phone, Network, Database, Cpu, ClipboardList, FileText } from 'lucide-react'
import Reveal from './Reveal'

const PROGRAM = {
  name: 'Smarta Samhället',
  description: 'RECON-projektet ingår som en del i programmet Smarta Samhället.',
  members: [
    {
      name: 'Malin Lampa',
      role: 'Projektledare',
      Icon: Briefcase,
      color: 'accent',
      initials: 'ML',
      email: 'Malin.lampa@sundsvall.se',
      phone: '0706121153',
    },
    {
      name: 'Jens Albonius',
      role: 'Arkitekt',
      Icon: Network,
      color: 'violet',
    },
    {
      name: 'Fredrik Bruhn',
      role: 'Specialist fjärrdataanalys',
      Icon: Satellite,
      color: 'sky',
    },
    {
      name: 'Björn',
      role: 'Utvecklare',
      Icon: Code2,
      color: 'success',
    },
    {
      name: 'Erik',
      role: 'Utvecklare',
      Icon: Code2,
      color: 'success',
    },
  ],
}

const STYRGRUPP = [
  {
    name: 'Marcus Matteby',
    role: 'Styrgruppordförande',
    org: 'Sundsvalls kommun',
    orgNote: 'CIO',
    initials: 'MM',
    color: 'violet',
  },
  {
    name: 'Malin Lampa',
    role: 'Projektledare',
    org: 'Techseed',
    initials: 'ML',
    color: 'accent',
    email: 'Malin.lampa@sundsvall.se',
    phone: '0706121153',
  },
  {
    name: 'Lena',
    role: 'Representant',
    org: 'Sundsvalls kommun',
    initials: 'L',
    color: 'success',
  },
  {
    name: 'Andreasz',
    role: 'Representant',
    org: 'Sundsvalls kommun',
    initials: 'A',
    color: 'success',
  },
  {
    name: 'Jens',
    role: 'Representant',
    org: 'Sundsvalls kommun',
    initials: 'J',
    color: 'success',
  },
  {
    name: 'Petronella',
    role: 'Representant',
    org: 'Sundsvalls kommun',
    initials: 'P',
    color: 'success',
  },
  {
    name: 'Jari',
    role: 'Representant',
    org: 'Sundsvalls kommun',
    initials: 'Ja',
    color: 'success',
  },
]

const MEMBER_COLORS = {
  accent:  { border: 'border-accent/30',       bg: 'bg-accent/10',       icon: 'text-accent',       label: 'bg-accent/20 text-accent' },
  violet:  { border: 'border-violet-500/30',   bg: 'bg-violet-500/10',   icon: 'text-violet-400',   label: 'bg-violet-500/20 text-violet-300' },
  sky:     { border: 'border-sky-400/30',      bg: 'bg-sky-400/10',      icon: 'text-sky-400',      label: 'bg-sky-400/20 text-sky-300' },
  success: { border: 'border-emerald-400/30',  bg: 'bg-emerald-400/10',  icon: 'text-emerald-400',  label: 'bg-emerald-400/20 text-emerald-300' },
}

const DISCIPLINES = [
  {
    id: 'business',
    label: 'Business Strategy & Governance',
    Icon: Briefcase,
    color: 'accent',
    description: 'Definierar RECON-visionen, etablerar arkitekturprinciper, följer upp programframsteg och kommunicerar till intressenter.',
    responsibilities: [
      'Definiera och förankra programvision och mål',
      'Etablera arkitekturprinciper och beslutsramar',
      'Följa upp milstolpar och rapportera till styrgrupp',
      'Säkerställa alignment med standardorgan',
    ],
    artifacts: ['Programcharter och business cases', 'Arkitekturprinciper (ADR)', 'Stakeholder-rapporter', 'Riskregister'],
  },
  {
    id: 'information',
    label: 'Information Modeling & Architecture',
    Icon: Database,
    color: 'violet',
    description: 'Utformar konceptuella informationsmodeller, tillämpar IRM-metodiken och Zachman-ramverket, säkerställer semantisk integritet.',
    responsibilities: [
      'Designa OG-XX objektgrupper och IO-XX informationsobjekt',
      'Tillämpa IRM-metodiken och WHO/WHERE/HOW/WHAT/OTHER-klassificering',
      'Kartlägga RECON-koncept mot öppna standarder',
      'Upprätthålla semantisk integritet',
    ],
    artifacts: ['OG-XX Objektgruppsdefinitioner', 'IO-XX Informationsobjektdefinitioner', 'Informationsklassificeringsmodeller', 'Semantiska mappningsdokument'],
  },
  {
    id: 'technology',
    label: 'Technology Architecture',
    Icon: Cpu,
    color: 'warn',
    description: 'Designar fysiska datamodeller, definierar tjänstarkitekturer och drifttopologier, specificerar teknologiprotokoll.',
    responsibilities: [
      'Designa fysiska datamodeller (databaser, scheman, API:er)',
      'Definiera tjänstarkitekturer och drifttopologier',
      'Specificera teknologiprotokoll',
      'Utvärdera och välja teknologiprodukter och -plattformar',
    ],
    artifacts: ['PROTO-XXX Protokollspecifikationer', 'SVC-XXX Tjänstedefinitioner', 'DM-XXX Datamodeller', 'Teknologibeslut (ADR)'],
  },
  {
    id: 'solution',
    label: 'Solution Architecture',
    Icon: Network,
    color: 'success',
    description: 'Designar end-to-end-lösningar som spänner över flera tjänster, definierar API-kontrakt och integrationsmönster.',
    responsibilities: [
      'Designa lösningar som spänner över flera tjänster',
      'Definiera API-kontrakt och integrationsmönster',
      'Koordinera tvärdomäna dataflöden',
      'Validera lösningar mot icke-funktionella krav',
    ],
    artifacts: ['API-specifikationer (OpenAPI, AsyncAPI)', 'PAT-XXX Integrationsmönster', 'Lösningsarkitekturdiagram', 'Integrationstest-scenarier'],
  },
  {
    id: 'operations',
    label: 'Operations Architecture',
    Icon: ShieldCheck,
    color: 'rose',
    description: 'Definierar säkerhetsarkitektur och kontroller, designar övervakningsstrategier och säkerställer GDPR-compliance.',
    responsibilities: [
      'Definiera säkerhetsarkitektur och kontroller (IAM, kryptering, revision)',
      'Designa övervaknings- och observabilitetsstrategier',
      'Dokumentera operativa runbooks och rutiner',
      'Säkerställa GDPR-compliance och datastyrning',
    ],
    artifacts: ['Säkerhetsarkitekturdokumentation', 'Övervaknings- och larmspecifikationer', 'GDPR-compliance-rutiner', 'SLA-definitioner'],
  },
  {
    id: 'pm',
    label: 'Project Management',
    Icon: ClipboardList,
    color: 'sky',
    description: 'Definierar nedbrytningsstruktur, spårar framsteg mot milstolpar, identifierar beroenden och hanterar resursallokering.',
    responsibilities: [
      'Definiera arbetsstruktur (epos, features, uppgifter)',
      'Följa upp framsteg mot milstolpar och leverabler',
      'Identifiera beroenden och kritisk väg',
      'Hantera resursallokering och kapacitetsplanering',
    ],
    artifacts: ['Work breakdown structure', 'Framstegsdashboards', 'Beroendekartor', 'Statusrapporter'],
  },
  {
    id: 'docs',
    label: 'Documentation & Tooling',
    Icon: FileText,
    color: 'slate',
    description: 'Underhåller dokumentationsverktygskedjan, automatiserar diagramexporter och statisk webbplatsgenerering.',
    responsibilities: [
      'Underhålla dokumentationsverktygskedjan (DrawIO, PlantUML, Pandoc)',
      'Automatisera diagramexporter och statisk webbplatsgenerering',
      'Validera länkar, artefakt-ID:n och dokumentationskvalitet',
      'Skapa mallar och stilguider',
    ],
    artifacts: ['Automatiseringsskript', 'Dokumentationsmallar', 'Diagramstilguider', 'GitHub-projektkonfigurationer'],
  },
]

const COLOR_CLASSES = {
  accent:  { border: 'border-accent/30',  bg: 'bg-accent/10',  icon: 'text-accent',  badge: 'bg-accent/20 text-accent' },
  violet:  { border: 'border-violet-500/30', bg: 'bg-violet-500/10', icon: 'text-violet-400', badge: 'bg-violet-500/20 text-violet-300' },
  warn:    { border: 'border-orange-400/30', bg: 'bg-orange-400/10', icon: 'text-orange-400', badge: 'bg-orange-400/20 text-orange-300' },
  success: { border: 'border-emerald-400/30', bg: 'bg-emerald-400/10', icon: 'text-emerald-400', badge: 'bg-emerald-400/20 text-emerald-300' },
  rose:    { border: 'border-rose-400/30',  bg: 'bg-rose-400/10',  icon: 'text-rose-400',  badge: 'bg-rose-400/20 text-rose-300' },
  sky:     { border: 'border-sky-400/30',   bg: 'bg-sky-400/10',   icon: 'text-sky-400',   badge: 'bg-sky-400/20 text-sky-300' },
  slate:   { border: 'border-slate-400/30', bg: 'bg-slate-400/10', icon: 'text-slate-400', badge: 'bg-slate-400/20 text-slate-300' },
}

export default function Team() {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
      <Reveal>
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
            Team
          </h2>
        </div>
      </Reveal>

      {/* Program section */}
      <Reveal>
        <div className="mb-10 rounded-xl border border-accent/20 bg-surface/60 backdrop-blur p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-accent" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Program</span>
          </div>
          <h3 className="text-white font-semibold text-lg mb-1">{PROGRAM.name}</h3>
          <p className="text-gray-400 text-sm mb-6">{PROGRAM.description}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {PROGRAM.members.map((m) => {
              const { Icon } = m
              const c = MEMBER_COLORS[m.color]
              return (
                <div key={m.name} className={`rounded-lg border ${c.border} ${c.bg} p-3 flex flex-col items-center text-center gap-2`}>
                  {m.initials ? (
                    <div className={`w-9 h-9 rounded-full bg-black/30 border ${c.border} flex items-center justify-center shrink-0`}>
                      <span className={`text-xs font-bold ${c.icon}`}>{m.initials}</span>
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-black/20 flex items-center justify-center">
                      <Icon className={`w-4 h-4 ${c.icon}`} />
                    </div>
                  )}
                  <div className="w-full">
                    <p className="text-white text-sm font-medium leading-tight">{m.name}</p>
                    <p className={`text-xs mt-0.5 px-1.5 py-0.5 rounded-full inline-block ${c.label}`}>{m.role}</p>
                    {(m.email || m.phone) && (
                      <div className="mt-2 space-y-1">
                        {m.email && (
                          <a
                            href={`mailto:${m.email}`}
                            className="flex items-center justify-center gap-1 text-[10px] text-white/40 hover:text-white/70 transition-colors"
                          >
                            <Mail size={9} />
                            <span className="truncate">{m.email}</span>
                          </a>
                        )}
                        {m.phone && (
                          <a
                            href={`tel:${m.phone}`}
                            className="flex items-center justify-center gap-1 text-[10px] text-white/40 hover:text-white/70 transition-colors"
                          >
                            <Phone size={9} />
                            <span>{m.phone}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Reveal>

      {/* Styrgrupp */}
      <Reveal>
        <div className="rounded-xl border border-violet/20 bg-surface/60 backdrop-blur p-6">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-violet-400" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Styrgrupp</span>
          </div>
          <p className="text-gray-400 text-sm mb-6">
            Styrgruppen sammanträder var 4–6:e vecka och fattar beslut om inriktning, prioriteringar och resurser. Ordförande är Marcus Matteby (CIO, Sundsvalls kommun).
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {STYRGRUPP.map((m) => {
              const c = MEMBER_COLORS[m.color]
              return (
                <div key={m.name} className={`rounded-lg border ${c.border} ${c.bg} p-3 flex flex-col items-center text-center gap-2`}>
                  <div className={`w-9 h-9 rounded-full bg-black/30 border ${c.border} flex items-center justify-center shrink-0`}>
                    <span className={`text-xs font-bold ${c.icon}`}>{m.initials}</span>
                  </div>
                  <div className="w-full">
                    <p className="text-white text-sm font-medium leading-tight">{m.name}</p>
                    <p className={`text-xs mt-0.5 px-1.5 py-0.5 rounded-full inline-block ${c.label}`}>{m.role}</p>
                    <p className="text-white/30 text-[10px] mt-1">{m.org}{m.orgNote ? ` · ${m.orgNote}` : ''}</p>
                    {(m.email || m.phone) && (
                      <div className="mt-1.5 space-y-1">
                        {m.email && (
                          <a href={`mailto:${m.email}`} className="flex items-center justify-center gap-1 text-[10px] text-white/40 hover:text-white/70 transition-colors">
                            <Mail size={9} /><span className="truncate">{m.email}</span>
                          </a>
                        )}
                        {m.phone && (
                          <a href={`tel:${m.phone}`} className="flex items-center justify-center gap-1 text-[10px] text-white/40 hover:text-white/70 transition-colors">
                            <Phone size={9} /><span>{m.phone}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Reveal>

    </section>
  )
}
