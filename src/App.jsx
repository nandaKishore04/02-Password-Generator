import React, { useState } from 'react'

function App() {
  const [length, setLength] = useState('')
  const [password, setPassword] = useState('')

  const generatePassword = (iteration) => {
    const chars =
      '0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*?/()ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let pass = ''
    for (let i = 0; i < iteration; i++) {
      const randomNumber = Math.floor(Math.random() * chars.length)
      pass += chars[randomNumber]
    }
    return pass
  }

  const handleClick = (e) => {
    e.preventDefault()
    const len = Number(length)

    if (len <= 0) {
      alert('Please enter a positive number')
    } else {
      setPassword(generatePassword(len))
    }
  }

  return (
    <div className="bg-[#E3867D] h-screen w-screen flex items-center justify-center">
      <div className="w-[600px] h-[300px] bg-[#CEE6F2] rounded-xl flex items-center justify-center flex-col gap-10 shadow-lg">
        <h2 className="text-2xl font-bold text-[#962E2A]">Random Password Generator</h2>
        <div className="flex items-center justify-center gap-5 outline-none">
          <input 
            type="number" 
            value={length}
            onChange={(e) => setLength(e.target.value)}
            placeholder="Enter length"
            className="h-8 w-30 rounded-md text-center border border-gray-300"
          />
          <button
            onClick={handleClick}
            className="bg-[#B85042] text-white h-8 w-20 rounded-xl hover:bg-[#001a50] transition-all"
          >
            Click
          </button>
        </div>
        <input
          type="text"
          value={password}
          readOnly
          className="h-8 w-60 text-center rounded-lg border border-gray-300 bg-white"
        />
      </div>
    </div>
  )
}

export default App
