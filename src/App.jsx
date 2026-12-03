import useSwitch from "./hooks/useSwitch";
import "./App.css";

function App() {
  const [isOn, toggle] = useSwitch();

  return (
    <main className="app">
      <h1 className="status">
        Il valore è:
        <span className={`badge ${isOn ? "badge--on" : "badge--off"}`}>
          {isOn ? "ON" : "OFF"}
        </span>
      </h1>
      <button className="toggle-btn" onClick={toggle}>
        Cambia Stato
      </button>
    </main>
  );
}

export default App;