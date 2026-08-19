import { RISKER } from '../data/ansokan'

const COLORS = {
  Låg: 'bg-green-100 text-green-800',
  Medel: 'bg-yellow-100 text-yellow-800',
  Hög: 'bg-red-100 text-red-800',
}

export default function Riskanalys() {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-6">
      <h2 className="text-xl font-bold text-slu-dark mb-4">Riskanalys</h2>
      <div className="space-y-4">
        {RISKER.map((r, i) => (
          <div key={i} className="border border-gray-200 rounded p-4">
            <div className="flex items-start justify-between gap-4 mb-2">
              <p className="font-semibold text-gray-900">{r.risk}</p>
              <div className="flex gap-2 flex-shrink-0">
                <span className={`text-xs px-2 py-0.5 rounded font-bold ${COLORS[r.sannolikhet]}`}>
                  S: {r.sannolikhet}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded font-bold ${COLORS[r.konsekvens]}`}>
                  K: {r.konsekvens}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600"><strong>Åtgärd:</strong> {r.atgard}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
