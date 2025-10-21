// src/components/ControlPanel/DockingParameters.js
import React, { useState } from 'react';
import { FormSection, StyledInput } from './ControlPanel';

const DockingParameters = () => {
  const [exhaustiveness, setExhaustiveness] = useState(8);

  return (
    <FormSection title="4. Docking Parameters">
      <label htmlFor="exhaustiveness" className="block text-sm font-medium text-gray-600 mb-2">
        Exhaustiveness: {exhaustiveness}
      </label>
      <input
        id="exhaustiveness"
        type="range"
        min="1"
        max="32"
        value={exhaustiveness}
        onChange={(e) => setExhaustiveness(e.target.value)}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
      />
    </FormSection>
  );
};

export default DockingParameters;