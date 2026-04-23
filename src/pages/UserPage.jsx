import React, { useEffect, useState } from "react";
import useUserStore from "../store/useUserStore";

const UserPage = () => {
  // state lokal untuk input form
  const [namaBaru, setNamaBaru] = useState("");
  const [emailBaru, setEmailBaru] = useState("");

  // ambil data dan fungsi dari store(zustand)
  const { users, loading, error, fetchUsers, addUser } = useUserStore();

  // ambil data user saat komponen pertama kali dimuat
  useEffect(() => {
    fetchUsers();
  }, []);

  const [isSaving, setIsSaving] = useState(false); // state untuk menandakan proses penyimpanan sedang berlangsung

  const handleSimpan = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    if (!namaBaru.trim() || !emailBaru.trim()) {
      alert("Please fill in all fields!");
      setIsSaving(false);
      return;
    }

    const dataKirim = await addUser({
      name: namaBaru,
      email: emailBaru,
      userId: 1,
    });

    setIsSaving(false); // selesai loading

    if(dataKirim) {
      setNamaBaru("");
      setEmailBaru("");
      alert("Data Successfully Sent to Server!")
    } else {
      setNamaBaru("");
      setEmailBaru("");
      alert("Failed to Send Data to Server!")
    }
  };

  return (
    <>
      <div className='min-h-screen p-10 bg-transparent'>
        <div className='max-w-md mx-auto bg-white p-8 rounded-3xl shadow-xl mb-10'>
          <h2 className='text-xl font-bold mb-4 italic'>Add New User</h2>
          <form onSubmit={handleSimpan} className='space-y-4'>
            <input 
              type="text"
              placeholder='Fullname'
              value={namaBaru}
              onChange={(e) => setNamaBaru(e.target.value)}
              className='w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500'
           />
            <input
              type="email"
              placeholder='Email'
              value={emailBaru}
              onChange={(e) => setEmailBaru(e.target.value)}
              className='w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500'
            />
            <button 
              type='submit' 
              className={`w-full font-bold py-3 rounded-xl transition-all ${isSaving ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600 text-white"}`}
              disabled={isSaving}
            >
              {isSaving ? "Processing..." : "Save To Server"}
            </button>
          </form>
        </div>

        <h1 className='text-2xl font-black text-center mb-6'>User List (API Simulasion)</h1>
        {loading ? (
          <p className='text-center animate-pulse text-blue-500 font-bold'>Loading Data...</p>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {users.map((user) => (
              <div key={user.id} className='bg-white p-4 rounded-xl shadow-sm border border-slate-100'>
                <h3 className='font-bold text-lg'>{user.name}</h3>
                <p className='text-slate-600'>{user.email}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
export default UserPage;