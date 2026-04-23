import { useState, useEffect, use } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import UserPage from './pages/UserPage';
import Home from './pages/Home';
import TodoPage from './pages/ToDoPage';
import { userService } from './services/userService';
import useTodoStore from './store/useTodoStore';

function App() {
  return (
    // <> pembungkus untuk menghindari error karena return hanya bisa mengembalikan satu elemen
    <>
      <BrowserRouter>
      {/* div background */}
        <div className='min-h-screen bg-linear-to-br from-[#4284db] to-[#29eac4]'>
          {/* Navbar */}
          <nav className='bg-white/80 backdrop-blur-md border-b border-white/20 p-4 sticky top-0 z-10'>
            <div className='max-w-5xl mx-auto flex justify-between items-center'>
              <span className='font-black text-xl text-blue-400 uppercase tracking-tighter'>ImamSaff</span>
              <div className='flex gap-6'>
                <Link to="/" className='text-gray-600 hover:text-blue-600 font-medium'>Home</Link>
                <Link to="/todo" className='text-gray-600 hover:text-blue-600 font-medium'>Todo</Link>
                <Link to="/users" className='text-gray-600 hover:text-blue-600 font-medium'>Users</Link>
              </div>
            </div>
          </nav>

          {/* Navigation Settings */}
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/todo' element={<TodoPage />} />
            <Route path='/users' element={<UserPage />} />
          </Routes>
        </div>
      </BrowserRouter>
        
    </> 
  );
}

export default App;