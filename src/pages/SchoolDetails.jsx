import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FacebookShareButton,
  WhatsappShareButton,
  TwitterShareButton,
} from "react-share";
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaInstagram,
  FaSms,
} from "react-icons/fa";

export default function SchoolDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [school, setSchool] = useState(null);
  const [otherSchools, setOtherSchools] = useState([]);
  const [imageModal, setImageModal] = useState(false);

  // For application form
  const [applyModal, setApplyModal] = useState(false);
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    classNumber: "1",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/schools/${id}`)
      .then((res) => res.json())
      .then((data) => setSchool(data))
      .catch(console.error);

    fetch(`http://localhost:5000/schools`)
      .then((res) => res.json())
      .then((data) =>
        setOtherSchools(data.filter((s) => s.id !== parseInt(id)).slice(0, 4))
      )
      .catch(console.error);

    const handleEsc = (e) =>
      e.key === "Escape" && (setImageModal(false), setApplyModal(false));
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [id]);

  if (!school) return <p className="text-center mt-6">Loading...</p>;

  const iconContainerNormal =
    "p-6 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center";

  // Handle student form submit
  const handleApplySubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: student.name,
          email: student.email,
          contact: student.phone,
          classNumber: student.classNumber,
          school_id: id,
        }),
      });
      if (res.ok) {
        setMessage("Application submitted!");
        setStudent({ name: "", email: "", phone: "", classNumber: "1" });
      } else {
        setMessage("Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error sending application");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 relative">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row gap-6 mb-8 items-start">
        <img
          src={school.image}
          alt={school.name}
          className="w-full md:w-1/2 h-64 object-cover rounded-2xl hover:scale-105 transition-transform duration-300 cursor-pointer"
          onClick={() => setImageModal(true)}
        />
        <div className="flex-1 flex flex-col">
          <h2 className="text-3xl font-bold mb-2 hover:text-green-600 transition-colors duration-300">
            {school.name}
          </h2>
          <p className="text-gray-500 mb-4">{school.state}</p>
          <button
            onClick={() => setApplyModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-700 hover:scale-105 transition-transform duration-300 mb-4"
          >
            Apply Now
          </button>

          {/* Social Buttons */}
          <div className="flex gap-4 mb-4">
            <FacebookShareButton url={window.location.href}>
              <div className={`${iconContainerNormal} bg-[#1877F2]`}>
                <FaFacebookF className="text-white text-3xl" />
              </div>
            </FacebookShareButton>
            <TwitterShareButton url={window.location.href}>
              <div className={`${iconContainerNormal} bg-[#1DA1F2]`}>
                <FaTwitter className="text-white text-3xl" />
              </div>
            </TwitterShareButton>
            <WhatsappShareButton url={window.location.href}>
              <div className={`${iconContainerNormal} bg-[#25D366]`}>
                <FaWhatsapp className="text-white text-3xl" />
              </div>
            </WhatsappShareButton>
            <div
              className={`${iconContainerNormal} bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#dc2743]`}
            >
              <FaInstagram className="text-white text-3xl cursor-pointer" />
            </div>
            <div className={`${iconContainerNormal} bg-gray-700`}>
              <FaSms className="text-white text-3xl cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      {/* Other Schools */}
      <h3 className="text-2xl font-bold mb-4">Other Schools</h3>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {otherSchools.map((s) => (
          <div
            key={s.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col cursor-pointer"
            onClick={() => navigate(`/school/${s.id}`)}
          >
            <img
              src={s.image}
              alt={s.name}
              className="w-full h-36 object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="p-4 flex flex-col flex-grow">
              <h4 className="font-bold text-lg mb-1 hover:text-green-600 transition-colors duration-300">
                {s.name}
              </h4>
              <p className="text-gray-500 mb-2">{s.state}</p>
              <button
                onClick={() => {
                  navigate(`/school/${s.id}`);
                  setApplyModal(true);
                }}
                className="bg-green-600 text-white py-2 px-3 rounded-full w-full font-semibold hover:bg-green-700 hover:scale-105 transition-transform duration-300"
              >
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Apply Modal */}
      {applyModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={() => {
              setApplyModal(false);
              setMessage("");
            }}
          ></div>
          <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Apply to {school.name}</h2>
            <form onSubmit={handleApplySubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={student.name}
                onChange={(e) =>
                  setStudent({ ...student, name: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={student.email}
                onChange={(e) =>
                  setStudent({ ...student, email: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />
              <input
                type="text"
                placeholder="Your Phone"
                value={student.phone}
                onChange={(e) =>
                  setStudent({ ...student, phone: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />
              <select
                value={student.classNumber}
                onChange={(e) =>
                  setStudent({ ...student, classNumber: e.target.value })
                }
                className="w-full border p-2 rounded"
              >
                {[...Array(11)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    Class {i + 1}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="bg-green-600 text-white py-2 px-4 rounded-full w-full font-semibold hover:bg-green-700 hover:scale-105 transition-transform duration-300"
              >
                Submit Application
              </button>
              {message && <p className="text-center mt-2">{message}</p>}
            </form>
          </div>
        </div>
      )}

      {/* Image Lightbox */}
      {imageModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={() => setImageModal(false)}
          ></div>
          <img
            src={school.image}
            alt={school.name}
            className="relative max-h-[95vh] max-w-[95vw] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
