// src/utils/workflowRunner.js
import { useBuilderStore } from "../store/useBuilderStore";

/**
 * Executa as actions registradas para um elementId.
 * Tipos suportados:
 * - alert { message }
 * - log { message }
 * - setText { text }
 * - toggleVisibility {}
 */
export function runWorkflows(elementId, context = {}) {
  const { workflows = {}, elements = [], updateElement } = useBuilderStore.getState();
  const actions = workflows[elementId] || [];

  actions.forEach((action) => {
    switch (action.type) {
      case "alert":
        window.alert(action.message ?? "");
        break;

      case "log":
        console.log(action.message ?? "", { context });
        break;

      case "setText": {
        updateElement(elementId, { text: action.text ?? "" });
        break;
      }

      case "toggleVisibility": {
        const el = elements.find((e) => e.id === elementId);
        if (el) updateElement(elementId, { hidden: !el.hidden });
        break;
      }

      default:
        console.warn("Unknown workflow action", action);
    }
  });
}
