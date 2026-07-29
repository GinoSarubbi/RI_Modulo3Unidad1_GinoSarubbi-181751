# Firebase. Parte 1 — Conectando mi primera app React con Firebase

Proyecto de la materia **React** (Centro de e-Learning UTN BA), Módulo 3 - Unidad 1.
El objetivo es integrar Firebase en un proyecto React: crear el proyecto en la
consola, vincularlo con una app Web, conectar el SDK desde el frontend con
buenas prácticas (variables de entorno, inicialización única, imports
selectivos) y verificar que la conexión funciona.

## Pasos de integración

1. **Firebase Console**: se creó un proyecto nuevo en [Firebase Console](https://console.firebase.google.com/)
   y se registró una app Web para obtener el objeto `firebaseConfig`.
2. **Proyecto React**: creado con Vite (`npm create vite@latest`, template `react`).
3. **SDK de Firebase**: instalado con `npm install firebase`.
4. **Configuración dedicada**: `src/services/firebase.js` inicializa la app
   una sola vez, leyendo las claves desde variables de entorno.
5. **Verificación**: `src/components/ConexionFirebase` chequea en el frontend
   que `getApps()` devuelva la instancia conectada al `projectId` correcto.

## Estructura relevante

```
src/
├── firebase/
│   └── config.js          # Configuración e inicialización de Firebase
├── components/
│   └── ConexionFirebase/     # Verifica y muestra el estado de la conexión
└── App.jsx
```

## Cómo correrlo

```bash
git clone RI_Modulo3Unidad1_GinoSarubbi-181751
cd firebase-parte1
npm install
cp .env.example .env
```

Completar `.env` con los valores reales que da Firebase Console al registrar
la app Web (Configuración del proyecto > Tus apps > `firebaseConfig`):

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Luego:

```bash
npm run dev
```

Si la conexión es correcta, la pantalla muestra
"✅ Firebase conectado correctamente al proyecto «tu-project-id»".

## Capturas de la verificación

### Exito

![Firebase Console](capturas/exito.png)

### Error

![Variables de entorno](capturas/error.png)


## Créditos

- **Estudiante**: Gino
- **Curso**: React — Centro de e-Learning UTN BA
- **Unidad**: Módulo 3 - Unidad 1, "Conectando mi primera app React con Firebase"

## Bibliografía y documentación citada

- Banks, A. y Porcello, E. *Learning React: Modern Patterns for Developing React Apps*. 2ª ed. O'Reilly Media; 2020.
- Gupta, S. *Getting Started with Firebase*. 1ª ed. Packt Publishing; 2017.
- Firebase. (s.f.). *Agrega Firebase al proyecto de JavaScript*. https://firebase.google.com/docs/web/setup
- Vite. (s.f.). *Env Variables and Modes*. https://vitejs.dev/guide/env-and-mode.html
