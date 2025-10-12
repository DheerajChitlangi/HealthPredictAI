import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Heart, Activity, Stethoscope, Globe, Mic } from 'lucide-react'
import SymptomAnalyzer from './components/SymptomAnalyzer'
import HealthRiskPredictor from './components/HealthRiskPredictor'
import ConsultRecommender from './components/ConsultRecommender'

function App() {
  const { t, i18n } = useTranslation()
  const [activeTab, setActiveTab] = useState('symptom')

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en')
  }

  return (
    <div className="min-h-screen pb-10">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-green-500 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Heart className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">{t('appName')}</h1>
                <p className="text-blue-100">{t('tagline')}</p>
              </div>
            </div>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
            >
              <Globe className="w-5 h-5" />
              <span className="font-semibold">{i18n.language === 'en' ? 'हिंदी' : 'English'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 mt-8">
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => setActiveTab('symptom')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'symptom'
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Stethoscope className="w-5 h-5" />
            {t('symptomAnalyzer')}
          </button>
          <button
            onClick={() => setActiveTab('risk')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'risk'
                ? 'bg-green-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Activity className="w-5 h-5" />
            {t('healthRiskPredictor')}
          </button>
          <button
            onClick={() => setActiveTab('consult')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'consult'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Heart className="w-5 h-5" />
            {t('consultRecommender')}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 mt-8">
        {activeTab === 'symptom' && <SymptomAnalyzer />}
        {activeTab === 'risk' && <HealthRiskPredictor />}
        {activeTab === 'consult' && <ConsultRecommender />}
      </main>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-600 text-sm">
        <p>⚠️ This is an AI-powered tool for preliminary assessment only.</p>
        <p>Always consult a qualified healthcare professional for medical advice.</p>
      </footer>
    </div>
  )
}

export default App
