import { create } from "zustand";

export const useBuilderStore = create((set) => ({
  elements: [],
  selectedId: null,

  addElement: (type) =>
    set((state) => ({
      elements: [
        ...state.elements,
        {
          id: Date.now().toString(),
          type,
          x: 50,
          y: 50,
          text: type === "button" ? "Botão" : type === "text" ? "Texto" : "",
          placeholder: type === "input" ? "Digite algo..." : "",
          action: type === "button" ? "" : undefined,
        },
      ],
    })),

  setSelected: (id) => set({ selectedId: id }),

  updateElement: (id, updates) =>
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, ...updates } : el
      ),
    })),

  deleteElement: (id) =>
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),
}));
