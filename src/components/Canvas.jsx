import React, { useState, useRef, useEffect } from "react";
import { useBuilderStore } from "../store/useBuilderStore";

export default function Canvas() {
  const { elements, setSelected, selectedId, updateElement } = useBuilderStore();
  const [draggingId, setDraggingId] = useState(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  const handleMouseDown = (e, id) => {
    e.stopPropagation();
    const el = elements.find((el) => el.id === id);
    if (!el) return;

    const rect = e.target.getBoundingClientRect();
    setOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setDraggingId(id);
    setSelected(id);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!draggingId || !canvasRef.current) return;

      const canvasRect = canvasRef.current.getBoundingClientRect();
      let x = e.clientX - canvasRect.left - offset.x;
      let y = e.clientY - canvasRect.top - offset.y;

      x = Math.max(0, Math.min(x, canvasRect.width - 50));
      y = Math.max(0, Math.min(y, canvasRect.height - 30));

      updateElement(draggingId, { x, y });
    };

    const handleMouseUp = () => setDraggingId(null);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [draggingId, offset, updateElement]);

  const renderElement = (el) => {
    const style = {
      position: "absolute",
      left: el.x,
      top: el.y,
      border: el.id === selectedId ? "2px solid #3b82f6" : "1px solid #ccc",
      padding: "4px",
      background: "#fff",
      cursor: "move",
      minWidth: "60px",
      zIndex: el.id === draggingId ? 1000 : 1,
    };

    switch (el.type) {
      case "button":
        return (
          <button
            key={el.id}
            style={style}
            onMouseDown={(e) => handleMouseDown(e, el.id)}
            onClick={(e) => {
              e.stopPropagation();
              if (el.action) {
                try {
                  eval(el.action);
                } catch {
                  alert("Erro na ação do botão");
                }
              }
            }}
          >
            {el.text || "Botão"}
          </button>
        );
      case "input":
        return (
          <input
            key={el.id}
            style={style}
            placeholder={el.placeholder || "Digite..."}
            value={el.value || ""}
            onChange={(e) => updateElement(el.id, { value: e.target.value })}
            onMouseDown={(e) => handleMouseDown(e, el.id)}
            onClick={(e) => e.stopPropagation()}
          />
        );
      case "text":
        return (
          <div
            key={el.id}
            style={style}
            onMouseDown={(e) => handleMouseDown(e, el.id)}
            onClick={(e) => e.stopPropagation()}
          >
            {el.text || "Texto"}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={canvasRef}
      className="flex-1 relative bg-gray-100 border rounded-md overflow-hidden"
      style={{ minHeight: "80vh" }}
      onClick={() => setSelected(null)}
    >
      {elements.map((el) => renderElement(el))}
    </div>
  );
}
