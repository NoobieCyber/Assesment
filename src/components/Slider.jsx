// src/components/Slider.js
import React from 'react';

const Slider = ({ label, min, max, step, value, onChange }) => {
  return (
    <div className="w-full">
      <label className="flex justify-between text-sm font-medium text-gray-700">
        <span>{label}</span>
        <span className="font-bold text-gray-900">{value}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer mt-2"
      />
    </div>
  );
};

export default Slider;