import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [selectedSchool, setSelectedSchool] = useState(null); // which school user is applying to
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    class: "1",
  });
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // fetch schools list
  useEffect(() => {
    fetch("http://localhost:5000/schools")
      .then((res) => res.json())
      .then((data) => setSchools(data))
      .catch(console.error);
  }, []);

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          school_id: selectedSchool.id,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Application submitted!");
        setFormData({ name: "", contact: "", email: "", class: "1" });
        setTimeout(() => {
          setModalOpen(false);
          setMessage("");
        }, 2000);
      } else {
        setMessage(data.error || "❌ Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 relative">
      <h1 className="text-3xl font-bold mb-6">All Schools</h1>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {schools.map((school) => (
          <div
            key={school.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <img
              src={school.image}
              alt={school.name}
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => navigate(`/school/${school.id}`)}
            />
            <div className="p-4 flex flex-col flex-grow">
              <h3
                className="font-bold text-lg mb-1 hover:text-green-600 transition-colors duration-300 cursor-pointer"
                onClick={() => navigate(`/school/${school.id}`)}
              >
                {school.name}
              </h3>
              <p className="text-gray-500">{school.state}</p>

              {/* ✅ Apply button opens modal */}
              <button
                onClick={() => {
                  setSelectedSchool(school);
                  setModalOpen(true);
                }}
                className="mt-3 bg-green-600 text-white py-2 px-3 rounded-full w-full font-semibold hover:bg-green-700 hover:scale-105 transition-transform duration-300"
              >
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* background blur */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          ></div>

          <div className="relative bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md z-10">
            <h2 className="text-xl font-bold mb-4">
              Apply to {selectedSchool?.name}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded px-3 py-2"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Contact Number"
                className="w-full border rounded px-3 py-2"
                value={formData.contact}
                onChange={(e) =>
                  setFormData({ ...formData, contact: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded px-3 py-2"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
              <select
                className="w-full border rounded px-3 py-2"
                value={formData.class}
                onChange={(e) =>
                  setFormData({ ...formData, class: e.target.value })
                }
              >
                {Array.from({ length: 11 }).map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    Class {i + 1}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded-full font-semibold hover:bg-green-700 hover:scale-105 transition-transform duration-300"
              >
                Submit Application
              </button>
            </form>
            {message && (
              <p className="text-center mt-2 font-medium">{message}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
