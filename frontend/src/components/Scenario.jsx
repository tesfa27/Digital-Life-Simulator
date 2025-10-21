import { useState } from 'react'
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

const getChoiceIcon = (safetyLevel) => {
  switch (safetyLevel) {
    case 'safe': return <CheckCircle className="w-5 h-5 text-green-600" />
    case 'risky': return <XCircle className="w-5 h-5 text-red-600" />
    default: return <AlertTriangle className="w-5 h-5 text-yellow-600" />
  }
}

const getChoiceStyle = (safetyLevel) => {
  switch (safetyLevel) {
    case 'safe': return 'border-green-200 hover:bg-green-50'
    case 'risky': return 'border-red-200 hover:bg-red-50'
    default: return 'border-yellow-200 hover:bg-yellow-50'
  }
}

export default function Scenario({ scenario, onChoiceSelect, loading }) {
  const [selectedChoice, setSelectedChoice] = useState(null)

  const handleChoiceClick = (choice) => {
    setSelectedChoice(choice.id)
    onChoiceSelect(choice.id)
  }

  if (!scenario) return null

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-2">
          {scenario.scenario_type.charAt(0).toUpperCase() + scenario.scenario_type.slice(1)}
        </span>
        <h3 className="text-xl font-bold text-gray-800">{scenario.title}</h3>
      </div>
      
      <p className="text-gray-600 mb-6 leading-relaxed">{scenario.description}</p>
      
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-700">What do you do?</h4>
        {scenario.choices.map((choice) => (
          <button
            key={choice.id}
            onClick={() => handleChoiceClick(choice)}
            disabled={loading}
            className={`w-full p-4 border-2 rounded-lg text-left transition-all duration-200 ${getChoiceStyle(choice.safety_level)} ${
              selectedChoice === choice.id ? 'ring-2 ring-blue-500' : ''
            } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-start gap-3">
              {getChoiceIcon(choice.safety_level)}
              <span className="text-gray-800">{choice.text}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}