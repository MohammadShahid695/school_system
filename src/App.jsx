import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ShowSchools from "./pages/ShowSchools";
import SchoolDetails from "./pages/SchoolDetails";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<ShowSchools />} />
          <Route path="/school/:id" element={<SchoolDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
