import { useEffect, useRef, useState } from "react";

function Input({ value, onChange, resultado }) {
  const [editando, setEditando] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editando) {
      inputRef.current?.focus();
    }
  }, [editando]);

  function terminarEdicion() {
    setEditando(false);
  }

  if (editando) {
    return (
      <>
        <input
          ref={inputRef}
          type="text"
          inputMode="decimal"
          aria-label="Expresión"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={terminarEdicion}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              terminarEdicion();
            }
          }}
        />
        <div className="resultado">{resultado}</div>
      </>
    );
  }

  return (
    <button
      type="button"
      className="pantalla-texto"
      aria-label="Editar expresión"
      onClick={() => setEditando(true)}
    >
      <span>{value || "0"}</span>
      <span className="resultado">{resultado}</span>
    </button>
  );
}

export default Input;