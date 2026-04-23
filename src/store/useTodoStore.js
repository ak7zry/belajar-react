import { create } from "zustand";
import { persist } from "zustand/middleware";

const useTodoStore = create(
    persist(
        (set) => ({
            tugas: [],
            tambahTugas: (teks) => set((state) => ({
                tugas: [...state.tugas, { id: Date.now(), teks }],
            })),
            hapusTugas: (id) => set((state) => ({
                tugas: state.tugas.filter(item => item.id !== id)
            })),
        }),
        {
            name: "todo-storage", // nama kunci di local Storage
        }
    )
);


export default useTodoStore;