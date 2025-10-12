import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Phone, MapPin, Clock, Star, AlertTriangle } from 'lucide-react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function ConsultRecommender() {
  const { t, i18n } = useTranslation()
  const [condition, setCondition] = useState('')
  const [severity, setSeverity] = useState('moderate')
  const [results, setResults] = useState(null)

  const commonConditions = [
    'Common Cold', 'Influenza (Flu)', 'COVID-19', 'Diabetes (Type 2)',
    'Hypertension', 'Migraine', 'Gastritis', 'Asthma', 'Anxiety Disorder'
  ]

  const fetchRecommendations = async () => {
    if (!condition) {
      alert(i18n.language === 'hi' ? 'कृपया स्थिति चुनें' : 'Please select a condition')
      return
    }

    try {
      const response = await axios.post(`${API_URL}/api/recommend-consult`, {
        condition,
        severity,
        language: i18n.language
      })
      setResults(response.data)
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      alert(i18n.language === 'hi' ? 'त्रुटि हुई। कृपया पुनः प्रयास करें।' : 'Error occurred. Please try again.')
    }
  }

  const getUrgencyColor = (urgency) => {
    if (urgency.includes('IMMEDIATE')) return 'bg-red-100 text-red-800 border-red-300'
    if (urgency.includes('URGENT')) return 'bg-orange-100 text-orange-800 border-orange-300'
    if (urgency.includes('Soon')) return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    return 'bg-green-100 text-green-800 border-green-300'
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Phone className="w-6 h-6 text-purple-600" />
          {t('consultRecommender')}
        </h2>

        {/* Input Section */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {i18n.language === 'hi' ? 'स्थिति चुनें' : 'Select Condition'}
            </label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="input-field"
            >
              <option value="">{i18n.language === 'hi' ? 'चुनें...' : 'Select...'}</option>
              {commonConditions.map(cond => (
                <option key={cond} value={cond}>{cond}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('severity')}
            </label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="input-field"
            >
              <option value="mild">Mild</option>
              <option value="moderate">Moderate</option>
              <option value="severe">Severe</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <button
            onClick={fetchRecommendations}
            className="btn-primary w-full"
          >
            {t('consultDoctor')}
          </button>
        </div>

        {/* Results Section */}
        {results && (
          <div className="mt-8 space-y-6 border-t pt-6">
            {/* Specialist & Urgency */}
            <div className="space-y-3">
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  {i18n.language === 'hi' ? 'विशेषज्ञ की आवश्यकता' : 'Specialist Required'}
                </p>
                <p className="text-xl font-bold text-purple-600">{results.specialist_type}</p>
              </div>

              <div className={`p-4 rounded-lg border-2 ${getUrgencyColor(results.urgency)}`}>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="font-bold">{results.urgency}</span>
                </div>
              </div>
            </div>

            {/* Emergency Contacts */}
            {results.emergency_contacts && results.emergency_contacts.length > 0 && (
              <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
                <h4 className="font-semibold text-red-800 mb-3 flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  {t('emergencyContacts')}
                </h4>
                <ul className="space-y-2">
                  {results.emergency_contacts.map((contact, index) => (
                    <li key={index} className="text-red-700 font-medium">{contact}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Online Doctors */}
            {results.online_doctors && results.online_doctors.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">{t('onlineDoctors')}</h4>
                <div className="space-y-3">
                  {results.online_doctors.map((doctor, index) => (
                    <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h5 className="font-bold text-gray-800">{doctor.name}</h5>
                          <p className="text-sm text-gray-600">{doctor.experience}</p>
                        </div>
                        <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded">
                          <Star className="w-4 h-4 text-yellow-600 fill-yellow-600" />
                          <span className="text-sm font-semibold">{doctor.rating}</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-3">
                        <div className="space-y-1">
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {doctor.available}
                          </p>
                          <p className="text-lg font-bold text-green-600">{doctor.fee}</p>
                        </div>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          {t('bookConsultation')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Nearby Clinics */}
            {results.nearby_clinics && results.nearby_clinics.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">{t('nearbyClinics')}</h4>
                <div className="space-y-3">
                  {results.nearby_clinics.map((clinic, index) => (
                    <div key={index} className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h5 className="font-bold text-gray-800">{clinic.name}</h5>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                        <MapPin className="w-4 h-4" />
                        {clinic.address}
                      </p>
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-sm text-gray-600">{clinic.distance}</span>
                        <a
                          href={`tel:${clinic.phone}`}
                          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                        >
                          <Phone className="w-4 h-4" />
                          {t('call')}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ConsultRecommender
