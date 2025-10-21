// src/components/ProteinPreparation.js
import React, { useState } from 'react';
import ToggleSwitch from './ToggleSwitch';
import ProteinViewer from './ProteinViewer'; 

const ProteinPreparation = ({ proteinFile, setProteinFile }) => {
  // --- Form States ---
  const [removeWater, setRemoveWater] = useState(true);
  const [removeLigands, setRemoveLigands] = useState(true);
  const [fixAtoms, setFixAtoms] = useState(true);
  const [capTermini, setCapTermini] = useState(true);
  const [addHydrogens, setAddHydrogens] = useState(true);
  const [fixBonds, setFixBonds] = useState(true);
  const [ph, setPh] = useState(7.4);
  const [removeChains, setRemoveChains] = useState('');
  const [spin, setSpin] = useState(false); 

  // --- State for loading and stats ---
  const [isLoading, setIsLoading] = useState(false);
  const [cleanedProteinStats, setCleanedProteinStats] = useState(null);

  // When a new file is uploaded, hide the old stats
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setProteinFile(e.target.files[0]); // Calls prop from App.js
      setCleanedProteinStats(null); // Hide old stats
    }
  };
  
  // This function now simulates an API call
  const handleCleanProtein = () => {
    if (!proteinFile) {
        alert("Please select a protein file first.");
        return;
    }
    
    setIsLoading(true);
    setCleanedProteinStats(null); // Hide old stats
    
    // --- Simulate API call (2 seconds) ---
    console.log("Cleaning protein with options:", { removeWater, ph });
    setTimeout(() => {
      // Mock data from your screenshot
      const mockStats = { 
        residues: 305, 
        atoms: 4912, 
        chains: 1 
      };
      setCleanedProteinStats(mockStats);
      setIsLoading(false);
      
    }, 2000); 
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Protein Preparation</h1>

      {/* --- File Upload --- */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 mb-6">
        <label htmlFor="pdb-file" className="block text-sm font-medium text-gray-700 mb-2">
          Protein PDB
        </label>
        <input
          id="pdb-file"
          type="file"
          accept=".pdb, .pdbqt"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />
      </div>

      {/* --- Cleanup Options --- */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Protein Cleanup Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
          <ToggleSwitch label="Remove Water Molecules" enabled={removeWater} setEnabled={setRemoveWater} />
          <ToggleSwitch label="Add Hydrogens" enabled={addHydrogens} setEnabled={setAddHydrogens} />
          <ToggleSwitch label="Remove Ligands/Heteroatoms" enabled={removeLigands} setEnabled={setRemoveLigands} />
          <ToggleSwitch label="Fix Disulfied Bonds" enabled={fixBonds} setEnabled={setFixBonds} />
          <ToggleSwitch label="Fix Missing Atoms" enabled={fixAtoms} setEnabled={setFixAtoms} />
          <div /> 
          <ToggleSwitch label="Cap Termini" enabled={capTermini} setEnabled={setCapTermini} />
        </div>
      </div>

      {/* --- Other Parameters --- */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          <div>
            <label htmlFor="ph-slider" className="block text-sm font-medium text-gray-700">
              pH for Protonation: <span className="font-bold text-gray-900">{ph}</span>
            </label>
            <input
              id="ph-slider"
              type="range"
              min="0"
              max="14"
              step="0.1"
              value={ph}
              onChange={(e) => setPh(e.target.value)}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2"
            />
          </div>
          <div>
            <label htmlFor="remove-chains" className="block text-sm font-medium text-gray-700">
              Remove Chains (comma-separated)
            </label>
            <input
              id="remove-chains"
              type="text"
              value={removeChains}
              onChange={(e) => setRemoveChains(e.target.value)}
              placeholder="e.g., B,C"
              className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* --- Action Button --- */}
      <div className="flex justify-end">
        <button 
          onClick={handleCleanProtein}
          disabled={isLoading || !proteinFile}
          className="py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors
                     disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Cleaning...' : 'Clean Protein'}
        </button>
      </div>

      {/* --- Cleaned Protein Details Section --- */}
      {cleanedProteinStats && (
        <div className="mt-10 bg-white p-6 rounded-lg shadow border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Cleaned Protein Details
          </h2>
          <div className="grid grid-cols-3 gap-4 border border-gray-200 rounded-lg p-4">
            <div>
              <span className="block text-sm font-medium text-gray-500">Total Residues</span>
              <span className="text-lg font-bold text-gray-900">{cleanedProteinStats.residues}</span>
            </div>
            <div>
              <span className="block text-sm font-medium text-gray-500">Number of Atoms</span>
              <span className="text-lg font-bold text-gray-900">{cleanedProteinStats.atoms}</span>
            </div>
            <div>
              <span className="block text-sm font-medium text-gray-500">Chains</span>
              <span className="text-lg font-bold text-gray-900">{cleanedProteinStats.chains}</span>
            </div>
          </div>
        </div>
      )}

      {/* --- Visualization Section --- */}
      {proteinFile && (
        <div className={`bg-white p-6 rounded-lg shadow border border-gray-200 ${cleanedProteinStats ? 'mt-6' : 'mt-10'}`}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              {cleanedProteinStats ? 'Cleaned Structure Visualization' : 'Protein Structure Visualization'}
            </h2>
            <ToggleSwitch 
              label="Enable 3D Spin" 
              enabled={spin} 
              setEnabled={setSpin} 
            />
          </div>
          
          <div className="w-full h-[500px] rounded-lg border border-gray-300 relative">
            <ProteinViewer 
              proteinFile={proteinFile} 
              spin={spin} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProteinPreparation;