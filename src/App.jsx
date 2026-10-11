import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { Win95, Desktop } from "./components";

const App = () => {
  const [computerOn, setComputerOn] = useState(true);
  const [restarting, setRestarting] = useState(false);

  const shutdown = () => {
    setComputerOn(false);
  };

  const restart = () => {
    setRestarting(true);

    setTimeout(() => {
      setRestarting(false);
      setComputerOn(true);
    }, 2500);
  };

  if (!computerOn) {
    return (
      <div className="shutdown-screen">
        <div className="shutdown-message">
          <h1>It is now safe to turn off your computer.</h1>

          <button onClick={() => setComputerOn(true)}>
            Turn Computer Back On
          </button>

          <button onClick={restart}>Restart</button>
        </div>
      </div>
    );
  }

  if (restarting) {
    return (
      <div className="shutdown-screen">
        <div className="shutdown-message">
          <h1>Windows is restarting...</h1>
          <p>Please wait.</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Win95 onShutdown={shutdown} onRestart={restart} />

      <Desktop />
    </BrowserRouter>
  );
};

export default App;
