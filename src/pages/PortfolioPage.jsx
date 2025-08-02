import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Template1 from "../templates/Template1";
import Template2 from "../templates/Template2";
export default function PortfolioPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/profiles/${id}`).then((res) => setProfile(res.data));
  }, [id]);

  if (!profile) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <button 
        className="mb-4 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
        onClick={() => navigate(-1)}
      >
        ⬅ Back
      </button>

      {profile.templateId === "1" 
        ? <Template1 data={profile} /> 
        : <Template2 data={profile} />
      }
    </div>
  );
}
