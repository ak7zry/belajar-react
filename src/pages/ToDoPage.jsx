import React from "react";
import { Trash2 } from 'lucide-react';
import useTodoStore from "../store/useTodoStore";

const TodoPage = () => {
    const [localInput, setlocalInput] = React.useState(""); // state lokal untuk mengetik

    // ambil data dan fungsi dari store(zustand)
    const { tugas, tambahTugas, hapusTugas } = useTodoStore();

    const handleTambah = () => {
      if(localInput.trim() === "") return; // jangan tambah jika input kosong
      tambahTugas(localInput);
      setlocalInput(""); // reset input setelah tambah
    };

    return (
      <>
        <div className='min-h-screen p-8 flex flex-col items-center bg-transparent'>
          <h1 className='text-3xl font-black text-slate-800 mb-8'>My Task 🚀</h1>

          <div className='flex gap-2 mb-8 w-full max-w-md'>
            <input 
              type="text"
              placeholder="What your plan today?"
              value={localInput}
              onChange={(e) => setlocalInput(e.target.value)}
              className='flex-1 p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none'
            />
            <button
              onClick={handleTambah}
              className='bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition-colors'
            >
              Tambah
            </button>
          </div>

          <div className='w-full max-w-md space-y-3'>
            {tugas.length === 0? (
              <div className='w-full max-w-md space-y-3'>
                No Task Yet. Please Add Your Task!
              </div>
            ): (
              tugas.map((item, index) => (
                <div key={item.id} className='group relative flex justify-between items-center bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-blue-400 transition-all'>
                  <div className='flex items-center gap-4'>
                    <span className='flex items-center justify-center w-8 h-8 rounded-full bg-slate-300 text-blue-600'>{index + 1}</span>
                    <span className='text-purple-700 font-semibold'>{item.teks}</span>
                  </div>
                  <button onClick={() => hapusTugas(item.id)} className='opacity-0 group-hover:opacity-100 text-red-500 p-2 rounded-lg transition-all'>
                      <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </>
    );
};
export default TodoPage;