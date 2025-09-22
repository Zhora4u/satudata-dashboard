import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

export default function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get("/api/v1/users")
            .then((res) => {
                setUsers(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Axios error:", err);
                setError("Failed to fetch users");
                setLoading(false);
            });
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <Header />
            <main className="max-w-4xl mx-auto p-4">
                <h1 className="text-3xl font-bold mb-6">Users List</h1>

                {loading && (
                    <p className="text-blue-500 font-medium">Loading...</p>
                )}

                {error && <p className="text-red-500 font-medium">{error}</p>}

                {!loading && !error && (
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white shadow rounded-lg">
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="text-left py-2 px-4">ID</th>
                                    <th className="text-left py-2 px-4">
                                        Name
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="border-b">
                                        <td className="py-2 px-4">{user.id}</td>
                                        <td className="py-2 px-4">
                                            {user.name}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
