import { Shield, Heart, Eye, Users } from 'lucide-react'

const ScoreBar = ({ label, value, icon: Icon, color }) => (
  <div className="bg-white rounded-lg p-4 shadow-sm">
    <div className="flex items-center gap-2 mb-2">
      <Icon className={`w-5 h-5 ${color}`} />
      <span className="font-medium text-gray-700">{label}</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-3">
      <div 
        className={`h-3 rounded-full transition-all duration-500 ${color.replace('text-', 'bg-')}`}
        style={{ width: `${value}%` }}
      />
    </div>
    <span className="text-sm text-gray-600 mt-1 block">{value}/100</span>
  </div>
)

export default function Dashboard({ player }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Digital Life Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ScoreBar 
          label="Trust Score" 
          value={player.trust_score} 
          icon={Users} 
          color="text-blue-600" 
        />
        <ScoreBar 
          label="Security Score" 
          value={player.security_score} 
          icon={Shield} 
          color="text-green-600" 
        />
        <ScoreBar 
          label="Privacy Score" 
          value={player.privacy_score} 
          icon={Eye} 
          color="text-purple-600" 
        />
        <ScoreBar 
          label="Happiness Score" 
          value={player.happiness_score} 
          icon={Heart} 
          color="text-red-600" 
        />
      </div>
      
      <div className="mt-6 text-center">
        <div className="text-sm text-gray-600">Level {player.current_level}</div>
        <div className="text-lg font-semibold text-gray-800">Total Score: {player.total_score}</div>
      </div>
    </div>
  )
}