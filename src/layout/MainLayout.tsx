import { Outlet } from "react-router-dom";
import Navbar from "../context/NavbarProdiver";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar /> 
      
      <main className="p-4 max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}