import React from 'react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
    const Navigate = useNavigate()
  return (
    <h1 className='header' >
      Hesoyam Films ! <button onClick={() => Navigate('/')}>69</button>
    </h1>
  )
}

export default Header
