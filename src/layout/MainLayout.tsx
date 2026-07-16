import { Outlet } from "react-router-dom";
import Navbar from "../components/utils/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar /> 
      
      <main className="p-4 w-full">
        <Outlet />
      </main>
    </div>
  );
}