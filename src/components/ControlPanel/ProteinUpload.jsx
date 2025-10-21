import React from 'react';
import { FormSection, StyledInput } from './ControlPanel'; // Import helpers

const ProteinUpload = ({ onUpload }) => {
  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <FormSection title="1. Upload Protein (PDB)">
      <StyledInput type="file" accept=".pdb" onChange={handleFileChange} />
    </FormSection>
  );
};

export default ProteinUpload;