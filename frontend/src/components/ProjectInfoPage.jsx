import { useState } from 'react'
import ReconProjectInfo from './ReconProjectInfo'
import StyrgruppAgenda from './StyrgruppAgenda'
import ProjectUseCases from './ProjectUseCases'
import TechnicalCapabilities from './TechnicalCapabilities'
import GovernanceRoadmap from './GovernanceRoadmap'
import TechnicalArchitecture from './TechnicalArchitecture'
import InformationModel from './InformationModel'
import PreSprintBoard from './PreSprintBoard'
import Team from './Team'

const TABS = [
  { id: 'om',            label: 'Om projektet' },
  { id: 'agenda',        label: 'Styrgruppsmöte' },
  { id: 'usecase',       label: 'Use cases' },
  { id: 'infomodel',     label: 'Informationsmodell' },
  { id: 'architecture',  label: 'Teknisk arkitektur' },
  { id: 'capabilities',  label: 'Tekniska förmågor' },
  { id: 'governance',    label: 'Governance-färdplan' },
  { id: 'sprint',        label: 'Pre-sprint board' },
  { id: 'team',          label: 'Team' },
]

export default function ProjectInfoPage() {
  const [activeTab, setActiveTab] = useState('om')

  return (
    <div>
      {/* Sticky tab bar */}
      <div className="sticky top-16 z-40 bg-surface/95 backdrop-blur border-b border-edge">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-2">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className={`shrink-0 px-5 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-accent bg-accent/10 border border-accent/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {activeTab === 'om'            && <ReconProjectInfo />}
      {activeTab === 'agenda'        && <StyrgruppAgenda />}
      {activeTab === 'sprint'        && <PreSprintBoard />}
      {activeTab === 'usecase'       && <ProjectUseCases />}
      {activeTab === 'infomodel'     && <InformationModel />}
      {activeTab === 'architecture'  && <TechnicalArchitecture />}
      {activeTab === 'capabilities'  && <TechnicalCapabilities />}
      {activeTab === 'governance'    && <GovernanceRoadmap />}
      {activeTab === 'team'          && <Team />}
    </div>
  )
}
