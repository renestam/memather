'use client'

import { useState } from 'react'

export default function TestUserPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const createAttempt = async () => {
    setLoading(true)
    setError('')
    try {
        const res = await fetch('/api/attempts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                problemId: '7b9c2c1e-9d13-4e5d-b3b1-123456789abc',
                mode: 'practice',
                expression: '7 × 8',
                correctAnswer: '56',
                givenAnswer: 54,
                timeMs: 1830,
            }),
        });
      const data = await res.json()
      if (data.ok) {
        setUser(data.user)
      } else {
        setError(data.error)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Test User Creation</h1>
      <button
        onClick={createAttempt}
        disabled={loading}
        className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create Test User'}
      </button>

      {user && (
        <div className="mt-4">
          <h2 className="font-bold">Created User:</h2>
          <pre>{JSON.stringify(user, null, 2)}</pre>
        </div>
      )}

      {error && (
        <div className="mt-4 text-red-500">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  )
}
