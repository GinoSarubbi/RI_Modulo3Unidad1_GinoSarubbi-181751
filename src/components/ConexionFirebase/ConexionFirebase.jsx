import { useEffect, useState } from 'react'
import { getApps } from 'firebase/app'
import { app } from '@/firebase/config'

function ConexionFirebase() {
  const [estado, setEstado] = useState({ ok: false, mensaje: 'Verificando...' })

  useEffect(() => {
    try {
      const apps = getApps()
      const conectado = apps.length > 0 && Boolean(app.options.projectId)

      if (conectado) {
        setEstado({
          ok: true,
          mensaje: `Firebase conectado correctamente al proyecto "${app.options.projectId}"`,
        })
      } else {
        setEstado({ ok: false, mensaje: 'Firebase se inicializó pero falta el projectId.' })
      }
    } catch (error) {
      setEstado({ ok: false, mensaje: `Error al conectar con Firebase: ${error.message}` })
    }
  }, [])

  return (
    <div style={{ padding: '1rem', borderRadius: '8px'}}>
      <h2>Estado de conexión con Firebase</h2>
      <p style={{ color: estado.ok ? 'green' : 'crimson' }}>
        {estado.ok ? '✅ ' : '❌ '}
        {estado.mensaje}
      </p>
    </div>
  )
}

export default ConexionFirebase
