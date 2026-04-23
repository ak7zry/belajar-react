import { create } from "zustand";
import { userService } from "../services/userService";

const useUserStore = create((set) => ({
    users: [],
    loading: false,
    error: null,

    // fungsi untuk mengambil data user dari API
    fetchUsers: async () => {
        set({ loading: true, error: null });
        try {
            const data = await userService.getAllUsers();
            set({ users: data, loading: false });
        } catch (error) {
            set({ error: error.message, loading: false });
        }
    },

    // fungsi untuk menambahkan user baru ke API
    addUser: async (userData) => {
        
        try {
            const newUser = await userService.createUser(userData);
            set((state) => ({ 
                users: [newUser, ...state.users], loading: false }));
                return true; // menandakan data berhasil dikirim
        } catch (error) {
            set({ error: error.message, loading: false });
            return false; // menandakan data gagal dikirim
        }
    },
}));

export default useUserStore;