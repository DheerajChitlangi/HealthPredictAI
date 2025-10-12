import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Mic, MicOff, Send, AlertCircle } from 'lucide-react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function SymptomAnalyzer() {
  const { t, i18n } = useTranslation()
  const [symptoms, setSymptoms] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [isListening, setIsListening] = useState(false)
  const [recognition, setRecognition] = useState(null)

  const startVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input not supported in your browser')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognitionInstance = new SpeechRecognition()
    recognitionInstance.lang = i18n.language === 'hi' ? 'hi-IN' : 'en-US'
    recognitionInstance.continuous = false
    recognitionInstance.interimResults = false

    recognitionInstance.onstart = () => {
      setIsListening(true)
    }

    recognitionInstance.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setSymptoms(transcript)
      setIsListening(false)
    }

    recognitionInstance.onerror = () => {
      setIsListening(false)
      alert('Voice input error. Please try again.')
    }

    recognitionInstance.onend = () => {
      setIsListening(false)
    }

    recognitionInstance.start()
    setRecognition(recognitionInstance)
  }

  const stopVoiceInput = () => {
    if (recognition) {
      recognition.stop()
    }
    setIsListening(false)
  }

  const analyzeSymptoms = async () => {
    if (!symptoms.trim()) {
      alert(i18n.language === 'hi' ? 'कृपया लक्षण दर्ज करें' : 'Please enter symptoms')
      return
    }

    setLoading(true)
    try {
      const response = await axios.post(`${API_URL}/api/analyze-symptoms`, {
        symptoms: symptoms,
        language: i18n.language
      })
      setResults(response.data)
      
      // Speak results if available
      if ('speechSynthesis' in window && response.data.recommendations.length > 0) {
        const utterance = new SpeechSynthesisUtterance(response.data.recommendations[0])
        utterance.lang = i18n.language === 'hi' ? 'hi-IN' : 'en-US'
        window.speechSynthesis.speak(utterance)
      }
    } catch (error) {
      console.error('Error analyzing symptoms:', error)
      alert(i18n.language === 'hi' ? 'त्रुटि हुई। कृपया पुनः प्रयास करें।' : 'Error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-red-100 text-red-800 border-red-300',
      severe: 'bg-orange-100 text-orange-800 border-orange-300',
      moderate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      mild: 'bg-green-100 text-green-800 border-green-300',
      unknown: 'bg-gray-100 text-gray-800 border-gray-300'
    }
    return colors[severity] || colors.unknown
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <AlertCircle className="w-6 h-6 text-blue-600" />
          {t('symptomAnalyzer')}
        </h2>

        {/* Input Section */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('describeSymptoms')}
            </label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={i18n.language === 'hi' ? 'जैसे: सिरदर्द, बुखार, खांसी...' : 'e.g., headache, fever, cough...'}
              className="input-field min-h-[120px] resize-none"
              disabled={loading}
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={analyzeSymptoms}
              disabled={loading}
              className="btn-primary flex items-center gap-2 flex-1"
            >
              <Send className="w-5 h-5" />
              {loading ? t('analyzing') : t('analyzeSymptoms')}
            </button>
            <button
              onClick={isListening ? stopVoiceInput : startVoiceInput}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
                isListening
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              {isListening ? (i18n.language === 'hi' ? 'रोकें' : 'Stop') : t('useVoice')}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {results && (
          <div className="mt-8 space-y-6">
            <div className="border-t pt-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">{t('results')}</h3>
              
              {/* Severity Badge */}
              <div className="mb-4">
                <span className={`inline-block px-4 py-2 rounded-lg border-2 font-semibold ${getSeverityColor(results.severity)}`}>
                  {t('severity')}: {results.severity.toUpperCase()}
                </span>
              </div>

              {/* Possible Conditions */}
              {results.conditions && results.conditions.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">Possible Conditions:</h4>
                  {results.conditions.map((condition, index) => (
                    <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="flex justify-between items-start mb-2">
                        <h5 className="font-bold text-gray-800">{condition.condition}</h5>
                        <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {condition.confidence}% {t('confidence')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        <strong>Specialty:</strong> {condition.specialty}
                      </p>
                      {condition.matched_symptoms && condition.matched_symptoms.length > 0 && (
                        <p className="text-sm text-gray-600 mt-1">
                          <strong>Matched:</strong> {condition.matched_symptoms.join(', ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Recommendations */}
              {results.recommendations && results.recommendations.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-700 mb-3">{t('recommendations')}</h4>
                  <ul className="space-y-2">
                    {results.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 font-bold">✓</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SymptomAnalyzer
