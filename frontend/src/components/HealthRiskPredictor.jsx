import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Activity, TrendingUp } from 'lucide-react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function HealthRiskPredictor() {
  const { t, i18n } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    weight: '',
    height: '',
    blood_pressure_systolic: '',
    blood_pressure_diastolic: '',
    blood_sugar: '',
    cholesterol: '',
    smoking: false,
    alcohol: false,
    exercise_frequency: '0',
    family_history: []
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleFamilyHistory = (condition) => {
    setFormData(prev => ({
      ...prev,
      family_history: prev.family_history.includes(condition)
        ? prev.family_history.filter(c => c !== condition)
        : [...prev.family_history, condition]
    }))
  }

  const predictRisk = async () => {
    if (!formData.age || !formData.weight || !formData.height) {
      alert(i18n.language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें' : 'Please fill all required fields')
      return
    }

    setLoading(true)
    try {
      const payload = {
        age: parseInt(formData.age),
        gender: formData.gender,
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
        blood_pressure_systolic: formData.blood_pressure_systolic ? parseInt(formData.blood_pressure_systolic) : null,
        blood_pressure_diastolic: formData.blood_pressure_diastolic ? parseInt(formData.blood_pressure_diastolic) : null,
        blood_sugar: formData.blood_sugar ? parseFloat(formData.blood_sugar) : null,
        cholesterol: formData.cholesterol ? parseFloat(formData.cholesterol) : null,
        smoking: formData.smoking,
        alcohol: formData.alcohol,
        exercise_frequency: parseInt(formData.exercise_frequency),
        family_history: formData.family_history
      }

      const response = await axios.post(`${API_URL}/api/predict-health-risk`, payload)
      setResults(response.data)
    } catch (error) {
      console.error('Error predicting risk:', error)
      alert(i18n.language === 'hi' ? 'त्रुटि हुई। कृपया पुनः प्रयास करें।' : 'Error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (risk) => {
    if (risk >= 70) return 'text-red-600 bg-red-100'
    if (risk >= 40) return 'text-orange-600 bg-orange-100'
    return 'text-green-600 bg-green-100'
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Activity className="w-6 h-6 text-green-600" />
          {t('healthRiskPredictor')}
        </h2>

        {/* Form Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('age')} *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="input-field"
              placeholder="25"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('gender')} *</label>
            <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
              <option value="male">{t('male')}</option>
              <option value="female">{t('female')}</option>
              <option value="other">{t('other')}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('weight')} *</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="input-field"
              placeholder="70"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('height')} *</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              className="input-field"
              placeholder="170"
            />
          </div>

          {/* Vitals */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('bloodPressure')} ({t('systolic')})</label>
            <input
              type="number"
              name="blood_pressure_systolic"
              value={formData.blood_pressure_systolic}
              onChange={handleChange}
              className="input-field"
              placeholder="120"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('bloodPressure')} ({t('diastolic')})</label>
            <input
              type="number"
              name="blood_pressure_diastolic"
              value={formData.blood_pressure_diastolic}
              onChange={handleChange}
              className="input-field"
              placeholder="80"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('bloodSugar')}</label>
            <input
              type="number"
              name="blood_sugar"
              value={formData.blood_sugar}
              onChange={handleChange}
              className="input-field"
              placeholder="90"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('cholesterol')}</label>
            <input
              type="number"
              name="cholesterol"
              value={formData.cholesterol}
              onChange={handleChange}
              className="input-field"
              placeholder="180"
            />
          </div>

          {/* Lifestyle */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('exercise')}</label>
            <input
              type="number"
              name="exercise_frequency"
              value={formData.exercise_frequency}
              onChange={handleChange}
              className="input-field"
              min="0"
              max="7"
              placeholder="3"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">{t('smoking')}</label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="smoking"
                checked={formData.smoking}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span>{t('yes')}</span>
            </label>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">{t('alcohol')}</label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="alcohol"
                checked={formData.alcohol}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <span>{t('yes')}</span>
            </label>
          </div>
        </div>

        {/* Family History */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">{t('familyHistory')}</label>
          <div className="flex flex-wrap gap-3">
            {['diabetes', 'hypertension', 'heart disease'].map(condition => (
              <label key={condition} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.family_history.includes(condition)}
                  onChange={() => handleFamilyHistory(condition)}
                  className="w-5 h-5 text-blue-600"
                />
                <span className="capitalize">{t(condition.replace(' ', ''))}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={predictRisk}
          disabled={loading}
          className="btn-secondary w-full mt-6 flex items-center justify-center gap-2"
        >
          <TrendingUp className="w-5 h-5" />
          {loading ? t('predicting') : t('predictRisk')}
        </button>

        {/* Results Section */}
        {results && (
          <div className="mt-8 space-y-6 border-t pt-6">
            <h3 className="text-xl font-bold text-gray-800">{t('riskAssessment')}</h3>

            {/* BMI */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-semibold">{t('bmi')}</span>
                <span className="text-2xl font-bold text-blue-600">{results.bmi}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{results.bmi_category}</p>
            </div>

            {/* Risk Scores */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg ${getRiskColor(results.diabetes_risk)}`}>
                <p className="text-sm font-medium">{t('diabetesRisk')}</p>
                <p className="text-3xl font-bold mt-2">{results.diabetes_risk}%</p>
              </div>
              <div className={`p-4 rounded-lg ${getRiskColor(results.hypertension_risk)}`}>
                <p className="text-sm font-medium">{t('hypertensionRisk')}</p>
                <p className="text-3xl font-bold mt-2">{results.hypertension_risk}%</p>
              </div>
              <div className={`p-4 rounded-lg ${getRiskColor(results.cardiac_risk)}`}>
                <p className="text-sm font-medium">{t('cardiacRisk')}</p>
                <p className="text-3xl font-bold mt-2">{results.cardiac_risk}%</p>
              </div>
            </div>

            {/* Overall Risk */}
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">{t('overallRisk')}</h4>
              <p className="text-2xl font-bold text-purple-600">{results.overall_risk}</p>
            </div>

            {/* Recommendations */}
            <div>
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
          </div>
        )}
      </div>
    </div>
  )
}

export default HealthRiskPredictor
