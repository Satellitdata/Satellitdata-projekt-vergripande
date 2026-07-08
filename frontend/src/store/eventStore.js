// Append-only event store – KurrentDB-inspired
// Stream name: "{EntityType}-{EntityId}"
// Internal identity: globalPosition (never exposed externally)
// Entity ID in UI is a domain identifier, not a DB primary key

let globalLog = []      // append-only, never spliced
let position = 0

function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16)
  })
}

export function appendToStream(entityType, entityId, eventType, data) {
  const event = {
    eventId: uuid(),                            // internal – never UI primary key
    streamName: `${entityType}-${entityId}`,
    entityType,
    entityId,
    eventType,
    data,
    metadata: { recordedAt: new Date().toISOString() },
    globalPosition: position++,                 // monotonically increasing offset
  }
  globalLog = [...globalLog, event]             // append-only – never splice
  return event
}

export function readStream(entityType, entityId) {
  const stream = `${entityType}-${entityId}`
  return globalLog.filter(e => e.streamName === stream)
}

export function readAll(fromPosition = 0) {
  return globalLog.slice(fromPosition)
}

// Project current state of all entities from the log
export function projectEntities(atTime = null) {
  const map = {}
  const events = atTime
    ? globalLog.filter(e => e.metadata.recordedAt <= atTime)
    : globalLog

  for (const e of events) {
    const key = e.streamName
    if (!map[key]) {
      map[key] = { entityType: e.entityType, entityId: e.entityId, streamName: key }
    }
    if (e.eventType === 'EntityCreated' || e.eventType === 'AttributeUpdated') {
      map[key] = { ...map[key], ...e.data, _updatedAt: e.metadata.recordedAt }
    }
    if (e.eventType === 'EntityDeleted') {
      map[key]._deleted = true
      map[key]._deletedAt = e.metadata.recordedAt
    }
  }
  return Object.values(map).filter(e => !e._deleted)
}

// API URL helper – the URL is the entity's identity externally
export function entityUrl(entityType, entityId) {
  return `/entities/${entityType}/${entityId}`
}
