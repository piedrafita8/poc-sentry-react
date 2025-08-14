import React, { useState } from "react";
import ErrorButton from "./ErrorButton";
import * as Sentry from "@sentry/react";
import "./App.css";

const App: React.FC = () => {
  const [lastAction, setLastAction] = useState<string>("");

  const handleManualError = () => {
    try {
      throw new Error("Error manual para probar Sentry");
    } catch (error) {
      Sentry.captureException(error);
      setLastAction("Error manual capturado ✅");
      
      setTimeout(() => setLastAction(""), 3000);
    }
  };

  const handleLogMessage = () => {
    Sentry.captureMessage("Este es un mensaje de log desde el front", "info");
    setLastAction("Mensaje de log enviado ✅");
    
    setTimeout(() => setLastAction(""), 3000);
  };

  const handleSetUserContext = () => {
    Sentry.setUser({
      id: "123",
      username: "usuario_demo",
      email: "demo@ejemplo.com",
    });
    
    Sentry.setContext("session_info", {
      timestamp: new Date().toISOString(),
      page: "demo",
      feature: "user_tracking"
    });
    
    setLastAction("Contexto de usuario configurado ✅");
    setTimeout(() => setLastAction(""), 3000);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>POC Sentry en React + TypeScript</h1>
        <p className="subtitle">
          Prueba de concepto para capturar errores, logs y contexto de usuario
        </p>
      </header>

      <main className="main-content">
        <div className="card">
          <h2>🔥 Pruebas de Error</h2>
          <p>Simula diferentes tipos de errores para probar Sentry</p>
          <div className="button-group">
            <ErrorButton />
            <button onClick={handleManualError} className="btn btn-warning">
              Capturar error manual
            </button>
          </div>
        </div>

        <div className="card">
          <h2>📝 Logs y Mensajes</h2>
          <p>Envía mensajes informativos a Sentry</p>
          <div className="button-group">
            <button onClick={handleLogMessage} className="btn btn-info">
              Capturar log/mensaje
            </button>
          </div>
        </div>

        <div className="card">
          <h2>👤 Contexto de Usuario</h2>
          <p>Configura información del usuario para mejor trazabilidad</p>
          <div className="button-group">
            <button onClick={handleSetUserContext} className="btn btn-success">
              Configurar usuario demo
            </button>
          </div>
        </div>

        {lastAction && (
          <div className="status-message">
            <span>{lastAction}</span>
          </div>
        )}
      </main>

      <footer className="footer">
        <p className="read-the-docs">
          Revisa la consola de Sentry para ver los errores capturados
        </p>
      </footer>
    </div>
  );
};

export default App;