import React from "react";

export default function Template2({ data }) {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <div className="bg-indigo-700 text-white py-10 px-6 flex flex-col md:flex-row items-center md:items-start md:justify-center gap-6">
        <img
          src={data.profileImage}
          alt={data.name}
          className="w-32 h-32 rounded-full border-4 border-white object-cover"
        />
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold">{data.name}</h1>
          <h3 className="text-lg text-indigo-200">{data.title}</h3>
          <p className="mt-2">{data.tagline}</p>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white py-8 px-6 max-w-4xl mx-auto shadow-sm mt-6 rounded-lg">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-3">About Me</h2>
        <p className="text-gray-700">{data.bio}</p>
        <p className="text-sm mt-2 text-gray-500">
          📧 {data.email} | 📞 {data.phone} | 📍 {data.location}
        </p>
      </div>

      {/* Skills Section */}
      <div className="bg-indigo-50 py-8 px-6 max-w-4xl mx-auto mt-6 rounded-lg">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-3">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <div className="bg-white py-8 px-6 max-w-5xl mx-auto mt-6 rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-4">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.projects.map((proj, idx) => (
            <div key={idx} className="bg-gray-50 p-4 rounded-lg shadow hover:shadow-md transition">
              {proj.image && (
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="rounded mb-3 w-full h-40 object-cover"
                />
              )}
              <h3 className="text-lg font-semibold">{proj.title}</h3>
              <p className="text-sm text-gray-600">{proj.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      {data.contact?.message && (
        <div className="bg-indigo-700 text-white py-8 px-6 text-center mt-8">
          <h2 className="text-2xl font-semibold mb-2">Get in Touch</h2>
          <p className="text-indigo-100">{data.contact.message}</p>
        </div>
      )}
    </div>
  );
}
