import React from "react";

export default function Template1({ data }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 max-w-3xl mx-auto">
      <div className="text-center">
        <img src={data.profileImage} alt={data.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"/>
        <h1 className="text-2xl font-bold">{data.name}</h1>
        <h3 className="text-indigo-600 font-medium">{data.title}</h3>
        <p className="text-gray-600 mt-2">{data.tagline}</p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold border-b pb-2">About Me</h2>
        <p className="text-gray-700 mt-2">{data.bio}</p>
        <p className="text-sm mt-2">📧 {data.email} | 📞 {data.phone} | 📍 {data.location}</p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold border-b pb-2">Skills</h2>
        <div className="flex flex-wrap mt-2">
          {data.skills.map((skill, idx) => (
            <span key={idx} className="m-1 px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold border-b pb-2">Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
          {data.projects.map((proj, idx) => (
            <div key={idx} className="border rounded-lg p-2 bg-gray-50">
              {proj.image && <img src={proj.image} alt={proj.title} className="rounded mb-1"/>}
              <h3 className="text-sm font-semibold">{proj.title}</h3>
              <p className="text-xs text-gray-500">{proj.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
