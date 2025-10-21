// src/App.js
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ProteinPreparation from './components/ProteinPreparation';
import LigandPreparation from './components/LigandPreparation';
import MolecularDocking from './components/MolecularDocking';

function App() {
  const [activeTab, setActiveTab] = useState('protein');

  // --- LIFTED STATE ---
  // This state is shared by all child components
  const [proteinFile, setProteinFile] = useState(null);
  const [ligandFile, setLigandFile] = useState(null);
  // --------------------

  const renderContent = () => {
    switch (activeTab) {
      case 'protein':
        return (
          <ProteinPreparation 
            // Pass the state *and* the setter function
            proteinFile={proteinFile}
            setProteinFile={setProteinFile}
          />
        );
      case 'ligand':
        return (
          <LigandPreparation 
            // Pass the state *and* the setter function
            ligandFile={ligandFile}
            setLigandFile={setLigandFile}
          />
        );
      case 'docking':
        return (
          <MolecularDocking 
            // Pass the files *to* the docking component
            proteinFile={proteinFile}
            ligandFile={ligandFile}
          />
        );
      default:
        return <ProteinPreparation proteinFile={proteinFile} setProteinFile={setProteinFile} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto p-8">
          {/* Tab Navigation */}
          <div className="mb-6 border-b border-gray-300">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('protein')}
                className={`pb-3 px-1 font-medium ${
                  activeTab === 'protein'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Protein Preparation
              </button>
              <button
                onClick={() => setActiveTab('ligand')}
                className={`pb-3 px-1 font-medium ${
                  activeTab === 'ligand'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Ligand Preparation
              </button>
              <button
                onClick={() => setActiveTab('docking')}
                className={`pb-3 px-1 font-medium ${
                  activeTab === 'docking'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Molecular Docking
              </button>
            </nav>
          </div>
          
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;