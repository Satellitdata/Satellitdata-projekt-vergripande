import { ExternalLink, Scan, Clock, Scale, Lightbulb } from 'lucide-react'

/**
 * Shared spec block used by both DatasetCard (expanded panel) and
 * SourceModal (quick-reference). Renders description, resolution/licence dl,
 * access link, and optionally use-cases and tags.
 *
 * Props:
 *   dataset          – dataset object
 *   showDescription  – whether to render the description paragraph (default true)
 *   showUseCases     – whether to render the use-cases list (default false)
 *   showTags         – whether to render the tag chips (default false)
 */
export default function DatasetDetail({
  dataset,
  showDescription = true,
  showUseCases = false,
  showTags = false,
}) {
  return (
    <div className="space-y-5">
      {showDescription && (
        <p className="text-sm text-gray-400 leading-relaxed font-light">
          {dataset.description}
        </p>
      )}

      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
        <div>
          <dt className="text-gray-500 flex items-center gap-1.5 text-xs mb-0.5">
            <Scan className="w-3.5 h-3.5" /> Spatial upplösning
          </dt>
          <dd className="text-white font-medium">{dataset.spatialResolution}</dd>
        </div>
        <div>
          <dt className="text-gray-500 flex items-center gap-1.5 text-xs mb-0.5">
            <Clock className="w-3.5 h-3.5" /> Temporal upplösning
          </dt>
          <dd className="text-white font-medium">{dataset.temporalResolution}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-gray-500 flex items-center gap-1.5 text-xs mb-0.5">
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
        onClick={(e) => e.stopPropagation()}
      >
        Åtkomst / ladda ner
        <ExternalLink className="w-3.5 h-3.5" />
      </a>

      {showUseCases && dataset.useCases?.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5" /> Omvärldsspaning · möjliga användningsområden
          </h4>
          <div className="space-y-3">
            {dataset.useCases.map((uc, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-elevated/80 border border-edge">
                <span className="inline-block text-[10px] font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full mb-2 uppercase tracking-wider">
                  {uc.category}
                </span>
                <h5 className="text-sm font-medium text-white mb-1">{uc.title}</h5>
                <p className="text-xs text-gray-500 leading-relaxed font-light">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {showTags && dataset.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-5 border-t border-edge">
          {dataset.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 bg-elevated text-gray-500 text-xs rounded-md border border-edge"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
