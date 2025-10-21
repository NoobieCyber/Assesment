// src/components/ControlPanel/LigandUpload.js
import React from 'react';
import { FormSection, StyledInput } from './ControlPanel'; 

const LigandUpload = ({ onUpload }) => {
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <FormSection title="3. Upload Ligand (SDF/MOL2)">
      <StyledInput 
        type="file" 
        accept=".sdf, .mol2, .pdbqt" 
        onChange={handleFileChange} 
      />
    </FormSection>
  );
};

export default LigandUpload;