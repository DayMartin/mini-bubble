import React from "react";
import { useBuilderStore } from "../store/useBuilderStore";

export default function Sidebar() {
  const {
    addElement,
    elements,
    selectedId,
    updateElement,
    deleteElement,
  } = useBuilderStore();

  const selected = elements.find((el) => el.id === selectedId);

  return (
    <div className="w-64 bg-white border-r p-3 overflow-y-auto">
      <h2 className="font-semibold mb-2">Componentes</h2>

      <div className="flex flex-col gap-2 mb-4">
        <button
          onClick={() => addElement("button")}
          className="bg-blue-500 text-white p-1 rounded"
        >
          + Botão
        </button>
        <button
          onClick={() => addElement("input")}
          className="bg-green-500 text-white p-1 rounded"
        >
          + Input
        </button>
        <button
          onClick={() => addElement("text")}
          className="bg-purple-500 text-white p-1 rounded"
        >
          + Texto
        </button>
      </div>

      {selected && (
        <div className="border-t pt-2">
          <h3 className="font-semibold mb-2">Propriedades</h3>

          {selected.type === "button" && (
            <>
              <label className="text-sm">Texto</label>
              <input
                className="border w-full p-1 mb-2"
                value={selected.text || ""}
                onChange={(e) =>
                  updateElement(selected.id, { text: e.target.value })
                }
              />
              <label className="text-sm">Ação (JS)</label>
              <textarea
                className="border w-full p-1 mb-2"
                rows={3}
                value={selected.action || ""}
                placeholder={`Exemplo: alert('Olá!')`}
                onChange={(e) =>
                  updateElement(selected.id, { action: e.target.value })
                }
              />
            </>
          )}

          {selected.type === "input" && (
            <>
              <label className="text-sm">Placeholder</label>
              <input
                className="border w-full p-1 mb-2"
                value={selected.placeholder || ""}
                onChange={(e) =>
                  updateElement(selected.id, { placeholder: e.target.value })
                }
              />
            </>
          )}

          {selected.type === "text" && (
            <>
              <label className="text-sm">Texto</label>
              <input
                className="border w-full p-1 mb-2"
                value={selected.text || ""}
                onChange={(e) =>
                  updateElement(selected.id, { text: e.target.value })
                }
              />
            </>
          )}

          <button
            className="bg-red-500 text-white w-full p-1 rounded mt-3"
            onClick={() => deleteElement(selected.id)}
          >
            Excluir elemento
          </button>
        </div>
      )}
    </div>
  );
}
