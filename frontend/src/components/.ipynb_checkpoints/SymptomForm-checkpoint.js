import React, { useState } from "react";
import { predictDisease } from "../api";

const symptomList = [
  "itching", "skin_rash", "joint_pain", "stomach_pain", "chills",
  "vomiting", "fatigue", "headache", "cough", "fever"
  // (You can load all symptoms from backend or manually add all)
];

function SymptomForm({ onResult }) {
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleSymptom = (symptom) => {
    setSelected((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = await predictDisease(selected);
    onResult(data);
    setLoading(false);
  };

  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-semibold mb-4">Select Your Symptoms</h2>
      <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-scroll border p-3">
        {symptomList.map((symptom) => (
          <label key={symptom} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selected.includes(symptom)}
              onChange={() => toggleSymptom(symptom)}
            />
            {symptom}
          </label>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Checking..." : "Predict Disease"}
      </button>
    </div>
  );
}

export default SymptomForm;
