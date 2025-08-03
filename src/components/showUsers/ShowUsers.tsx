'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  city: string;
}

export default function ShowUsers() {
  const router = useRouter() // 👈 initialize router
  
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/get-users');
      console.log("res===>>", res);
      const data = await res.json();
      console.log("data===>>", data);

      setUsers(data.users);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  const deleteUser = async (id: number) => {
  await fetch("/api/delete-user", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });

  fetchUsers(); // 👈 This line refreshes the UI

  };

  const editUser= async (id: number)=>{
    debugger
    router.push(`/edit-user/${id}`)
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg mt-6 rounded-md">
      <h2 className="text-2xl font-bold mb-4 text-center">All Users</h2>
      {users.length === 0 ? (
        <p className="text-center">No users found.</p>
      ) : (
        <table className="w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Email</th>
              <th className="py-2 px-4 border">Age</th>
              <th className="py-2 px-4 border">City</th>
              <th className="py-2 px-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="text-center">
                <td className="py-2 px-4 border">{user.name}</td>
                <td className="py-2 px-4 border">{user.email}</td>
                <td className="py-2 px-4 border">{user.age}</td>
                <td className="py-2 px-4 border">{user.city}</td>
                <td className="py-2 px-4 border space-x-2">
                  <button onClick={() => editUser(user.id)} className="bg-yellow-400 px-3 py-1 rounded text-white hover:bg-yellow-500">Edit</button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
