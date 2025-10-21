import React from 'react';
import { FormSection, StyledInput } from './ControlPanel'; // Import helpers

const SearchSpaceForm = ({ value, onChange }) => {
    const handleCenterChange = (axis, val) => {
        onChange({ ...value, center: { ...value.center, [axis]: parseFloat(val) || 0 } });
    };
    const handleSizeChange = (axis, val) => {
        onChange({ ...value, size: { ...value.size, [axis]: parseFloat(val) || 0 } });
    };

    return (
        <FormSection title="2. Define Search Space">
            {/* Center Inputs */}
            <label className="block text-sm font-medium text-gray-600 mb-2">Center (x, y, z)</label>
            <div className="grid grid-cols-3 gap-3 mb-3">
                <StyledInput type="number" value={value.center.x} onChange={e => handleCenterChange('x', e.target.value)} />
                <StyledInput type="number" value={value.center.y} onChange={e => handleCenterChange('y', e.target.value)} />
                <StyledInput type="number" value={value.center.z} onChange={e => handleCenterChange('z', e.target.value)} />
            </div>

            {/* Size Inputs */}
            <label className="block text-sm font-medium text-gray-600 mb-2">Size (Å)</label>
            <div className="grid grid-cols-3 gap-3">
                <StyledInput type="number" value={value.size.x} onChange={e => handleSizeChange('x', e.target.value)} />
                <StyledInput type="number" value={value.size.y} onChange={e => handleSizeChange('y', e.target.value)} />
                <StyledInput type="number" value={value.size.z} onChange={e => handleSizeChange('z', e.target.value)} />
            </div>
        </FormSection>
    );
};

export default SearchSpaceForm;