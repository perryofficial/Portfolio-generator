import React from "react";
import { useNavigate } from "react-router-dom";

export default function TemplateSelection() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center p-10 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-10 text-indigo-700">Select a Portfolio Template</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
        
        <div className="bg-white shadow-lg rounded-2xl p-6 w-72 hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold text-gray-700">Template 1</h3>
          <p className="text-gray-500 my-2">Bright and Clean Layout</p>
          <button 
            className="mt-4 w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600"
            onClick={() => navigate("/form/1")}
          >
            Use Template 1
          </button>
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6 w-72 hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold text-gray-700">Template 2</h3>
          <p className="text-gray-500 my-2">Modern Dark Layout</p>
          <button 
            className="mt-4 w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600"
            onClick={() => navigate("/form/2")}
          >
            Use Template 2
          </button>
        </div>

      </div>

      <button
        className="mt-12 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
        onClick={() => navigate("/professionals")}
      >
        Go to Professionals List
      </button>
    </div>
  );
}
