import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Details from './pages/Details'
import HomePage from './pages/HomePage'
import Contact from './pages/Contact'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies/:id" element={<Details />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
