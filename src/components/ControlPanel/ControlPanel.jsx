import React from 'react';
import ProteinUpload from './ProteinUpload';
import SearchSpaceForm from './SearchSpaceForm';
import LigandUpload from './LigandUpload';
import DockingParameters from './DockingParameters';
import ResultsDisplay from './ResultsDisplay';

const ControlPanel = ({ onProteinUpload, onLigandUpload, searchBox, onSearchBoxChange, onRunDocking, results }) => {
  return (
    // Fixed width, white background, padding, scrollable, and a right border
    <div className="w-96 bg-white p-5 overflow-y-auto border-r border-gray-200 shadow-md">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Docking Setup</h1>
      
      <ProteinUpload onUpload={onProteinUpload} />
      <SearchSpaceForm value={searchBox} onChange={onSearchBoxChange} />
      <LigandUpload onUpload={onLigandUpload} />
      <DockingParameters />
      
      <button 
        className="w-full py-3 px-4 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-200" 
        onClick={onRunDocking}
      >
        Run Docking
      </button>
      
      <ResultsDisplay results={results} />
    </div>
  );
};

// Helper component for consistent section styling
export const FormSection = ({ title, children }) => (
  <div className="mb-6 pb-5 border-b border-gray-200">
    <h3 className="text-base font-semibold text-gray-700 mb-3">{title}</h3>
    {children}
  </div>
);

// Helper component for consistent input styling
export const StyledInput = (props) => (
  <input 
    {...props}
    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
  />
);

export default ControlPanel;