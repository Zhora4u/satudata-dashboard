import { Link, usePage } from "@inertiajs/react";


export default function Header() {
    const { url } = usePage(); // Mendapatkan URL saat ini

    const navItems = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Dashboard", href: "/dashboard" },
    ];

    return (
        <header className="bg-red-700 text-white shadow">
            <nav className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                <div className="text-xl font-bold">MyApp</div>
                <ul className="flex space-x-6">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <Link
                                href={item.href}
                                className={`hover:text-gray-200 ${
                                    url === item.href
                                        ? "underline font-semibold"
                                        : ""
                                }`}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
