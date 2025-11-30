import React, { useState } from "react";
import SymptomForm from "./components/SymptomForm";
import ResultDisplay from "./components/ResultDisplay";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold mb-6">Medical Center</h1>
      <div className="w-11/12 md:w-2/3 lg:w-1/2">
        <SymptomForm onResult={setResult} />
        <ResultDisplay result={result} />
      </div>
    </div>
  );
}

export default App;
