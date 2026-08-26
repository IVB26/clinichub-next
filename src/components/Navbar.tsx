import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push("/")}
          className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition"
        >
          🏠
        </button>
        <h1 className="text-2xl font-bold text-gray-800">ClinicHub</h1>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push("/settings")}
          className="text-gray-600 hover:text-gray-900 p-2"
        >
          ⚙️ Settings
        </button>
        <button
          onClick={() => router.push("/admin")}
          className="text-gray-600 hover:text-gray-900 p-2"
        >
          👤 Admin
        </button>
      </div>
    </nav>
  );
}
