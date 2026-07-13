import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Navbar />

      <main>{children}</main>
    </div>
  );
}