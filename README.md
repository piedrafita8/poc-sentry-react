# 📌 POC Sentry en React

Este proyecto es una **POC** para integrar **Sentry** en un proyecto React + TypeScript.  
Permite capturar:
- Errores no controlados (runtime errors)
- Errores manuales (`Sentry.captureException`)
- Mensajes y logs (`Sentry.captureMessage`)
- Información del usuario y contexto (`Sentry.setUser`, `Sentry.setContext`)

---

## 🚀 Cómo levantar el proyecto

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/poc-sentry-react.git
cd poc-sentry-react
```

### 2️⃣ Instalar dependencias
```bash
npm install
```

### 3️⃣ Configurar el DSN de Sentry
1. Ve a https://sentry.io y crea un nuevo proyecto seleccionando React.
2. Copia el DSN que te muestra el dashboard.
3. Pegalo en `src/main.tsx`:

```ts
Sentry.init({
  dsn: "TU_DSN_DE_SENTRY",
  sendDefaultPii: true
});
```

### 4️⃣ Levantar el proyecto
```bash
npm run dev
```
Abrir en el navegador la URL que indique la terminal (ej: http://localhost:5173).

---

## 🔍 Probar la POC

1. **Error no controlado** → Click en "Disparar error no controlado" → Sentry lo captura automáticamente.
2. **Error manual** → Click en "Capturar error manual" → Sentry lo envía con `captureException`.
3. **Log/Mensaje** → Click en "Capturar log/mensaje" → Sentry lo envía con `captureMessage`.

---

## 💡 Ventajas de Sentry como herramienta de observabilidad

### Captura de errores en tiempo real
Registra automáticamente errores no controlados con **stack trace** detallado.
También contiene un Trace Preview.

### Contexto enriquecido
Mucha información extra (usuario, estado de la app, variables).
IP, Browser, SO, environment, tags y contexto del usuario.

### Integración multi-plataforma
Compatible con frontend, backend, móvil y desktop.

### Alertas en tiempo real
Notificaciones vía Slack, Email, PagerDuty, etc.

### Tiempos y performance
Mide tiempos de carga y rendimiento de la app.

### Histórico y análisis
Guarda un historial para encontrar patrones y errores recurrentes.

---

## 📚 Recursos

- [Documentación oficial Sentry React](https://docs.sentry.io/platforms/javascript/guides/react/)
- [API Sentry.captureException](https://docs.sentry.io/platforms/javascript/usage/capture-exceptions/)
- [Integración con TypeScript](https://docs.sentry.io/platforms/javascript/typescript/)