import { useState } from 'react'
import './AlertasList.css'

function AlertasList({ alertas, onRefresh }) {
  const [filtro, setFiltro] = useState('todos')

  const alertasFiltradas = alertas.filter(alerta => 
    filtro === 'todos' || alerta.riesgo === filtro
  )

  const getColorRiesgo = (riesgo) => {
    switch(riesgo) {
      case 'alto': return '#e74c3c'
      case 'medio': return '#f39c12' 
      case 'bajo': return '#f1c40f'
      default: return '#95a5a6'
    }
  }

  const getIconoRiesgo = (riesgo) => {
    switch(riesgo) {
      case 'alto': return '🔴'
      case 'medio': return '🟠'
      case 'bajo': return '🟡'
      default: return '⚪'
    }
  }

  return (
    <div className="alertas-container">
      <div className="alertas-header">
        <h2>Alertas Detectadas</h2>
        <div className="alertas-controls">
          <select 
            value={filtro} 
            onChange={(e) => setFiltro(e.target.value)}
            className="filtro-select"
          >
            <option value="todos">Todos los niveles</option>
            <option value="alto">Alto riesgo</option>
            <option value="medio">Medio riesgo</option>
            <option value="bajo">Bajo riesgo</option>
          </select>
          <button onClick={onRefresh} className="refresh-btn">
            🔄 Actualizar
          </button>
        </div>
      </div>

      <div className="alertas-list">
        {alertasFiltradas.length === 0 ? (
          <div className="no-alertas">
            <p>No hay alertas {filtro !== 'todos' ? `de ${filtro} riesgo` : ''}</p>
          </div>
        ) : (
          alertasFiltradas.map(alerta => (
            <div key={alerta.id} className="alerta-item">
              <div className="alerta-header">
                <span 
                  className="riesgo-badge"
                  style={{ backgroundColor: getColorRiesgo(alerta.riesgo) }}
                >
                  {getIconoRiesgo(alerta.riesgo)} {alerta.riesgo.toUpperCase()}
                </span>
                <span className="alerta-fecha">
                  {new Date(alerta.fecha).toLocaleString()}
                </span>
              </div>
              
              <div className="alerta-mensaje">
                <strong>Mensaje:</strong> {alerta.mensaje}
              </div>
              
              <div className="alerta-respuesta">
                <strong>Respuesta:</strong> {alerta.respuesta}
              </div>

              {alerta.ip && (
                <div className="alerta-ip">
                  <strong>IP:</strong> {alerta.ip}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default AlertasList