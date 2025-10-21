import { useEffect } from 'react'
import { useGameStore } from './store/gameStore'
import Dashboard from './components/Dashboard'
import Scenario from './components/Scenario'
import Feedback from './components/Feedback'
import './App.css'

function App() {
  const { 
    player, 
    currentScenario, 
    feedback, 
    loading,
    fetchPlayerProfile, 
    fetchScenario, 
    submitChoice, 
    clearFeedback 
  } = useGameStore()

  useEffect(() => {
    fetchPlayerProfile()
    fetchScenario(1)
  }, [])

  const handleChoiceSelect = (choiceId) => {
    submitChoice(choiceId)
  }

  const handleContinue = () => {
    clearFeedback()
    // Fetch next scenario or same level for demo
    fetchScenario(player.current_level)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Digital Life Simulator
          </h1>
          <p className="text-gray-600">
            Every click, post, and password shapes your digital life. Stay secure — or face the consequences.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Dashboard player={player} />
          
          <div>
            {loading ? (
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-2 text-gray-600">Loading...</p>
              </div>
            ) : (
              <Scenario 
                scenario={currentScenario} 
                onChoiceSelect={handleChoiceSelect}
                loading={loading}
              />
            )}
          </div>
        </div>

        <Feedback 
          feedback={feedback} 
          onContinue={handleContinue} 
        />
      </div>
    </div>
  )
}

export default App
