import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen w-[100vw] flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      <main className="flex-1 flex flex-col items-center w-full px-0 sm:px-0 py-8">
        <div
          className="w-full"
          style={{ display: "flex", justifyContent: "center" }}
        >
          <div
            className="w-full"
            style={{ maxWidth: "1200px", width: "75vw", minWidth: "320px" }}
          >
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
