import React from 'react'
import './NotasM.css'
function NotasM() {
  return (

<div className="notas-container">
      <div className="notas-content">
        <div className="notas-header">
          <h2>Listado de Notas</h2>
          <p>Gestión y seguimiento de calificaciones estudiantiles</p>
        </div>

        <div className="tabla-wrapper">
          <table className="tabla-notas">
            <thead>
              <tr>
                <th>ID</th>
                <th>Profesor ID</th>
                <th>Estudiante ID</th>
                <th>Materia</th>
                <th>Tipo Evaluación</th>
                <th>Valor</th>
                <th>Fecha</th>
                <th>Observaciones</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
                <tr>
                  <td className="id-cell">id Nota</td>
                  <td className="profesor-id">nota id profesor</td>
                  <td className="estudiante-id">estudiante nota id</td>
                  <td className="materia-name">nota materia</td>
                  <td>
                    <span className="tipo-evaluacion">
                    </span>
                  </td>
                  <td>
                    <span className="valor-nota">nota.valor</span>
                  </td>
                  <td className="fecha">nota.fecha</td>
                  <td className="observaciones">nota.observaciones</td>
                  <td>
                    <div className="acciones">
                      <button className="btn-editar" title="Editar">
                        <span>✏</span>
                      </button>
                      <button
                        className="btn-eliminar"
                        title="Eliminar"
                      >
                        <span>🗑</span>
                      </button>
                    </div>
                  </td>
                </tr>


            </tbody>
          </table>
        </div>

        <div className="tabla-footer">
          <div className="resumen">
            <span>Total de registros: </span>
          </div>
          <button className="btn-agregar">+ Agregar Nueva Nota</button>
        </div>
      </div>
    </div>
)
}

export default NotasM