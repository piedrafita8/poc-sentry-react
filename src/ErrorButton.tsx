import React from "react";

const ErrorButton: React.FC = () => {
  const handleError = () => {
    throw new Error("Error no controlado desde ErrorButton");
  };

  return (
    <button
      onClick={handleError}
      style={{
        margin: "10px",
        background: "red",
        color: "white",
        padding: "8px 16px",
        border: "none",
        borderRadius: "4px",
      }}
    >
      Disparar error no controlado
    </button>
  );
};

export default ErrorButton;
