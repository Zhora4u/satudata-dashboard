import { useEffect, useState } from "react";

export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Ambil data dari API (dummy API Laravel)
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("http://127.0.0.1:8000/api/v1/users");
                if (!res.ok) throw new Error("Failed to fetch users");
                const data = await res.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
                console.error("Error fetching users:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    // Dummy function untuk tambah user
    const addUser = () => {
        const newId = users.length + 1;
        const newUser = { id: newId, name: `User ${newId}` };
        setUsers([...users, newUser]);
    };

    // Dummy function untuk hapus user
    const deleteUser = (id) => {
        setUsers(users.filter((user) => user.id !== id));
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen text-lg text-gray-600">
                Loading users...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-screen text-red-500 font-medium">
                {error}
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">
                👥 Users List
            </h1>

            {/* Tombol Add User */}
            <button
                onClick={addUser}
                className="mb-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg shadow"
            >
                ➕ Add User (Dummy)
            </button>

            <div className="bg-white shadow-md rounded-lg p-4">
                {users.length === 0 ? (
                    <p className="text-gray-500">No users available</p>
                ) : (
                    <ul className="divide-y divide-gray-200">
                        {users.map((user) => (
                            <li
                                key={user.id}
                                className="py-3 flex items-center justify-between"
                            >
                                <span className="text-lg font-medium text-gray-700">
                                    {user.name}
                                </span>
                                <button
                                    onClick={() => deleteUser(user.id)}
                                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded-md"
                                >
                                    🗑 Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
