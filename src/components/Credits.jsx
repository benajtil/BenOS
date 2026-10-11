import React, { useState, useEffect } from "react";
import "./css/Win95.css";

const Win95 = ({ openApps, onToggleApp, onShutdown, onRestart }) => {
  const [startOpen, setStartOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  const toggleStartMenu = () => {
    setStartOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClick = () => {
      setStartOpen(false);
    };

    if (startOpen) {
      document.addEventListener("click", handleClick);
    }

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [startOpen]);

  useEffect(() => {
    const clock = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(clock);
    };
  }, []);

  const handleShutdown = (e) => {
    e.stopPropagation();
    setStartOpen(false);

    if (onShutdown) {
      onShutdown();
    }
  };

  const handleRestart = (e) => {
    e.stopPropagation();
    setStartOpen(false);

    if (onRestart) {
      onRestart();
    }
  };

  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = currentTime.toLocaleDateString([], {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });

  const showAboutMe = () => {
    setShowBubble(true);
  };

  const hideAboutMe = (e) => {
    e.stopPropagation();
    setShowBubble(false);
  };

  return (
    <section className="win95-container">
      <div className="taskbar">
        {/* START BUTTON */}

        <div
          className={`start-menu ${startOpen ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleStartMenu();
          }}
        >
          <img
            src="/assets/win95/Start-Logo.png"
            alt="Start Logo"
            className={`start-logo ${startOpen ? "active" : ""}`}
          />

          {startOpen && (
            <ul className="start-dropdown" onClick={(e) => e.stopPropagation()}>
              <li>My Computer</li>

              <li>Projects</li>

              <li>Documents</li>

              <li>Settings &gt;</li>

              <li className="start-separator"></li>

              <li onClick={handleRestart}>Restart...</li>

              <li onClick={handleShutdown}>Shut Down...</li>
            </ul>
          )}
        </div>

        {/* OPEN APPLICATIONS */}

        <div className="taskbar-apps">
          {openApps?.map((app) => (
            <button
              key={app.id}
              className="taskbar-btn"
              onClick={() => onToggleApp(app.id)}
            >
              {app.title}
            </button>
          ))}
        </div>

        {/* SYSTEM TRAY */}

        <div className="system-tray">
          {/* ABOUT ME BUBBLE */}

          {showBubble && (
            <div className="tray-bubble">
              <strong>About Me:</strong>

              <p>
                👋 Hi, I'm <b>Ben Florence</b>
              </p>

              <p>💻 Full-Stack Developer</p>

              <p>🌏 Philippines</p>

              <div className="tray-links">
                <p>
                  🔗{" "}
                  <a
                    href="https://linkedin.com/in/benzajtil"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </p>

                <p>
                  🐙{" "}
                  <a
                    href="https://github.com/benajtil"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </p>

                <p>
                  📧{" "}
                  <a href="mailto:benflorence.dev@gmail.com">
                    benflorence.dev@gmail.com
                  </a>
                </p>

                <p>
                  If you're not interested at this Portfolio, feel free to open
                  my User Friendly Portfolio{" "}
                  <a
                    href="https://benajtil.github.io/cv-resume/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Portfolio
                  </a>
                </p>
              </div>

              <button onClick={hideAboutMe} className="tray-close">
                ×
              </button>
            </div>
          )}

          {/* SHOW TASKBAR / ABOUT ME BUTTON */}

          {!showBubble && (
            <button
              className="show-taskbar-btn"
              onClick={showAboutMe}
              title="Show About Me"
            >
              Show Taskbar
            </button>
          )}

          {/* CLOCK */}

          <div className="taskbar-clock">
            <div>{formattedTime}</div>
            <div>{formattedDate}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Win95;
