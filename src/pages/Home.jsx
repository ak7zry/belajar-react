import React from "react";
import useTodoStore from "../store/useTodoStore";
import useUserStore from "../store/useUserStore";


const Home = () =>{
  const { tugas } = useTodoStore();
  const { users } = useUserStore();

  return (
    <>
      <div className="p-10 max-w-5xl mx-auto bg-transparent">
        <div className='text-center mb-12'>
          <h1 className='text-4xl font-black text-gray-800'>Dashboard Overview</h1>
          <p className='text-white mt-2'>Selamat Datang Kembali, ImamSaff! Berikut ringkasan proyekmu hari ini.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Statistik Tugas */}
          <div className="p-8 bg-linear-to-br from-[#B5B9FF] to-[#2B2C49] text-white rounded-3xl shadow-lg backdrop-blur-sm transition-all hover:scale-105">
            <p className="text-blue-100 font-medium">Total Tugas</p>
            <h2 className="text-5xl font-bold mt-2">{tugas.length}</h2>
            <p className="text-sm mt-4 opacity-80">Tugas Yang Perlu Diselesaikan</p>
          </div>

          {/* Statistik Pengguna */}
          <div className="p-8 bg-linear-to-br from-indigo-500 to-purple-600 text-white rounded-3xl shadow-lg backdrop-blur-sm transition-all hover:scale-105">
            <p className="text-purple-100 font-medium">User Terdaftar</p>
            <h2 className="text-5xl font-bold mt-2">{users.length}</h2>
            <p className="text-sm mt-4 opacity-80">Data Pengguna Dari Server API</p>
          </div>

          {/* Active Project */}
          <div className="p-8 bg-white border border-gray-200 rounded-3xl shadow-sm transition-all hover:scale-105">
            <p className="text-gray-500 font-medium">Main Project</p>
            <h2 className="text-2xl font-bold text-gray-800 mt-2 uppercase">SMART</h2>
            <div className="mt-4 w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-2/3"></div>
            </div>
            <p className="text-xs text-gray-500 mt-2 italic">Rebuilding From Scratch</p>
          </div>
        </div>
      </div>
    </>
  );
};
export default Home;