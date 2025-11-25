import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages";

// Import from folder: components/index/
import { Navbar, Sidebar, Footer } from "./components/index";

function App() {
  return (
      <div className="min-h-screen w-full flex flex-col bg-white">
        {/* Global Layout Components */}
        <Navbar />
        <Sidebar />

        {/* Page Routes */}
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<LandingPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
  );
}

export default App;
