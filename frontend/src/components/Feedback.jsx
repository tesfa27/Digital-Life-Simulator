import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const ImpactItem = ({ label, value, color }) => {
  const Icon = value > 0 ? TrendingUp : value < 0 ? TrendingDown : Minus
  const sign = value > 0 ? '+' : ''
  
  return (
    <div className="flex items-center justify-between p-2 rounded bg-gray-50">
      <span className="text-gray-700">{label}</span>
      <div className={`flex items-center gap-1 ${color}`}>
        <Icon className="w-4 h-4" />
        <span className="font-medium">{sign}{value}</span>
      </div>
    </div>
  )
}

export default function Feedback({ feedback, onContinue }) {
  if (!feedback) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Feedback</h3>
        
        <p className="text-gray-600 mb-6 leading-relaxed">{feedback.feedback}</p>
        
        <div className="space-y-2 mb-6">
          <h4 className="font-semibold text-gray-700 mb-3">Score Changes:</h4>
          <ImpactItem 
            label="Trust" 
            value={feedback.impacts.trust} 
            color={feedback.impacts.trust >= 0 ? 'text-green-600' : 'text-red-600'} 
          />
          <ImpactItem 
            label="Security" 
            value={feedback.impacts.security} 
            color={feedback.impacts.security >= 0 ? 'text-green-600' : 'text-red-600'} 
          />
          <ImpactItem 
            label="Privacy" 
            value={feedback.impacts.privacy} 
            color={feedback.impacts.privacy >= 0 ? 'text-green-600' : 'text-red-600'} 
          />
          <ImpactItem 
            label="Happiness" 
            value={feedback.impacts.happiness} 
            color={feedback.impacts.happiness >= 0 ? 'text-green-600' : 'text-red-600'} 
          />
        </div>
        
        <button
          onClick={onContinue}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Continue
        </button>
      </div>
    </div>
  )
}