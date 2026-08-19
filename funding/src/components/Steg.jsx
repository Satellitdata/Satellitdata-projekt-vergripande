import StatusBadge from './StatusBadge'

// Renders markdown-like bold (**text**) and newlines
function RichText({ text }) {
  const lines = text.split('\n')
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />
        const parts = line.split(/(\*\*[^*]+\*\*)/g)
        return (
          <p key={i} className={line.startsWith('**') && line.endsWith('**') ? 'font-bold mt-3' : ''}>
            {parts.map((p, j) =>
              p.startsWith('**') && p.endsWith('**')
                ? <strong key={j}>{p.slice(2, -2)}</strong>
                : p
            )}
          </p>
        )
      })}
    </div>
  )
}

export default function Steg({ steg, isOpen, onToggle }) {
  return (
    <div className="border border-gray-300 rounded-lg mb-4 overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-4 p-4 bg-white hover:bg-gray-50 text-left"
      >
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slu-dark text-white flex items-center justify-center font-bold text-lg">
          {steg.nr}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h3 className="font-bold text-gray-900">{steg.rubrik}</h3>
            <StatusBadge status={steg.status} />
          </div>
          <p className="text-sm text-gray-500 italic">{steg.beskrivning}</p>
        </div>
        <span className="text-gray-400 text-xl mt-1">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="px-6 pb-6 pt-2 bg-white border-t border-gray-100">
          <div className="prose max-w-none text-sm leading-relaxed">
            <RichText text={steg.innehall} />
          </div>
        </div>
      )}
    </div>
  )
}
