"use client";

import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";

interface User {
  id: number;
  name: string;
  email: string;
  age: string;
  city: string;
}

type EditUserProps = {
  userId: string;
};

export default function EditUser({ userId }: EditUserProps) {
  const { id } = useParams(); // get user id from URL
  const router = useRouter();
  const [formData, setFormData] = useState<User>({
    id: 0,
    name: "",
    email: "",
    age: "",
    city: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
        debugger
      const res = await fetch(`/api/get-single-user?id=${id}`);
      const data = await res.json();
      if (data.user) {
        setFormData(data.user);
      }
      setLoading(false);
    };

    fetchUser();
  }, [id]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/edit-user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const result = await res.json();
    if (res.ok) {
      router.push("/all-users");
    } else {
      setMessage(result.message || "Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg p-6 rounded-md mt-10">
      <h2 className="text-xl font-bold mb-4 text-center">Edit User</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required className="w-full p-2 border rounded" />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required className="w-full p-2 border rounded" />
        <input name="age" value={formData.age} onChange={handleChange} placeholder="Age" required className="w-full p-2 border rounded" />
        <input name="city" value={formData.city} onChange={handleChange} placeholder="City" required className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Update
        </button>
      </form>
      {message && <p className="mt-4 text-red-600 text-center">{message}</p>}
    </div>
  );
}
