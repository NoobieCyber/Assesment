// src/components/DockingChart.js
import React from 'react';

const DockingChart = ({ results }) => {
  if (!results || results.length === 0) return null;

  // Find the most negative (best) and least negative (worst) affinities
  const affinities = results.map(r => r.affinity);
  const minAffinity = Math.min(...affinities); // e.g., -7.5
  const maxAffinity = Math.max(...affinities); // e.g., -6.7

  // Normalize the affinity to a 0-100 scale for bar height
  // A -7.5 (min) should be the tallest (100%)
  // A -6.7 (max) should be shorter
  // We add 1 to the range to avoid division by zero if all values are the same
  const range = Math.abs(maxAffinity - minAffinity) + 1;
  
  const getBarHeight = (affinity) => {
    // How "far" is this value from the *worst* score?
    const normalizedValue = Math.abs(maxAffinity - affinity);
    // Calculate percentage height
    let heightPercent = (normalizedValue / range) * 100;
    // Ensure a minimum height of 10% so it's visible
    return Math.max(10, heightPercent);
  };

  return (
    <div className="w-full h-64 bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h4 className="text-sm font-medium text-gray-600 mb-2">Binding Energies</h4>
      <div className="w-full h-full flex items-end justify-around gap-2">
        {results.map((result) => (
          <div key={result.pose} className="flex-1 flex flex-col items-center">
            <div 
              className="w-full bg-blue-500 rounded-t-md"
              style={{ height: `${getBarHeight(result.affinity)}%` }}
              title={`Affinity: ${result.affinity}`}
            >
              {/* Bar */}
            </div>
            <span className="text-xs font-medium text-gray-500 mt-1">
              Pose {result.pose}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DockingChart;