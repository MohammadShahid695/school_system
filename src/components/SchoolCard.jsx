import { useNavigate } from "react-router-dom";

export default function SchoolCard({ school }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/school/${school.id}`)}
      className="bg-white shadow-md rounded-lg cursor-pointer hover:shadow-xl transition"
    >
      <img
        src={school.image}
        alt={school.name}
        className="w-full h-48 object-cover rounded-t-lg"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{school.name}</h3>
        <p className="text-gray-500">{school.address}</p>
        <p className="text-gray-500">{school.city}</p>
      </div>
    </div>
  );
}
