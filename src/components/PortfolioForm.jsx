import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

export default function PortfolioForm({ editMode }) {
  const { templateId, id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: uuidv4(),
    templateId,
    name: "",
    title: "",
    tagline: "",
    profileImage: "",
    bio: "",
    email: "",
    phone: "",
    location: "",
    skills: [],
    projects: [
      { title: "", image: "", desc: "" },
      { title: "", image: "", desc: "" },
    ],
    contact: { message: "" },
  });

  useEffect(() => {
    if (editMode && id) {
      axios.get(`http://localhost:5000/profiles/${id}`).then((res) => setFormData(res.data));
    }
  }, [editMode, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSkillsChange = (e) => {
    setFormData({ ...formData, skills: e.target.value.split(",") });
  };

  const handleProjectChange = (index, key, value) => {
    const updatedProjects = [...formData.projects];
    updatedProjects[index][key] = value;
    setFormData({ ...formData, projects: updatedProjects });
  };

  const handleImageUpload = (e, type, index = null) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === "profile") {
        setFormData({ ...formData, profileImage: reader.result });
      } else if (type === "project" && index !== null) {
        const updatedProjects = [...formData.projects];
        updatedProjects[index].image = reader.result;
        setFormData({ ...formData, projects: updatedProjects });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editMode) {
      await axios.put(`http://localhost:5000/profiles/${formData.id}`, formData);
    } else {
      await axios.post("http://localhost:5000/profiles", formData);
    }
    navigate("/professionals");
  };

  const inputClass =
    "w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none";

  return (
    <div className="min-h-screen flex justify-center bg-gray-50 py-8 px-4">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8">
        <button onClick={() => navigate(-1)} className="mb-4 text-indigo-600 hover:underline">
          ⬅ Back
        </button>
        <h2 className="text-2xl font-semibold text-indigo-700 mb-6">
          {editMode ? "Edit Portfolio" : "Create Portfolio"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Hero Section */}
          <input name="name" className={inputClass} placeholder="Full Name" value={formData.name} onChange={handleChange} />
          <input name="title" className={inputClass} placeholder="Title (e.g. Web Developer)" value={formData.title} onChange={handleChange} />
          <input name="tagline" className={inputClass} placeholder="Tagline" value={formData.tagline} onChange={handleChange} />
          <div>
            <label className="block mb-1 font-medium">Profile Image</label>
            <input type="file" accept="image/*" className={inputClass} onChange={(e) => handleImageUpload(e, "profile")} />
            {formData.profileImage && <img src={formData.profileImage} alt="preview" className="w-20 h-20 rounded-full mt-2" />}
          </div>

          {/* About Me */}
          <textarea name="bio" className={inputClass} placeholder="Short Bio" value={formData.bio} onChange={handleChange}></textarea>
          <input name="email" className={inputClass} placeholder="Email" value={formData.email} onChange={handleChange} />
          <input name="phone" className={inputClass} placeholder="Phone" value={formData.phone} onChange={handleChange} />
          <input name="location" className={inputClass} placeholder="Location" value={formData.location} onChange={handleChange} />

          {/* Skills */}
          <input className={inputClass} placeholder="Skills (comma separated)" value={formData.skills.join(",")} onChange={handleSkillsChange} />

          {/* Projects */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Projects</h3>
            {formData.projects.map((project, i) => (
              <div key={i} className="space-y-1 mb-3">
                <input
                  placeholder="Project Title"
                  className={inputClass}
                  value={project.title}
                  onChange={(e) => handleProjectChange(i, "title", e.target.value)}
                />
                <input
                  type="file"
                  accept="image/*"
                  className={inputClass}
                  onChange={(e) => handleImageUpload(e, "project", i)}
                />
                {project.image && <img src={project.image} alt="preview" className="w-32 h-20 mt-2 rounded" />}
                <textarea
                  placeholder="Project Description"
                  className={inputClass}
                  value={project.desc}
                  onChange={(e) => handleProjectChange(i, "desc", e.target.value)}
                />
              </div>
            ))}
          </div>

          {/* Contact */}
          <textarea
            className={inputClass}
            placeholder="Contact Message"
            value={formData.contact.message}
            onChange={(e) => setFormData({ ...formData, contact: { ...formData.contact, message: e.target.value } })}
          ></textarea>

          <button type="submit" className="w-full py-3 mt-5 bg-green-500 text-white rounded-lg hover:bg-green-600">
            {editMode ? "Update Portfolio" : "Submit Portfolio"}
          </button>
        </form>
      </div>
    </div>
  );
}
