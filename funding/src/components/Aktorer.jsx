import { META } from '../data/ansokan'

const PARTNERS = [
  { namn: 'SLU', roll: 'Huvudsökande', typ: 'Universitet', kontakt: 'Harald Klein, Hanna Fors' },
  { namn: 'Sundsvalls kommun', roll: 'Behovsägare & testbädd', typ: 'Myndighet', kontakt: 'Park- och naturförvaltningen' },
  { namn: 'Techseed AB', roll: 'Teknisk utveckling', typ: 'Företag', kontakt: 'Malin Lampa' },
  { namn: 'BruhnBruhn Innovation', roll: 'AI & fjärranalys', typ: 'Företag', kontakt: 'Teknisk projektledare' },
]

export default function Aktorer() {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6 mb-6">
      <h2 className="text-xl font-bold text-slu-dark mb-4">Aktörskonstellation och projektroller</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PARTNERS.map((p) => (
          <div key={p.namn} className="border border-gray-200 rounded p-4 bg-slu-light">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-slu-dark">{p.namn}</span>
              {p.namn === 'SLU' && (
                <span className="text-xs bg-slu-dark text-white px-2 py-0.5 rounded">Huvudsökande</span>
              )}
            </div>
            <p className="text-sm text-gray-700"><strong>Roll:</strong> {p.roll}</p>
            <p className="text-sm text-gray-700"><strong>Typ:</strong> {p.typ}</p>
            <p className="text-sm text-gray-500"><strong>Kontakt:</strong> {p.kontakt}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
