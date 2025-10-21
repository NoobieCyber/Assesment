// src/components/MolecularDocking.js
import React, { useState } from 'react';
import ProteinViewer from './ProteinViewer';
import Slider from './Slider'; 
import ToggleSwitch from './ToggleSwitch'; 
import DockingChart from './DockingChart'; 

const MolecularDocking = ({ proteinFile, ligandFile }) => {
  
  const [proteinSpin, setProteinSpin] = useState(false);
  const [ligandSpin, setLigandSpin] =useState(false);

  // Sliders state (no change)
  const [gridCenter, setGridCenter] = useState({ x: 25, y: 25, z: 1 });
  const [gridSize, setGridSize] = useState({ x: 20, y: 20, z: 20 });
  const [exhaustiveness, setExhaustiveness] = useState(8);
  const [bindingModes, setBindingModes] = useState(9);

  // --- 2. NEW: State for loading and results ---
  const [isLoading, setIsLoading] = useState(false);
  const [dockingResults, setDockingResults] = useState(null);
  const [selectedPose, setSelectedPose] = useState(1);

  const searchBox = {
    center: gridCenter,
    size: gridSize
  };

  // --- 3. MODIFIED: Simulate docking ---
  const handleRunDocking = () => {
    console.log("Running Docking with:", { /* ... */ });
    setIsLoading(true);
    setDockingResults(null); // Clear old results

    // Simulate API call
    setTimeout(() => {
      // Mock data based on your screenshot
      const mockResults = [
        { pose: 1, affinity: -7.5 },
        { pose: 2, affinity: -7.4 },
        { pose: 3, affinity: -7.2 },
        { pose: 4, affinity: -7.1 },
        { pose: 5, affinity: -7.0 },
        { pose: 6, affinity: -6.9 },
        { pose: 7, affinity: -6.8 },
        { pose: 8, affinity: -6.8 },
        { pose: 9, affinity: -6.7 },
      ];
      
      setDockingResults(mockResults);
      setSelectedPose(mockResults[0].pose); // Select the first pose
      setIsLoading(false);
    }, 2500); // Simulate 2.5 second docking
  };

  return (
    <div className="max-w-7xl mx-auto"> 
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Molecular Docking</h1>

      {/* --- Viewers (No Change) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Protein Structure</h2>
            <ToggleSwitch label="Spin" enabled={proteinSpin} setEnabled={setProteinSpin} />
          </div>
          <div className="w-full h-[400px] rounded-lg border border-gray-300 relative">
            <ProteinViewer 
              proteinFile={proteinFile} 
              spin={proteinSpin} 
              searchBox={searchBox} 
            />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Ligand Structure</h2>
            <ToggleSwitch label="Spin" enabled={ligandSpin} setEnabled={setLigandSpin} />
          </div>
          <div className="w-full h-[400px] rounded-lg border border-gray-300 relative">
            <ProteinViewer
              proteinFile={ligandFile} 
              spin={ligandSpin} 
            />
          </div>
        </div>
      </div>

      {/* --- Sliders (No Change) --- */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Grid Center</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4">
          <Slider label="Center X (Å)" value={gridCenter.x} onChange={(v) => setGridCenter({...gridCenter, x: v})} min={-50} max={50} step={1} />
          <Slider label="Center Y (Å)" value={gridCenter.y} onChange={(v) => setGridCenter({...gridCenter, y: v})} min={-50} max={50} step={1} />
          <Slider label="Center Z (Å)" value={gridCenter.z} onChange={(v) => setGridCenter({...gridCenter, z: v})} min={-50} max={50} step={1} />
        </div>
        <h2 className="text-lg font-semibold text-gray-800 mt-6 mb-4">Grid Box Size</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4">
          <Slider label="Size X (Å)" value={gridSize.x} onChange={(v) => setGridSize({...gridSize, x: v})} min={1} max={50} step={1} />
          <Slider label="Size Y (Å)" value={gridSize.y} onChange={(v) => setGridSize({...gridSize, y: v})} min={1} max={50} step={1} />
          <Slider label="Size Z (Å)" value={gridSize.z} onChange={(v) => setGridSize({...gridSize, z: v})} min={1} max={50} step={1} />
        </div>
      </div>

      {/* --- Docking Parameters (No Change) --- */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Docking Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          <Slider label="Exhaustiveness" value={exhaustiveness} onChange={setExhaustiveness} min={1} max={32} step={1} />
          <Slider label="Number of Binding Modes" value={bindingModes} onChange={setBindingModes} min={1} max={20} step={1} />
        </div>
      </div>

      {/* --- 4. MODIFIED: Action Button --- */}
      <div className="flex justify-end">
        <button 
          onClick={handleRunDocking}
          className="py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors
                     disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={!proteinFile || !ligandFile || isLoading}
        >
          {isLoading ? 'Running Docking...' : 'Run Docking'}
        </button>
      </div>

      {/* --- 5. NEW: Docking Results Section --- */}
      {/* This section only appears after results are set */}
      {dockingResults && (
        <div className="mt-10 bg-white p-6 rounded-lg shadow border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Docking Results
          </h2>
          
          {/* Chart */}
          <div className="mb-6">
            <DockingChart results={dockingResults} />
          </div>

          {/* Poses Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="pose-select" className="block text-sm font-medium text-gray-700 mb-2">
                Docked Poses
              </label>
              <select
                id="pose-select"
                value={selectedPose}
                onChange={(e) => setSelectedPose(Number(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              >
                {dockingResults.map((result) => (
                  <option key={result.pose} value={result.pose}>
                    Pose {result.pose} (Affinity: {result.Affin})
                  </option>
                ))}
              </select>
            </div>
            
            {/* Download Button */}
            <div className="md:col-start-3 flex items-end justify-end">
              <button className="py-2 px-4 bg-gray-100 text-gray-700 font-semibold rounded-lg border border-gray-300 hover:bg-gray-200">
                Download Complex
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MolecularDocking;