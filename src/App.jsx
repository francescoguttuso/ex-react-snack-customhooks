import useSwitch from "./hooks/useSwitch";
import useDate from "./hooks/useDate";
import useCustomPointer from "./hooks/useCustomPointer";
import "./App.css";

function App() {
  const [isOn, toggle] = useSwitch();
  const currentDate = useDate();
  const customPointer = useCustomPointer("🔥");

  return (
    <>
      {customPointer}

      <main className="app">
        <section className="card">
          <h1 className="status">
            Il valore è:
            <span className={`badge ${isOn ? "badge--on" : "badge--off"}`}>
              {isOn ? "ON" : "OFF"}
            </span>
          </h1>
          <button className="toggle-btn" onClick={toggle}>
            Cambia Stato
          </button>
        </section>

        <section className="card">
          <h2 className="section-title">Data e ora attuali:</h2>
          <p className="date-readout">{currentDate.toLocaleString()}</p>
        </section>

        <section className="card">
          <h2 className="section-title">Cursore personalizzato</h2>
          <p className="hint">
            Sposta il mouse nell&apos;area per seguire l&apos;indicatore attivo.
          </p>
        </section>
      </main>
    </>
  );
}

export default App;