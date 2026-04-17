import { useState } from "react";
import CryptoJS from "crypto-js";
import "./App.css";

function App() {
  const [textoSecreto, setTextoSecreto] = useState("");
  const [textoPlano, setTextoPlano] = useState("");
  const [textoCifradoInput, setTextoCifradoInput] = useState("");
  const [textoCifradoResultado, setTextoCifradoResultado] = useState("");
  const [textoDescifradoResultado, setTextoDescifradoResultado] = useState("");
  const [mensaje, setMensaje] = useState("");

  const cifrarTexto = () => {
    if (!textoSecreto.trim()) {
      setMensaje("Ingresa primero el texto secreto.");
      return;
    }

    if (!textoPlano.trim()) {
      setMensaje("Ingresa el texto que quieres cifrar.");
      return;
    }

    const resultado = CryptoJS.AES.encrypt(textoPlano, textoSecreto).toString();
    setTextoCifradoResultado(resultado);
    setTextoCifradoInput(resultado);
    setMensaje("Texto cifrado correctamente.");
  };

  const descifrarTexto = () => {
    if (!textoSecreto.trim()) {
      setMensaje("Ingresa primero el texto secreto.");
      return;
    }

    if (!textoCifradoInput.trim()) {
      setMensaje("Ingresa un texto cifrado para descifrar.");
      return;
    }

    const bytes = CryptoJS.AES.decrypt(textoCifradoInput, textoSecreto);
    const resultado = bytes.toString(CryptoJS.enc.Utf8);

    if (!resultado) {
      setTextoDescifradoResultado("");
      setMensaje("No se pudo descifrar. Revisa el texto secreto o el cifrado.");
      return;
    }

    setTextoDescifradoResultado(resultado);
    setMensaje("Texto descifrado correctamente.");
  };

  return (
    <main className="crypto-app">
      <h1>Cifrado y Descifrado AES</h1>

      <section className="panel">
        <label htmlFor="secreto">Texto secreto</label>
        <input
          id="secreto"
          type="password"
          value={textoSecreto}
          onChange={(e) => setTextoSecreto(e.target.value)}
          placeholder="Escribe tu clave secreta"
        />
      </section>

      <section className="panel">
        <label htmlFor="plano">Texto a cifrar</label>
        <textarea
          id="plano"
          value={textoPlano}
          onChange={(e) => setTextoPlano(e.target.value)}
          placeholder="Escribe aquí el texto que quieres cifrar"
          rows={4}
        />
        <button type="button" onClick={cifrarTexto}>
          Cifrar
        </button>

        <label htmlFor="resultado-cifrado">Resultado cifrado</label>
        <textarea
          id="resultado-cifrado"
          value={textoCifradoResultado}
          readOnly
          placeholder="Aquí aparecerá el texto cifrado"
          rows={4}
        />
      </section>

      <section className="panel">
        <label htmlFor="cifrado">Texto cifrado a descifrar</label>
        <textarea
          id="cifrado"
          value={textoCifradoInput}
          onChange={(e) => setTextoCifradoInput(e.target.value)}
          placeholder="Pega aquí el texto cifrado"
          rows={4}
        />
        <button type="button" onClick={descifrarTexto}>
          Descifrar
        </button>

        <label htmlFor="resultado-descifrado">Resultado descifrado</label>
        <textarea
          id="resultado-descifrado"
          value={textoDescifradoResultado}
          readOnly
          placeholder="Aquí aparecerá el texto descifrado"
          rows={4}
        />
      </section>

      {mensaje && <p className="mensaje">{mensaje}</p>}
    </main>
  );
}

export default App;
