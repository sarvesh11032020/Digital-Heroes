'use client'

import { supabase } from '@/lib/supabaseClient'

export default function Admin() {
  const runDraw = async () => {
    const numbers = Array.from({ length: 5 }, () =>
      Math.floor(Math.random() * 45) + 1
    )

    await supabase.from('draws').insert([{ numbers }])

    alert('Draw Created: ' + numbers.join(', '))
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl">Admin Panel</h1>

      <button
        onClick={runDraw}
        className="bg-red-500 text-white p-2 mt-4"
      >
        Run Draw
      </button>
    </div>
  )
}
