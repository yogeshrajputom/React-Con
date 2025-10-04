import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // const [name, setName] = useState('yoge');
  const [form, setForm] = useState({ email: '', phone: '' });
  const handleClick = () => {
    alert('button clicked')
  }
  const handleMouse = () => {
    alert('mouse entered')
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  return (
    <>
      <div className='button'>
        <button onClick={handleClick} className='justify-center '>click me</button>
      </div>
      <div onMouseEnter={handleMouse} className='box w-80 h-80 bg-amber-300 text-2xl text-gray-900'>
        <p>this is a box</p>
      </div>
      <input type="text" name='email' className='border border-amber-300' value={form.email} onChange={handleChange} />
      <input type="text" name='phone' className='border border-amber-300' value={form.phone} onChange={handleChange} />
    </>
  )
}

export default App
