import { useState, useEffect } from 'react'
import Header from './components/Header'
import Estadisticas from './components/Estadisticas'
import AlertasList from './components/AlertasList'
import './App.css'

function App() {
  const [alertas, setAlertas] = useState([])
  const [estadisticas, setEstadisticas] = useState({})
  const [loading, setLoading] = useState(true)

  const fetchAlertas = async () => {
    try {
      const response = await fetch('/api/alertas')
      const data = await response.json()
      setAlertas(data)
    } catch (error) {
      console.error('Error fetching alertas:', error)
    }
  }

  const fetchEstadisticas = async () => {
    try {
      const response = await fetch('/api/estadisticas')
      const data = await response.json()
      setEstadisticas(data)
    } catch (error) {
      console.error('Error fetching estadísticas:', error)
    }
  }

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchAlertas(), fetchEstadisticas()])
      setLoading(false)
    }
    
    loadData()
    // Actualizar cada 30 segundos
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return <div className="loading">Cargando panel de administración...</div>
  }

  return (
    <div className="App">
      <Header />
      <div className="container">
        <Estadisticas data={estadisticas} />
        <AlertasList alertas={alertas} onRefresh={fetchAlertas} />
      </div>
    </div>
  )
}

export default App