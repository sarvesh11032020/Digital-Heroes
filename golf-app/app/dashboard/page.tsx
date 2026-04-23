'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Dashboard() {
  const [score, setScore] = useState('')
  const [scores, setScores] = useState<any[]>([])
  const [draw, setDraw] = useState<any>(null)

  // Fetch Scores
  const fetchScores = async () => {
    const user = (await supabase.auth.getUser()).data.user

    const { data } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user?.id)
      .order('date', { ascending: false })

    setScores(data || [])
  }

  // Fetch Latest Draw
  const fetchDraw = async () => {
    const { data } = await supabase
      .from('draws')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)

    setDraw(data?.[0])
  }

  useEffect(() => {
    fetchScores()
    fetchDraw()
  }, [])

  // Add Score with validation
  const addScore = async () => {
    const user = (await supabase.auth.getUser()).data.user

    if (!score || Number(score) < 1 || Number(score) > 45) {
      alert('Score must be between 1 and 45')
      return
    }

    const today = new Date().toISOString().split('T')[0]

    // Check duplicate date
    const { data: existing } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user?.id)
      .eq('date', today)

    if (existing && existing.length > 0) {
      alert('Score already exists for today')
      return
    }

    // Delete oldest if more than 5
    if (scores.length >= 5) {
      const oldest = scores[scores.length - 1]
      await supabase.from('scores').delete().eq('id', oldest.id)
    }

    await supabase.from('scores').insert([
      {
        user_id: user?.id,
        score: Number(score),
        date: today,
      },
    ])

    setScore('')
    fetchScores()
  }

  // Activate Subscription
  const activateSubscription = async () => {
    const user = (await supabase.auth.getUser()).data.user

    await supabase.from('profiles').upsert({
      id: user?.id,
      subscription_status: 'active',
    })

    alert('Subscription Activated')
  }

  // Select Charity
  const selectCharity = async (value: string) => {
    const user = (await supabase.auth.getUser()).data.user

    await supabase.from('profiles').upsert({
      id: user?.id,
      charity: value,
    })

    alert('Charity Selected')
  }

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Subscription */}
      <button
        onClick={activateSubscription}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded mb-4"
      >
        Activate Subscription
      </button>

      {/* Charity Selection */}
      <select
        onChange={(e) => selectCharity(e.target.value)}
        className="border p-2 mb-4 w-full"
      >
        <option>Select Charity</option>
        <option>Education Fund</option>
        <option>Health Support</option>
      </select>

      {/* Score Input */}
      <div className="flex gap-2">
        <input
          placeholder="Enter Score (1-45)"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          className="border p-2 w-full"
        />

        <button
          onClick={addScore}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Scores List */}
      <h2 className="mt-6 font-semibold text-lg">Your Scores</h2>

      {scores.length === 0 && <p>No scores yet</p>}

      {scores.map((s) => (
        <div key={s.id} className="border p-2 mt-2 rounded">
          {s.score} - {new Date(s.date).toDateString()}
        </div>
      ))}

      {/* Draw Section */}
      {draw && (
        <div className="mt-6 p-4 border rounded bg-gray-100">
          <h2 className="font-semibold">Latest Draw</h2>
          <p className="text-lg">{draw.numbers.join(', ')}</p>
        </div>
      )}
    </div>
  )
}
