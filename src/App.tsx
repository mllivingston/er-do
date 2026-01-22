import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import type { Bucket } from './types'
import BucketColumn from './components/BucketColumn'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Test Supabase connection
    const checkConnection = async () => {
      try {
        const { error } = await supabase.from('items').select('count').limit(1)
        if (error) {
          console.error('Supabase connection error:', error)
        }
      } catch (err) {
        console.error('Failed to connect to Supabase:', err)
      } finally {
        setLoading(false)
      }
    }
    checkConnection()
  }, [])

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  const buckets: Bucket[] = ['kids', 'me', 'family']

  return (
    <div className="app">
      <header>
        <h1>2026 To-Do App</h1>
      </header>
      <main className="buckets-container">
        {buckets.map((bucket) => (
          <BucketColumn key={bucket} bucket={bucket} />
        ))}
      </main>
    </div>
  )
}

export default App
