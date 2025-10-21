// src/components/LigandPreparation.js
import React, { useState } from 'react';
import ProteinViewer from './ProteinViewer'; 
import ToggleSwitch from './ToggleSwitch';

const LigandPreparation = ({ ligandFile, setLigandFile }) => {
  const [smilesString, setSmilesString] = useState('');
  const [spin, setSpin] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      setLigandFile(file); // Calls prop from App.js
      setSmilesString(''); 
    }
  };

  const handleSmilesChange = (e) => {
    setSmilesString(e.target.value);
    setLigandFile(null); // Calls prop from App.js
    document.getElementById('ligand-file').value = null;
  };

  const handleGenerate = () => {
    if (ligandFile) {
      console.log("Generating ligand from file:", ligandFile.name);
      // API call for file processing...
    } else if (smilesString) {
      console.log("Generating ligand from SMILES:", smilesString);
      // API call for SMILES processing...
    } else {
      alert("Please upload a file or enter a SMILES string.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Ligand Preparation</h1>

      {/* Ligand File Upload Section */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 mb-6">
        <label htmlFor="ligand-file" className="block text-sm font-medium text-gray-700 mb-2">
          Ligand File (SDF/MOL2)
        </label>
        <input
          id="ligand-file"
          type="file"
          accept=".sdf, .mol2, .pdbqt"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />
      </div>

      {/* OR Divider */}
      <div className="flex items-center justify-center my-6">
        <span className="relative inline-block px-4 bg-gray-100 text-sm font-medium text-gray-500">
          <span className="absolute inset-0 flex items-center" aria-hidden="true">
            <span className="w-full border-t border-gray-300"></span>
          </span>
          <span className="relative">OR</span>
        </span>
      </div>

      {/* SMILES String Section */}
      <div className="bg-white p-6 rounded-lg shadow border border-gray-200 mb-6">
        <label htmlFor="smiles-string" className="block text-sm font-medium text-gray-700 mb-2">
          Enter SMILES string
        </label>
        <input
          id="smiles-string"
          type="text"
          value={smilesString}
          onChange={handleSmilesChange}
          placeholder="e.g., C[C@H](O)c1ccccc1"
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Action Button */}
      <div className="flex justify-end">
        <button 
          onClick={handleGenerate}
          className="py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors
                     disabled:bg-gray-400"
          disabled={!ligandFile && !smilesString}
        >
          Generate Ligand
        </button>
      </div>

      {/* --- VISUALIZATION SECTION --- */}
      {ligandFile && (
        <div className="mt-10 bg-white p-6 rounded-lg shadow border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Ligand Structure Visualization
            </h2>
            <ToggleSwitch 
              label="Enable 3D Spin" 
              enabled={spin} 
              setEnabled={setSpin} 
            />
          </div>
          
          <div className="w-full h-[500px] rounded-lg border border-gray-300 relative">
            <ProteinViewer 
              proteinFile={ligandFile} 
              spin={spin} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default LigandPreparation;