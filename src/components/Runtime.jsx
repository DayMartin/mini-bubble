import React from "react";
import { runWorkflows } from "../utils/workflowRunner";
import { useBuilderStore } from "../store/useBuilderStore";

export function Runtime({ definition }) {
  const { elements } = useBuilderStore((s) => ({ elements: s.elements }));

  const list = definition?.elements ?? elements ?? [];

  return (
    <div className="p-6 bg-white min-h-screen">
      <h2 className="text-xl font-bold mb-4">Preview</h2>
      <div className="bg-gray-50 p-4 rounded border">
        {list.map((el) => {
          if (el.hidden) return null;

          if (el.type === "button")
            return (
              <button key={el.id} className="bg-blue-600 text-white px-3 py-1 rounded m-2" onClick={() => runWorkflows(el.id)}>
                {el.text}
              </button>
            );

          if (el.type === "text")
            return (
              <p key={el.id} className="m-2 text-gray-800" onClick={() => runWorkflows(el.id)}>
                {el.text}
              </p>
            );

          if (el.type === "input")
            return <input key={el.id} className="border px-2 py-1 rounded m-2" placeholder={el.placeholder || "Digite..."} onClick={() => runWorkflows(el.id)} />;

          return null;
        })}
      </div>
    </div>
  );
}
