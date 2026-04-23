'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Home() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const signUp = async () => {
    await supabase.auth.signUp({ email, password })
    alert('Check email')
  }

  const login = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (!error) window.location.href = '/dashboard'
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-4">Login / Signup</h1>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 mb-2 block"
      />

      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 mb-2 block"
      />

      <button onClick={signUp} className="bg-blue-500 text-white p-2 mr-2">
        Signup
      </button>

      <button onClick={login} className="bg-green-500 text-white p-2">
        Login
      </button>
    </div>
  )
}
