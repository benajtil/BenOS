import React, { useRef, useState, useEffect } from "react";

const DraggableWindow = ({ id, title, onClose, onMinimize, children }) => {
  const windowRef = useRef(null);
  const ghostRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [maximized, setMaximized] = useState(false);

  const startDrag = (e) => {
    if (maximized) return;
    if (e.target.closest(".window-actions")) return;

    const rect = windowRef.current.getBoundingClientRect();

    setDragging(true);
    setOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    document.body.style.userSelect = "none";

    const ghost = document.createElement("div");

    ghost.className = "drag-ghost";
    ghost.style.position = "fixed";
    ghost.style.left = `${rect.left}px`;
    ghost.style.top = `${rect.top}px`;
    ghost.style.width = `${rect.width}px`;
    ghost.style.height = `${rect.height}px`;
    ghost.style.border = "2px dashed #000";
    ghost.style.pointerEvents = "none";
    ghost.style.zIndex = "9999";
    ghost.style.boxSizing = "border-box";

    document.body.appendChild(ghost);
    ghostRef.current = ghost;

    document.addEventListener("mousemove", onDrag);
    document.addEventListener("mouseup", stopDrag);
  };

  const onDrag = (e) => {
    if (!dragging || maximized || !ghostRef.current) return;

    ghostRef.current.style.left = `${e.clientX - offset.x}px`;
    ghostRef.current.style.top = `${e.clientY - offset.y}px`;
  };

  const stopDrag = () => {
    if (!dragging) return;

    setDragging(false);
    document.body.style.userSelect = "auto";

    if (ghostRef.current) {
      windowRef.current.style.left = ghostRef.current.style.left;
      windowRef.current.style.top = ghostRef.current.style.top;

      ghostRef.current.remove();
      ghostRef.current = null;
    }

    document.removeEventListener("mousemove", onDrag);
    document.removeEventListener("mouseup", stopDrag);
  };

  const toggleMaximize = () => {
    setMaximized((prev) => !prev);
  };

  const handleClose = () => {
    const container = windowRef.current?.querySelector(".window-content");

    if (container) {
      container.innerHTML = "";
    }

    delete window.EJS_emulator;
    delete window.EJS_player;
    delete window.EJS_gameUrl;

    onClose(id);

    if (
      ["mario", "pacman", "bomberman", "mortal", "topgear", "diablo"].includes(
        id,
      )
    ) {
      window.location.reload();
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (!windowRef.current || maximized) return;

      const rect = windowRef.current.getBoundingClientRect();

      const maxWidth = window.innerWidth - 20;
      const maxHeight = window.innerHeight - 60;

      if (rect.right > window.innerWidth) {
        windowRef.current.style.left = `${Math.max(
          10,
          window.innerWidth - rect.width - 10,
        )}px`;
      }

      if (rect.bottom > window.innerHeight) {
        windowRef.current.style.top = `${Math.max(
          10,
          window.innerHeight - rect.height - 50,
        )}px`;
      }

      if (rect.width > maxWidth) {
        windowRef.current.style.width = `${maxWidth}px`;
      }

      if (rect.height > maxHeight) {
        windowRef.current.style.height = `${maxHeight}px`;
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [maximized]);

  return (
    <div
      ref={windowRef}
      className={`app-window ${maximized ? "maximized" : ""}`}
      style={{
        top: maximized ? "0" : "10vh",
        left: maximized ? "0" : "10vw",

        width: maximized ? "100vw" : "80vw",
        height: maximized ? "100vh" : "80vh",

        maxWidth: maximized ? "100vw" : "1200px",
        maxHeight: maximized ? "100vh" : "800px",

        minWidth: maximized ? "0" : "500px",
        minHeight: maximized ? "0" : "300px",

        position: "absolute",
        boxSizing: "border-box",
      }}
      onMouseMove={onDrag}
      onMouseUp={stopDrag}
    >
      <div
        className="window-titlebar"
        onMouseDown={startDrag}
        onMouseUp={stopDrag}
        style={{
          cursor: maximized ? "default" : "move",
          background: "#0047ab",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "4px 8px",
          height: "30px",
          boxSizing: "border-box",
        }}
      >
        <span>{title}</span>

        <div className="window-actions">
          <button onClick={() => onMinimize(id)}>_</button>

          <button onClick={toggleMaximize}>{maximized ? "🗗" : "🗖"}</button>

          <button onClick={handleClose}>X</button>
        </div>
      </div>

      <div
        className="window-content"
        style={{
          width: "100%",
          height: "calc(100% - 30px)",
          background: "#000",
          boxSizing: "border-box",
          overflow: "auto",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default DraggableWindow;
