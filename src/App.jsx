import useSwitch from "./hooks/useSwitch";
import useDate from "./hooks/useDate";
import "./App.css";

function App() {
  const [isOn, toggle] = useSwitch();
  const currentDate = useDate();

  return (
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
    </main>
  );
}

export default App;