const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const userService = {
    // ambil semua data user(get)
  getAllUsers: async () => {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to Fetch Data');
    return await response.json();
  },

    // simpan data user(post)
    createUser: async (userData) => {
        const response = await fetch(`${BASE_URL}/users`, {
            method: 'POST',
            body: JSON.stringify(userData),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });
        if (!response.ok) throw new Error('Failed to Send Data');
        return await response.json();
    }
};