import { create } from 'zustand'
import axios from 'axios'

const API_BASE = 'https://didactic-umbrella-w6579vxxrpq25vw4-8000.app.github.dev/api'

// Configure axios to prevent redirects
axios.defaults.maxRedirects = 0
axios.defaults.validateStatus = (status) => status < 400

export const useGameStore = create((set, get) => ({
  // Player state
  player: {
    trust_score: 50,
    security_score: 50,
    privacy_score: 50,
    happiness_score: 50,
    current_level: 1,
    total_score: 0
  },
  
  // Current scenario
  currentScenario: null,
  feedback: null,
  loading: false,
  
  // Actions
  fetchPlayerProfile: async () => {
    set({ loading: true })
    const url = `${API_BASE}/game/profile/`
    console.log('Fetching profile from:', url)
    try {
      const response = await axios.get(url)
      set({ player: response.data, loading: false })
    } catch (error) {
      console.error('Failed to fetch profile:', error)
      set({ loading: false })
    }
  },
  
  fetchScenario: async (level = 1) => {
    set({ loading: true })
    const url = `${API_BASE}/game/scenario/${level}/`
    console.log('Fetching scenario from:', url)
    try {
      const response = await axios.get(url)
      set({ currentScenario: response.data, loading: false })
    } catch (error) {
      console.error('Failed to fetch scenario:', error)
      set({ loading: false })
    }
  },
  
  submitChoice: async (choiceId) => {
    set({ loading: true })
    try {
      const response = await axios.post(`${API_BASE}/game/choice/`, { choice_id: choiceId })
      set({ 
        feedback: response.data,
        player: response.data.new_scores,
        loading: false 
      })
    } catch (error) {
      console.error('Failed to submit choice:', error)
      set({ loading: false })
    }
  },
  
  clearFeedback: () => set({ feedback: null })
}))