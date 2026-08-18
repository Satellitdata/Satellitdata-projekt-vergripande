import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import ScopeVisualization from './components/ScopeVisualization'
import Ecosystem from './components/Ecosystem'
import DatasetCatalog from './components/DatasetCatalog'
import UseCases from './components/UseCases'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ProjectInfoPage from './components/ProjectInfoPage'
import ContextBrokerPrototype from './components/ContextBrokerPrototype'

export default function App() {
  const [page, setPage] = useState(() => sessionStorage.getItem('page') || 'home')

  function navigateTo(target) {
    sessionStorage.setItem('page', target)
    setPage(target)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-deep font-body">
      <Header currentPage={page} onNavigate={navigateTo} />
      <main>
        {page === 'home' ? (
          <>
            <Hero />
            <Introduction />
            <ScopeVisualization />
            <Ecosystem />
            <UseCases />
            <DatasetCatalog />
          </>
        ) : page === 'prototype' ? (
          <ContextBrokerPrototype />
        ) : (
          <ProjectInfoPage />
        )}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
