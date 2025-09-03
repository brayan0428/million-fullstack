"use client";
import { login } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("Password123!");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
        const response = await login(email, password);
        localStorage.setItem("token", response.token);
        toast.success("Login exitoso");
        router.push("/dashboard");
    }catch(error){
        if (error instanceof Error) {
            toast.error(error.message);
        } else {
          console.error("Error during login:", error);
        }
    }
  };

  return (
    <div className="min-h-screen flex">
      <Toaster position="top-right" />
      <div className="hidden lg:flex w-1/2 bg-gray-100 items-center justify-center">
        <img src="https://wallpapers.com/images/hd/real-estate-low-angle-shot-c9wnxm14uva0ydio.jpg" className="object-cover w-full h-full" />
      </div>

      {/* Sección derecha con formulario */}
      <div className="flex w-full lg:w-1/2 justify-center items-center p-8">
        <div className="max-w-md w-full space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Inicia sesión</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Contraseña
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
