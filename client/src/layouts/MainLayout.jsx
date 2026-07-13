import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main className="p-8">
        {children}
      </main>
    </div>
  );
}