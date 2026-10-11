import React, { useState, useEffect } from "react";
import Resume from "./Resume";
import Portfolio from "./Portfolio";
import Win95 from "./Win95";
import SuperMario from "./games/SuperMario";
import PacMan from "./games/PacMan";
import BomberMan from "./games/BomberMan";
import MortalKombat from "./games/MortalKombat";
import TopGear from "./games/TopGear";
import Diablo from "./games/Diablo";
import DraggableWindow from "./DraggableWindow";
import PopupMessage from "./PopupMessage"; // ✅ New Popup component
import "./css/Desktop.css";
import Credits from "./Credits";
const Desktop = () => {
  const [openApps, setOpenApps] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true); // Desktop disclaimer
  const [showMobileError, setShowMobileError] = useState(true);
  const [isShutdown, setIsShutdown] = useState(false);
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [isBooting, setIsBooting] = useState(false);

  // ✅ Detect mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // mobile threshold
    };

    handleResize(); // check on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const openApp = (app) => {
    if (!openApps.find((a) => a.id === app.id)) {
      setOpenApps([...openApps, { ...app, minimized: false }]);
    } else {
      setOpenApps(
        openApps.map((a) => (a.id === app.id ? { ...a, minimized: false } : a)),
      );
    }
  };

  const toggleApp = (id) => {
    setOpenApps(
      openApps.map((a) =>
        a.id === id ? { ...a, minimized: !a.minimized } : a,
      ),
    );
  };
  const handleShutdown = () => {
    setIsShuttingDown(true);

    setTimeout(() => {
      setIsShuttingDown(false);
      setIsBooting(true);

      setTimeout(() => {
        setIsBooting(false);
      }, 3500);
    }, 5000);
  };

  const handleRestart = () => {
    setIsShuttingDown(true);

    setTimeout(() => {
      setIsShuttingDown(false);
      setIsBooting(true);

      setTimeout(() => {
        setIsBooting(false);
        window.location.reload();
      }, 3500);
    }, 3000);
  };
  const closeApp = (id) => {
    setOpenApps(openApps.filter((a) => a.id !== id));
  };

  // 🚨 Mobile mode with popup
  if (isMobile && showMobileError) {
    return (
      <PopupMessage
        title="🚫 Not Supported"
        onClose={() => setShowMobileError(false)}
      >
        <p>
          Sorry, BenOS can only run on desktop or larger screens.
          <br /> Please switch to a PC or laptop for the full experience.
        </p>
        <a
          href="https://benajtil.github.io/cv-resume/"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-link"
        >
          👉 View my mobile-friendly portfolio
        </a>
      </PopupMessage>
    );
  }
  if (isShuttingDown) {
    return (
      <div className="shutdown-effect">
        <div className="shutdown-text">Windows 95 is shutting down...</div>
      </div>
    );
  }

  if (isBooting) {
    return (
      <div className="boot-screen">
        <div className="boot-logo">
          <div className="windows-flag">
            <span className="red"></span>
            <span className="green"></span>
            <span className="blue"></span>
            <span className="yellow"></span>
          </div>

          <div className="windows-text">
            Microsoft
            <strong>Windows 95</strong>
          </div>
        </div>

        <div className="loading-container">
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>

          <p>Starting Windows 95...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="desktop-icons">
      <Resume />
      <Portfolio />
      <div
        className="icon-container"
        onDoubleClick={() => openApp({ id: "mario", title: "Super Mario" })}
      >
        <img src="./ico/mario.ico" alt="Super Mario" className="icon-img" />
        <div className="icon-title">Super Mario</div>
      </div>
      <div
        className="icon-container"
        onDoubleClick={() => openApp({ id: "pacman", title: "Pac-Man" })}
      >
        <img src="./ico/pacman.ico" alt="Pac-Man" className="icon-img" />
        <div className="icon-title">Pac-Man</div>
      </div>
      <div
        className="icon-container"
        onDoubleClick={() => openApp({ id: "bomberman", title: "Bomber Man" })}
      >
        <img src="./ico/bomberman.ico" alt="Bomber Man" className="icon-img" />
        <div className="icon-title">Bomber Man</div>
      </div>
      <div
        className="icon-container"
        onDoubleClick={() =>
          openApp({ id: "mortal", title: "Mortal Kombat II" })
        }
      >
        <img
          src="./ico/mortal.ico"
          alt="Mortal Kombat II"
          className="icon-img"
        />
        <div className="icon-title">Mortal Kombat II</div>
      </div>
      <div
        className="icon-container"
        onDoubleClick={() => openApp({ id: "topgear", title: "Top Gear" })}
      >
        <img src="./ico/topgear.ico" alt="Top Gear" className="icon-img" />
        <div className="icon-title">Top Gear</div>
      </div>
      <Credits />
      {/* Render Windows */}
      {openApps.map(
        (app) =>
          !app.minimized && (
            <DraggableWindow
              key={app.id}
              id={app.id}
              title={app.title}
              onClose={closeApp}
              onMinimize={toggleApp}
            >
              {app.id === "mario" && <SuperMario />}
              {app.id === "pacman" && <PacMan />}
              {app.id === "bomberman" && <BomberMan />}
              {app.id === "mortal" && <MortalKombat />}
              {app.id === "topgear" && <TopGear />}
              {app.id === "diablo" && <Diablo />}
              {app.id === "resume" && <Resume />}
              {app.id === "portfolio" && <Portfolio />}
              {app.id === "credits" && <Credits />}
            </DraggableWindow>
          ),
      )}
      {/* ⚠️ Desktop Disclaimer Popup */}
      {showDisclaimer && (
        <PopupMessage
          title="⚠️ Disclaimer"
          onClose={() => setShowDisclaimer(false)}
        >
          <p>
            The games in BenOS (Super Mario, Pac-Man, Bomber Man, Mortal Kombat
            II, Top Gear, etc.) are for <b>entertainment purposes only</b>.
            <br />
            They were not created by me and remain the property of their
            respective owners.
          </p>
        </PopupMessage>
      )}
      {/* Taskbar */}
      <Win95
        openApps={openApps}
        onToggleApp={toggleApp}
        onShutdown={handleShutdown}
        onRestart={handleRestart}
      />{" "}
    </div>
  );
};

export default Desktop;
