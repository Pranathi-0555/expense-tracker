import { useState, useEffect } from 'react'
import './CurrencyConverter.css'

// Supported currencies for conversion
const CURRENCIES = [
  { code: 'INR', label: '🇮🇳 INR — Indian Rupee' },
  { code: 'EUR', label: '🇪🇺 EUR — Euro' },
  { code: 'GBP', label: '🇬🇧 GBP — British Pound' },
  { code: 'JPY', label: '🇯🇵 JPY — Japanese Yen' },
  { code: 'AUD', label: '🇦🇺 AUD — Australian Dollar' },
  { code: 'CAD', label: '🇨🇦 CAD — Canadian Dollar' },
]

// Format number with locale-specific currency display
function formatConverted(amount, currencyCode) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export default function CurrencyConverter({ totalAmount }) {
  const [targetCurrency, setTargetCurrency] = useState('INR')
  const [rate, setRate]         = useState(null)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  // Fetch exchange rate whenever the target currency changes
  useEffect(() => {
    let cancelled = false // prevent state updates after unmount

    async function fetchRate() {
      setLoading(true)
      setError(null)

      try {
        // Frankfurter API: base is always USD
        const res = await fetch(
          `https://open.er-api.com/v6/latest/USD`
        )

        if (!res.ok) throw new Error(`API error: ${res.status}`)

        const data = await res.json()

        if (!cancelled) {
          setRate(data.rates[targetCurrency])
          setLastUpdated(new Date().toLocaleTimeString())
        }
      } catch (err) {
        if (!cancelled) {
          setError('Could not fetch exchange rate. Showing cached data if available.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchRate()

    // Refresh rate every 5 minutes automatically
    const interval = setInterval(fetchRate, 5 * 60 * 1000)

    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [targetCurrency])

  const convertedAmount = rate !== null ? totalAmount * rate : null

  return (
    <div className="card currency-card">
      <h2 className="card-title">
        <span className="title-icon">🌍</span>
        Currency Converter
      </h2>

      {/* Currency Selector */}
      <div className="form-group">
        <label className="form-label" htmlFor="currency-select">Convert total to</label>
        <select
          id="currency-select"
          className="form-select"
          value={targetCurrency}
          onChange={e => setTargetCurrency(e.target.value)}
        >
          {CURRENCIES.map(c => (
            <option key={c.code} value={c.code}>{c.label}</option>
          ))}
        </select>
      </div>

      {/* Result Display */}
      <div className="conversion-result">
        {/* USD Base */}
        <div className="conversion-row base-row">
          <span className="conv-label">USD Total</span>
          <span className="conv-value base-value">
            ${totalAmount.toFixed(2)}
          </span>
        </div>

        <div className="conversion-divider">
          {loading ? (
            <span className="loading-spinner" aria-label="Loading...">⟳</span>
          ) : (
            <span className="arrow-icon">↓</span>
          )}
          {rate && !loading && (
            <span className="rate-badge">1 USD = {rate.toFixed(4)} {targetCurrency}</span>
          )}
        </div>

        {/* Converted Value */}
        <div className="conversion-row result-row">
          <span className="conv-label">{targetCurrency} Equivalent</span>
          {error ? (
            <span className="conv-error">⚠ API unavailable</span>
          ) : loading ? (
            <span className="conv-skeleton">Loading...</span>
          ) : convertedAmount !== null ? (
            <span className="conv-value result-value">
              {formatConverted(convertedAmount, targetCurrency)}
            </span>
          ) : null}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <p className="api-error-msg">{error}</p>
      )}

      {/* Last Updated */}
      {lastUpdated && !error && (
        <p className="last-updated">Rate updated at {lastUpdated}</p>
      )}
    </div>
  )
}
