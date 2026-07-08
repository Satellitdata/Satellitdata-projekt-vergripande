import { useState, useEffect, useRef, useCallback } from 'react'
import { MapContainer, TileLayer, FeatureGroup, Rectangle, Marker, Popup, useMap } from 'react-leaflet'
import { EditControl } from 'react-leaflet-draw'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-draw/dist/leaflet.draw.css'
import { appendToStream, projectEntities, readAll, entityUrl } from '../store/eventStore'

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const ENTITY_COLORS = {
  Area: '#00c8ff',
  Tree: '#34d399',
  Path: '#a78bfa',
}

const ENTITY_TYPES = ['Area', 'Tree', 'Path']

function uuid4short() {
  return Math.random().toString(36).slice(2, 8)
}

// Panel showing API representation of selected entity
function ApiPanel({ entity }) {
  if (!entity) return (
    <div className="text-gray-500 text-xs italic p-3">Välj en entitet för att se API-representation</div>
  )
  const url = entityUrl(entity.entityType, entity.entityId)
  const response = {
    entityType: entity.entityType,
    entityId: entity.entityId,
    attributes: Object.fromEntries(
      Object.entries(entity).filter(([k]) =>
        !['entityType', 'entityId', 'streamName', '_updatedAt'].includes(k)
      )
    ),
    links: {
      self:   { href: url,           allow: ['GET'] },
      events: { href: `${url}/events`, allow: ['GET', 'POST'] },
    }
  }
  return (
    <pre className="text-xs text-green-300 bg-black/40 rounded p-3 overflow-auto max-h-64 leading-relaxed">
      {JSON.stringify(response, null, 2)}
    </pre>
  )
}

// Map drawing controller
function DrawControl({ onCreated }) {
  return (
    <FeatureGroup>
      <EditControl
        position="topleft"
        onCreated={onCreated}
        draw={{
          rectangle: { shapeOptions: { color: '#00c8ff', weight: 2 } },
          polygon: { shapeOptions: { color: '#00c8ff', weight: 2 } },
          polyline: { shapeOptions: { color: '#a78bfa', weight: 3 } },
          marker: true,
          circle: false,
          circlemarker: false,
        }}
        edit={{ edit: false, remove: false }}
      />
    </FeatureGroup>
  )
}

export default function ContextBrokerPrototype() {
  const [entities, setEntities] = useState([])
  const [eventLog, setEventLog] = useState([])
  const [selectedEntity, setSelectedEntity] = useState(null)
  const [pendingLayer, setPendingLayer] = useState(null)
  const [pendingGeometry, setPendingGeometry] = useState(null)
  const [entityType, setEntityType] = useState('Area')
  const [entityName, setEntityName] = useState('')
  const [activeTab, setActiveTab] = useState('entities') // 'entities' | 'events' | 'api'
  const mapRef = useRef()

  function refresh() {
    setEntities(projectEntities())
    setEventLog(readAll())
  }

  function handleCreated(e) {
    const { layerType, layer } = e
    let geometry = null
    if (layerType === 'rectangle' || layerType === 'polygon') {
      geometry = { type: 'Polygon', coordinates: layer.getLatLngs()[0].map(ll => [ll.lng, ll.lat]) }
    } else if (layerType === 'polyline') {
      geometry = { type: 'LineString', coordinates: layer.getLatLngs().map(ll => [ll.lng, ll.lat]) }
    } else if (layerType === 'marker') {
      const ll = layer.getLatLng()
      geometry = { type: 'Point', coordinates: [ll.lng, ll.lat] }
    }
    setPendingLayer(layer)
    setPendingGeometry(geometry)
    setEntityName('')
    // Auto-suggest type based on shape
    if (layerType === 'marker') setEntityType('Tree')
    else if (layerType === 'polyline') setEntityType('Path')
    else setEntityType('Area')
  }

  function confirmEntity() {
    if (!pendingGeometry) return
    const id = uuid4short()
    const name = entityName.trim() || `${entityType}-${id}`
    appendToStream(entityType, id, 'EntityCreated', {
      name,
      geometry: pendingGeometry,
      ...(entityType === 'Area' ? { role: 'fastighetstomt' } : {}),
    })
    setPendingLayer(null)
    setPendingGeometry(null)
    setEntityName('')
    refresh()
  }

  function cancelPending() {
    if (pendingLayer && mapRef.current) {
      mapRef.current.removeLayer(pendingLayer)
    }
    setPendingLayer(null)
    setPendingGeometry(null)
  }

  function deleteEntity(entity) {
    appendToStream(entity.entityType, entity.entityId, 'EntityDeleted', { reason: 'user' })
    if (selectedEntity?.entityId === entity.entityId) setSelectedEntity(null)
    refresh()
  }

  // geometry → center for display
  function geomCenter(geom) {
    if (!geom) return null
    if (geom.type === 'Point') return [geom.coordinates[1], geom.coordinates[0]]
    if (geom.type === 'Polygon') {
      const coords = geom.coordinates
      const lat = coords.reduce((s, c) => s + c[1], 0) / coords.length
      const lng = coords.reduce((s, c) => s + c[0], 0) / coords.length
      return [lat, lng]
    }
    if (geom.type === 'LineString') {
      const mid = Math.floor(geom.coordinates.length / 2)
      return [geom.coordinates[mid][1], geom.coordinates[mid][0]]
    }
    return null
  }

  const typeColor = (t) => ENTITY_COLORS[t] || '#fff'

  return (
    <div className="min-h-screen bg-deep flex flex-col" style={{ paddingTop: '4rem' }}>
      {/* Header bar */}
      <div className="border-b border-edge bg-surface px-6 py-3 flex items-center gap-4">
        <span className="font-display text-accent font-semibold tracking-wide text-sm uppercase">
          Context Broker · Prototyp
        </span>
        <span className="text-xs text-gray-500">Append-only · KurrentDB-struktur · POST-only API</span>
        <div className="ml-auto flex items-center gap-2 text-xs text-gray-400">
          <span className="w-2 h-2 rounded-full bg-success inline-block"></span>
          {eventLog.length} events · {entities.length} entiteter
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 7rem)' }}>

        {/* Map */}
        <div className="flex-1 relative">
          <MapContainer
            center={[59.33, 18.07]}
            zoom={13}
            style={{ height: '100%', width: '100%', background: '#0c1222' }}
            ref={mapRef}
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            />
            <DrawControl onCreated={handleCreated} />
          </MapContainer>

          {/* Pending entity form overlay */}
          {pendingGeometry && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] bg-elevated border border-edge rounded-xl shadow-2xl p-4 flex flex-col gap-3 w-80">
              <div className="text-xs text-accent font-semibold uppercase tracking-wide">Ny entitet</div>
              <div className="flex gap-2">
                {ENTITY_TYPES.map(t => (
                  <button
                    key={t}
                    onClick={() => setEntityType(t)}
                    className="flex-1 py-1 rounded text-xs font-medium transition-all"
                    style={{
                      background: entityType === t ? typeColor(t) + '22' : 'transparent',
                      color: entityType === t ? typeColor(t) : '#6b7280',
                      border: `1px solid ${entityType === t ? typeColor(t) + '66' : '#ffffff11'}`,
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input
                className="bg-black/30 border border-edge rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 outline-none focus:border-accent/50"
                placeholder={`Namn (valfritt)`}
                value={entityName}
                onChange={e => setEntityName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && confirmEntity()}
                autoFocus
              />
              <div className="text-xs text-gray-500 font-mono bg-black/20 rounded px-2 py-1">
                POST /entities/{entityType}/<span className="text-accent">…</span>/events
              </div>
              <div className="flex gap-2">
                <button
                  onClick={confirmEntity}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30 transition-all"
                >
                  Bekräfta
                </button>
                <button
                  onClick={cancelPending}
                  className="flex-1 py-2 rounded-lg text-xs font-medium text-gray-400 border border-edge hover:bg-white/5 transition-all"
                >
                  Avbryt
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right panel */}
        <div className="w-80 flex flex-col border-l border-edge bg-surface overflow-hidden">

          {/* Tabs */}
          <div className="flex border-b border-edge">
            {[['entities', 'Entiteter'], ['events', 'Event-logg'], ['api', 'API']].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className="flex-1 py-2.5 text-xs font-medium transition-colors"
                style={{
                  color: activeTab === id ? '#00c8ff' : '#6b7280',
                  borderBottom: activeTab === id ? '1px solid #00c8ff' : '1px solid transparent',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Entities tab */}
          {activeTab === 'entities' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {entities.length === 0 && (
                <div className="text-center text-gray-600 text-xs mt-8">
                  Rita en form på kartan för att skapa en entitet
                </div>
              )}
              {entities.map(entity => (
                <div
                  key={entity.streamName}
                  onClick={() => { setSelectedEntity(entity); setActiveTab('api') }}
                  className="rounded-lg p-3 cursor-pointer border transition-all"
                  style={{
                    background: selectedEntity?.streamName === entity.streamName ? typeColor(entity.entityType) + '11' : '#ffffff05',
                    borderColor: selectedEntity?.streamName === entity.streamName ? typeColor(entity.entityType) + '44' : '#ffffff0a',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: typeColor(entity.entityType) }}
                      />
                      <span className="text-sm text-white font-medium truncate">{entity.name || entity.entityId}</span>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); deleteEntity(entity) }}
                      className="text-gray-600 hover:text-rose text-xs px-1.5 transition-colors"
                      title="Ta bort (appendar EntityDeleted-event)"
                    >
                      ×
                    </button>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{ background: typeColor(entity.entityType) + '20', color: typeColor(entity.entityType) }}
                    >
                      {entity.entityType}
                    </span>
                    <span className="text-xs text-gray-600 font-mono">{entity.geometry?.type}</span>
                  </div>
                  <div className="mt-1 text-xs text-gray-600 font-mono truncate">
                    /entities/{entity.entityType}/{entity.entityId}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Event log tab */}
          {activeTab === 'events' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {eventLog.length === 0 && (
                <div className="text-center text-gray-600 text-xs mt-8">Inga events ännu</div>
              )}
              {[...eventLog].reverse().map(ev => (
                <div key={ev.eventId} className="rounded-lg p-3 bg-black/20 border border-edge">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-accent">{ev.eventType}</span>
                    <span className="text-xs text-gray-600">#{ev.globalPosition}</span>
                  </div>
                  <div className="text-xs text-gray-500 font-mono truncate">{ev.streamName}</div>
                  <div className="text-xs text-gray-600 mt-0.5">{ev.metadata.recordedAt.slice(11, 19)}</div>
                </div>
              ))}
            </div>
          )}

          {/* API tab */}
          {activeTab === 'api' && (
            <div className="flex-1 overflow-y-auto p-3">
              <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide font-semibold">
                {selectedEntity
                  ? `GET /entities/${selectedEntity.entityType}/${selectedEntity.entityId}`
                  : 'Välj en entitet'}
              </div>
              <ApiPanel entity={selectedEntity} />
              {selectedEntity && (
                <div className="mt-3 rounded-lg border border-edge p-3 bg-black/20">
                  <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-2">Eventhistorik</div>
                  {readAll()
                    .filter(e => e.entityId === selectedEntity.entityId)
                    .map(e => (
                      <div key={e.eventId} className="text-xs text-gray-400 py-1 border-b border-edge/50 last:border-0">
                        <span className="text-accent">{e.eventType}</span>
                        <span className="text-gray-600 ml-2">{e.metadata.recordedAt.slice(11, 19)}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
