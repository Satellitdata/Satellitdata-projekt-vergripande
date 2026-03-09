import { useState } from 'react'
import {
  Building2,
  TreePine,
  Droplets,
  ShieldAlert,
  Wind,
  Landmark,
  Layers,
  X,
  ExternalLink,
  Scan,
  Clock,
  Scale,
} from 'lucide-react'
import Reveal from './Reveal'
import datasetsData from '../data/datasets.json'

// Maps source chip labels → dataset id
const sourceToDatasetId = {
  'Sentinel-1': 'sentinel-1',
  'Sentinel-2': 'sentinel-2',
  'Sentinel-3': 'sentinel-3',
  'Sentinel-5P': 'sentinel-5p',
  'Sentinel-5P (TROPOMI)': 'sentinel-5p',
  'Landsat': 'landsat',
  'Landsat 8/9': 'landsat',
  'MODIS/VIIRS': 'modis-viirs',
  'Copernicus DEM': 'copernicus-dem',
  'Planet PlanetScope': 'planet',
  'Planet SkySat': 'planet',
  'Maxar WorldView': 'maxar',
  'ICEYE SAR': 'iceye',
  'Copernicus CLMS': 'clms',
  'Urban Atlas': 'clms',
  'ERA5 (ECMWF)': 'era5',
  'InSAR Sweden (EGMS)': 'insar-sweden',
  'InSAR Sweden': 'insar-sweden',
  'InSAR': 'insar-sweden',
  'SMHI väderdata': 'smhi',
  'SMHI vinddata': 'smhi',
  'SMHI nederbördsdata': 'smhi',
  'SMHI vindriktning och strömdata': 'smhi',
  'Lantmäteriets LiDAR-höjdmodell': 'lantmateriet-lidar',
  'Lantmäteriets LiDAR': 'lantmateriet-lidar',
  'SGI riskkartor': 'sgi-sgu',
  'SGI/SGU geologiska kartor': 'sgi-sgu',
  'SCB demografi': 'scb',
  'SCB demografisk data': 'scb',
  'Copernicus Emergency Management Service': 'copernicus-ems',
}

const datasetsById = Object.fromEntries(
  datasetsData.datasets.map(ds => [ds.id, ds])
)

function SourceModal({ dataset, onClose }) {
  const isFree = dataset.availability === 'free'
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={dataset.name}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Panel */}
      <div className="relative w-full max-w-lg bg-surface border border-edge-light rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-edge">
          <div>
            <div className="flex items-center gap-2.5 mb-1 flex-wrap">
              <h3 className="text-xl font-semibold text-white">{dataset.name}</h3>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                isFree
                  ? 'bg-success/15 text-success border border-success/20'
                  : 'bg-warning/15 text-warning border border-warning/20'
              }`}>
                {isFree ? 'Fri' : 'Kommersiell'}
              </span>
            </div>
            <p className="text-sm text-gray-500">{dataset.provider}</p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Stäng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {/* Body */}
        <div className="p-6 space-y-5">
          <p className="text-sm text-gray-400 leading-relaxed font-light">{dataset.description}</p>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-gray-600 flex items-center gap-1.5 text-xs mb-0.5">
                <Scan className="w-3.5 h-3.5" /> Spatial upplösning
              </dt>
              <dd className="text-white font-medium">{dataset.spatialResolution}</dd>
            </div>
            <div>
              <dt className="text-gray-600 flex items-center gap-1.5 text-xs mb-0.5">
                <Clock className="w-3.5 h-3.5" /> Temporal upplösning
              </dt>
              <dd className="text-white font-medium">{dataset.temporalResolution}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-gray-600 flex items-center gap-1.5 text-xs mb-0.5">
                <Scale className="w-3.5 h-3.5" /> Licens
              </dt>
              <dd className="text-white font-medium">{dataset.license}</dd>
            </div>
          </dl>
          <a
            href={dataset.accessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            Åtkomst / ladda ner
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}

const categoryMeta = {
  'Stadsplanering & samhällsbyggnad': { icon: Building2, accent: 'accent' },
  'Miljö & klimat': { icon: Wind, accent: 'success' },
  'Skog & jordbruk': { icon: TreePine, accent: 'success' },
  'Vattenresurser': { icon: Droplets, accent: 'accent' },
  'Krisberedskap': { icon: ShieldAlert, accent: 'rose' },
  'Infrastruktur': { icon: Landmark, accent: 'warning' },
  'Sammansatta analyser': { icon: Layers, accent: 'violet' },
}

const accentMap = {
  accent: {
    iconBg: 'bg-accent/10', iconText: 'text-accent', border: 'border-accent/30',
    tabActive: 'bg-accent/10 border-accent text-accent',
    tabInactive: 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600',
    cardBorder: 'border-accent/20', cardHover: 'hover:border-accent/40',
  },
  success: {
    iconBg: 'bg-success/10', iconText: 'text-success', border: 'border-success/30',
    tabActive: 'bg-success/10 border-success text-success',
    tabInactive: 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600',
    cardBorder: 'border-success/20', cardHover: 'hover:border-success/40',
  },
  warning: {
    iconBg: 'bg-warning/10', iconText: 'text-warning', border: 'border-warning/30',
    tabActive: 'bg-warning/10 border-warning text-warning',
    tabInactive: 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600',
    cardBorder: 'border-warning/20', cardHover: 'hover:border-warning/40',
  },
  rose: {
    iconBg: 'bg-rose/10', iconText: 'text-rose', border: 'border-rose/30',
    tabActive: 'bg-rose/10 border-rose text-rose',
    tabInactive: 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600',
    cardBorder: 'border-rose/20', cardHover: 'hover:border-rose/40',
  },
  violet: {
    iconBg: 'bg-violet/10', iconText: 'text-violet', border: 'border-violet/30',
    tabActive: 'bg-violet/10 border-violet text-violet',
    tabInactive: 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-600',
    cardBorder: 'border-violet/20', cardHover: 'hover:border-violet/40',
  },
}

function getUseCasesByCategory() {
  const map = {}
  for (const ds of datasetsData.datasets) {
    for (const uc of ds.useCases) {
      if (!map[uc.category]) map[uc.category] = []
      map[uc.category].push({ ...uc, datasetName: ds.name, datasetId: ds.id })
    }
  }
  return map
}

export default function UseCases() {
  const byCategory = getUseCasesByCategory()
  const categories = Object.keys(byCategory)
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [modalDataset, setModalDataset] = useState(null)

  function openSource(src) {
    const id = sourceToDatasetId[src]
    if (id && datasetsById[id]) setModalDataset(datasetsById[id])
  }

  const activeMeta = categoryMeta[activeCategory] || { icon: Building2, accent: 'accent' }
  const c = accentMap[activeMeta.accent] || accentMap.accent
  const ActiveIcon = activeMeta.icon
  const activeUseCases = byCategory[activeCategory] || []

  return (
    <section id="anvandning" className="relative py-24 sm:py-32 bg-deep">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-warning/70 text-xs tracking-[0.25em] uppercase mb-4 font-medium">
              Konkret nytta
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-6 font-bold">
              Kommunala användningsområden
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed font-light">
              Satellitdata kan ge kommuner konkret nytta inom en rad
              verksamhetsområden. Här samlar vi exempel sorterade efter kategori
              – inklusive <span className="text-violet font-medium">sammansatta analyser</span> där
              korsreferering av flera datakällor skapar insikter som ingen enskild källa kan ge.
            </p>
          </div>
        </Reveal>

        {/* Tab bar */}
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => {
              const meta = categoryMeta[cat] || { icon: Building2, accent: 'accent' }
              const colors = accentMap[meta.accent] || accentMap.accent
              const Icon = meta.icon
              const isActive = cat === activeCategory
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive ? colors.tabActive : colors.tabInactive
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{cat}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Active category panel */}
        <div key={activeCategory}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeUseCases.map((uc, idx) => (
              <Reveal key={idx} delay={0.06 * idx}>
                <div className={`h-full p-6 rounded-2xl bg-surface border ${c.cardBorder} ${c.cardHover} transition-colors duration-300`}>
                  <h3 className="text-white font-semibold text-base mb-3 leading-snug">{uc.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light mb-4">{uc.description}</p>
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-widest mb-2 font-medium">Datakällor</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(uc.sources || [uc.datasetName]).map((src, si) => {
                        const hasDataset = !!(sourceToDatasetId[src] && datasetsById[sourceToDatasetId[src]])
                        return hasDataset ? (
                          <button
                            key={si}
                            onClick={() => openSource(src)}
                            className={`text-xs px-2 py-0.5 rounded-md ${c.iconBg} ${c.iconText} font-medium cursor-pointer hover:brightness-125 transition-all underline-offset-2 hover:underline`}
                          >
                            {src}
                          </button>
                        ) : (
                          <span key={si} className={`text-xs px-2 py-0.5 rounded-md ${c.iconBg} ${c.iconText} font-medium opacity-70`}>
                            {src}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {modalDataset && (
        <SourceModal dataset={modalDataset} onClose={() => setModalDataset(null)} />
      )}
    </section>
  )
}
