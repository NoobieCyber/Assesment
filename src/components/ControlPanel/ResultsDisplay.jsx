import React from 'react';
import { FormSection } from './ControlPanel'; // Import helper

const ResultsDisplay = ({ results }) => {
  if (results.length === 0) {
    return null; 
  }

  return (
    // Use 'mt-6' to add space above the results
    <FormSection title="Docking Results"> 
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 font-semibold text-gray-700">Pose</th>
              <th className="p-2 font-semibold text-gray-700">Score (kcal/mol)</th>
              <th className="p-2 font-semibold text-gray-700">RMSD</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.pose} className="border-b border-gray-200">
                <td className="p-2 text-gray-600">{result.pose}</td>
                <td className="p-2 text-gray-600">{result.score}</td>
                <td className="p-2 text-gray-600">{result.rmsd}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FormSection>
  );
};

export default ResultsDisplay;