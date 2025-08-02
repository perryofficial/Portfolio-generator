import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ProfessionalsList() {
  const [profiles, setProfiles] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = () => {
    axios.get("http://localhost:5000/profiles").then((res) => setProfiles(res.data));
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this profile?")) {
      await axios.delete(`http://localhost:5000/profiles/${id}`);
      fetchProfiles();
    }
  };

  const filtered = profiles.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.skills.join(",").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <button 
        className="mb-4 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
        onClick={() => navigate("/")}
      >
        ⬅ Back to Templates
      </button>

      <h2 className="text-3xl font-bold text-indigo-600 mb-6">Professionals List</h2>
      
      <input 
        className="w-full sm:w-1/3 p-2 mb-6 border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400" 
        placeholder="Filter by name or skill..." 
        onChange={(e) => setSearch(e.target.value)} 
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map((profile) => (
          <div key={profile.id} className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-xl transition">
            <img src={profile.profileImage} alt={profile.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
            <h3 className="text-lg font-semibold">{profile.name}</h3>
            <p className="text-indigo-500">{profile.title}</p>
            <p className="text-gray-500 mt-2 text-sm line-clamp-3">{profile.bio}</p>
            <div className="flex flex-wrap justify-center mt-2">
              {profile.skills.map((skill, idx) => (
                <span key={idx} className="m-1 px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex justify-center mt-4 space-x-2">
              <button 
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg"
                onClick={() => navigate(`/portfolio/${profile.id}`)}
              >
                View
              </button>
              <button 
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg"
                onClick={() => navigate(`/edit/${profile.id}`)}
              >
                Edit
              </button>
              <button 
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                onClick={() => handleDelete(profile.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
