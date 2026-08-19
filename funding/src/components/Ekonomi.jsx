import { TIDPLAN, KOSTNADSPLAN } from '../data/ansokan'

export default function Ekonomi() {
  const total = KOSTNADSPLAN.reduce((s, r) => s + r.kostnad, 0)
  const sokta = KOSTNADSPLAN.filter(r => r.typ !== 'Egenfinansiering').reduce((s, r) => s + r.kostnad, 0)
  const egen = KOSTNADSPLAN.filter(r => r.typ === 'Egenfinansiering').reduce((s, r) => s + r.kostnad, 0)

  return (
    <div className="space-y-6">
      {/* Tidplan */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h2 className="text-xl font-bold text-slu-dark mb-4">Tidplan</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slu-dark text-white">
                <th className="text-left p-3">Fas</th>
                <th className="text-left p-3">Period</th>
                <th className="text-left p-3">Arbetspaket</th>
                <th className="text-right p-3">Budget</th>
              </tr>
            </thead>
            <tbody>
              {TIDPLAN.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-slu-light' : 'bg-white'}>
                  <td className="p-3">{row.fas}</td>
                  <td className="p-3 text-gray-600">{row.period}</td>
                  <td className="p-3 text-gray-600">{row.ap}</td>
                  <td className="p-3 text-right font-mono">{row.budget}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Kostnadsplan */}
      <div className="bg-white border border-gray-300 rounded-lg p-6">
        <h2 className="text-xl font-bold text-slu-dark mb-4">Kostnadsplan</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slu-dark text-white">
                <th className="text-left p-3">Kostnadspost</th>
                <th className="text-left p-3">Typ</th>
                <th className="text-right p-3">Belopp (tkr)</th>
              </tr>
            </thead>
            <tbody>
              {KOSTNADSPLAN.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-slu-light' : 'bg-white'}>
                  <td className="p-3">{row.post}</td>
                  <td className="p-3 text-gray-600">{row.typ}</td>
                  <td className={`p-3 text-right font-mono ${row.typ === 'Egenfinansiering' ? 'text-blue-700' : ''}`}>
                    {row.kostnad.toLocaleString('sv-SE')}
                  </td>
                </tr>
              ))}
              <tr className="bg-slu-dark text-white font-bold">
                <td className="p-3" colSpan={2}>Total projektkostnad</td>
                <td className="p-3 text-right font-mono">{total.toLocaleString('sv-SE')}</td>
              </tr>
              <tr className="bg-slu-green text-white">
                <td className="p-3" colSpan={2}>Varav sökt från Rymdstyrelsen</td>
                <td className="p-3 text-right font-mono">{sokta.toLocaleString('sv-SE')}</td>
              </tr>
              <tr className="bg-blue-700 text-white">
                <td className="p-3" colSpan={2}>Varav egenfinansiering</td>
                <td className="p-3 text-right font-mono">{egen.toLocaleString('sv-SE')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          * Belopp i tkr (tusen kronor). Sökt belopp från Rymdstyrelsen: {sokta.toLocaleString('sv-SE')} tkr (max 5 000 tkr per projekt). Egenfinansiering redovisas separat och ingår ej i sökt belopp.
        </p>
      </div>
    </div>
  )
}
