import React from "react";

function ResultDisplay({ result }) {
  if (!result) return null;

  return (
    <div className="mt-6 bg-green-50 p-5 rounded-lg border border-green-200">
      <h2 className="text-xl font-semibold">Diagnosis Result</h2>
      <p><strong>Disease:</strong> {result.disease}</p>
      <p><strong>Urgency:</strong> {result.urgency}</p>
      <p><strong>Severity Score:</strong> {result.severity_score}</p>
      <h3 className="text-lg font-semibold mt-4">Recommended Workouts:</h3>
      <ul className="list-disc ml-6">
        {result.workouts.length > 0 ? (
          result.workouts.map((w, i) => <li key={i}>{w}</li>)
        ) : (
          <li>No specific workouts found.</li>
        )}
      </ul>
    </div>
  );
}

export default ResultDisplay;
