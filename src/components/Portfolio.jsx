import React, { useState, useRef, useEffect } from "react";
import SideBar from "./SideBar";
import About from "./About";
import Project from "./Project";
import Contact from "./Contact";
import Experience from "./Experience";
import Playground from "./Playground";
import "./css/Portfolio.css";

const Portfolio = () => {
  const [open, setOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const windowRef = useRef(null);

  const [activePage, setActivePage] = useState("About");

  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const [resizing, setResizing] = useState(false);
  const [resizeDir, setResizeDir] = useState(null);
  const [resizeOffset, setResizeOffset] = useState({
    x: 0,
    y: 0,
    rect: null,
  });

  const toggleWindow = () => {
    setOpen((prev) => {
      if (!prev) setMinimized(false);
      return !prev;
    });
  };

  const minimizeWindow = () => {
    setMinimized(true);
  };

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  // -------------------------
  // DRAGGING
  // -------------------------

  const startDrag = (e) => {
    if (isFullscreen || resizing) return;

    setDragging(true);

    const rect = windowRef.current.getBoundingClientRect();

    setOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    e.preventDefault();
  };

  const onDrag = (e) => {
    if (!dragging || !windowRef.current) return;

    windowRef.current.style.left = `${e.clientX - offset.x}px`;
    windowRef.current.style.top = `${e.clientY - offset.y}px`;
  };

  const endDrag = () => {
    setDragging(false);
  };

  // -------------------------
  // RESIZING
  // -------------------------

  const startResize = (e, dir) => {
    if (isFullscreen) return;

    e.preventDefault();
    e.stopPropagation();

    const rect = windowRef.current.getBoundingClientRect();

    setResizing(true);
    setResizeDir(dir);

    setResizeOffset({
      x: e.clientX,
      y: e.clientY,
      rect,
    });
  };

  const onResize = (e) => {
    if (!resizing || !resizeDir || !windowRef.current) return;

    const dx = e.clientX - resizeOffset.x;
    const dy = e.clientY - resizeOffset.y;
    const rect = resizeOffset.rect;

    let newWidth = rect.width;
    let newHeight = rect.height;
    let newLeft = rect.left;
    let newTop = rect.top;

    const minWidth = 600;
    const minHeight = 400;

    if (resizeDir.includes("right")) {
      newWidth = Math.max(rect.width + dx, minWidth);
    }

    if (resizeDir.includes("bottom")) {
      newHeight = Math.max(rect.height + dy, minHeight);
    }

    if (resizeDir.includes("left")) {
      newWidth = Math.max(rect.width - dx, minWidth);

      if (newWidth > minWidth) {
        newLeft = rect.left + dx;
      } else {
        newLeft = rect.right - minWidth;
      }
    }

    if (resizeDir.includes("top")) {
      newHeight = Math.max(rect.height - dy, minHeight);

      if (newHeight > minHeight) {
        newTop = rect.top + dy;
      } else {
        newTop = rect.bottom - minHeight;
      }
    }

    windowRef.current.style.width = `${newWidth}px`;
    windowRef.current.style.height = `${newHeight}px`;
    windowRef.current.style.left = `${newLeft}px`;
    windowRef.current.style.top = `${newTop}px`;
  };

  const endResize = () => {
    setResizing(false);
    setResizeDir(null);
  };

  // -------------------------
  // GLOBAL MOUSE EVENTS
  // -------------------------

  useEffect(() => {
    const handleMouseMove = (e) => {
      onDrag(e);
      onResize(e);
    };

    const handleMouseUp = () => {
      endDrag();
      endResize();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, resizing, resizeDir, offset, resizeOffset]);

  // -------------------------
  // PAGE RENDERING
  // -------------------------

  const renderPage = () => {
    switch (activePage) {
      case "About":
        return <About />;

      case "Project":
        return <Project />;

      case "Playground":
        return <Playground />;

      case "Experience":
        return <Experience />;

      case "Contact":
        return <Contact />;

      default:
        return <About />;
    }
  };

  return (
    <section className="portfolio-section">
      {/* Desktop Icon */}
      <div className="desktop-icon" onDoubleClick={toggleWindow}>
        <img
          src="./ico/Computers/My Computer.ico"
          alt="Showcase Icon"
          className="icon-img"
        />

        <div className="icon-title">Portfolio</div>
      </div>

      {/* Portfolio Window */}
      {open && !minimized && (
        <div
          ref={windowRef}
          className={`xp-window showcase-window ${
            isFullscreen ? "fullscreen" : ""
          }`}
          style={{
            left: isFullscreen ? "0" : "100px",
            top: isFullscreen ? "0" : "50px",
            width: isFullscreen ? "100vw" : "80vw",
            height: isFullscreen ? "100vh" : "80vh",
          }}
        >
          {/* TITLE BAR */}
          <div className="xp-titlebar" onMouseDown={startDrag}>
            <div className="title">My Portfolio</div>

            <div className="actions">
              <div className="xp-btn" onClick={minimizeWindow} title="Minimize">
                _
              </div>

              <div
                className="xp-btn"
                onClick={toggleFullscreen}
                title="Fullscreen"
              >
                ☐
              </div>

              <div className="xp-btn" onClick={toggleWindow} title="Close">
                X
              </div>
            </div>
          </div>

          {/* BODY */}
          <div className="xp-body">
            <div className="xp-content portfolio">
              {/* SIDEBAR */}
              <SideBar setActivePage={setActivePage} activePage={activePage} />

              {/* CONTENT */}
              <div className="portfolio-content">{renderPage()}</div>
            </div>

            {/* RESIZE HANDLES */}
            {!isFullscreen && (
              <>
                <div
                  className="resize-handle top"
                  onMouseDown={(e) => startResize(e, "top")}
                />

                <div
                  className="resize-handle right"
                  onMouseDown={(e) => startResize(e, "right")}
                />

                <div
                  className="resize-handle bottom"
                  onMouseDown={(e) => startResize(e, "bottom")}
                />

                <div
                  className="resize-handle left"
                  onMouseDown={(e) => startResize(e, "left")}
                />

                <div
                  className="resize-handle top-left"
                  onMouseDown={(e) => startResize(e, "top-left")}
                />

                <div
                  className="resize-handle top-right"
                  onMouseDown={(e) => startResize(e, "top-right")}
                />

                <div
                  className="resize-handle bottom-left"
                  onMouseDown={(e) => startResize(e, "bottom-left")}
                />

                <div
                  className="resize-handle bottom-right"
                  onMouseDown={(e) => startResize(e, "bottom-right")}
                />
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
