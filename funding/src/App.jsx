import { useState } from 'react'
import { META, SAMMANFATTNING, STEG } from './data/ansokan'
import Steg from './components/Steg'
import Aktorer from './components/Aktorer'
import Ekonomi from './components/Ekonomi'
import Riskanalys from './components/Riskanalys'
import SmartaSamhallet from './components/SmartaSamhallet'
import ReconNext from './components/ReconNext'

const TABS = [
  { id: 'program', label: 'Smarta Samhället' },
  { id: 'sammanfattning', label: 'Sammanfattning' },
  { id: 'steg', label: 'De 7 stegen' },
  { id: 'aktorer', label: 'Aktörer & roller' },
  { id: 'ekonomi', label: 'Tidplan & Kostnader' },
  { id: 'risk', label: 'Riskanalys' },
  { id: 'recon-next', label: 'RECON Next' },
]

const completedCount = STEG.filter(s => s.status === 'KOMPLETT').length
const draftCount = STEG.filter(s => s.status === 'UTKAST').length
const plannedCount = STEG.filter(s => s.status === 'PLANERAS').length

export default function App() {
  const [tab, setTab] = useState('program')
  const [openSteg, setOpenSteg] = useState(1)

  const daysLeft = Math.ceil((new Date('2026-09-18') - new Date()) / (1000 * 60 * 60 * 24))

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-slu-dark text-white shadow-lg no-print">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs text-slu-accent uppercase tracking-widest mb-1">
                Rymdstyrelsen · Dnr {META.diarienummer}
              </div>
              <h1 className="text-2xl font-bold leading-tight">
                AI för satellitdatatillämpningar 2026
              </h1>
              <p className="text-slu-accent mt-1">Huvudsökande: {META.huvudsokande}</p>
            </div>
            <div className="text-right flex-shrink-0 ml-6">
              <div className={`text-3xl font-bold ${daysLeft < 14 ? 'text-red-300' : 'text-yellow-300'}`}>
                {daysLeft} dagar
              </div>
              <div className="text-xs text-slu-accent">kvar till deadline</div>
              <div className="text-xs text-gray-300 mt-1">{META.deadline}</div>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-4 flex gap-4 text-xs">
            <span className="bg-green-700 px-3 py-1 rounded-full">{completedCount} Kompletta</span>
            <span className="bg-yellow-700 px-3 py-1 rounded-full">{draftCount} Utkast</span>
            <span className="bg-blue-700 px-3 py-1 rounded-full">{plannedCount} Planeras</span>
            <span className="ml-auto text-slu-accent">Max budget: {META.maxBudget} · Max tid: {META.maxTid}</span>
          </div>
        </div>
      </header>

      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 shadow-sm no-print">
        <div className="max-w-5xl mx-auto px-6 flex gap-1">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-slu-dark text-slu-dark'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">

        {tab === 'program' && <SmartaSamhallet />}

        {tab === 'sammanfattning' && (
          <div className="space-y-6">
            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-bold text-slu-dark mb-4">Projektsammanfattning – svenska</h2>
              <p className="leading-relaxed text-gray-800 whitespace-pre-line">{SAMMANFATTNING.svenska}</p>
            </div>
            <div className="bg-white border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-bold text-slu-dark mb-4">Project Summary – English</h2>
              <p className="leading-relaxed text-gray-800 italic whitespace-pre-line">{SAMMANFATTNING.english}</p>
            </div>
            <div className="bg-slu-light border border-slu-accent rounded-lg p-4 text-sm text-slu-dark">
              <strong>Notering:</strong> Projektsammanfattning ska vara på svenska. Övrig text i ansökan 
              kan vara på engelska men rubriker ska kvarstå på svenska. Max 10 A4-sidor totalt (Times New Roman 12pt).
            </div>
          </div>
        )}

        {tab === 'steg' && (
          <div>
            <div className="mb-6 bg-white border border-gray-300 rounded-lg p-4 text-sm text-gray-700">
              <strong>Utlysningens 7 obligatoriska steg</strong> – ansökan ska redovisa hur projektet 
              genomför alla steg. Klicka på ett steg för att redigera innehållet.
            </div>
            {STEG.map(steg => (
              <Steg
                key={steg.nr}
                steg={steg}
                isOpen={openSteg === steg.nr}
                onToggle={() => setOpenSteg(openSteg === steg.nr ? null : steg.nr)}
              />
            ))}
          </div>
        )}

        {tab === 'aktorer' && <Aktorer />}
        {tab === 'ekonomi' && <Ekonomi />}
        {tab === 'risk' && <Riskanalys />}
        {tab === 'recon-next' && <ReconNext />}

      </main>

      <footer className="text-center text-xs text-gray-400 py-6 no-print">
        Status: {META.status} · {new Date().toLocaleDateString('sv-SE')}
      </footer>
    </div>
  )
}
