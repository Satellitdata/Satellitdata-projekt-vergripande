const STATUS_COLORS = {
  KOMPLETT: 'bg-green-100 text-green-800 border-green-300',
  UTKAST: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  PLANERAS: 'bg-blue-100 text-blue-800 border-blue-300',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded border ${STATUS_COLORS[status] || 'bg-gray-100'}`}>
      {status}
    </span>
  )
}
