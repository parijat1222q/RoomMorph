import React from 'react';

const styles = [
    { value: 'modern', label: 'Modern' },
    { value: 'traditional', label: 'Traditional' },
    { value: 'minimalist', label: 'Minimalist' },
    { value: 'bohemian', label: 'Bohemian' },
    { value: 'industrial', label: 'Industrial' },
];

const StyleDropdown = ({ selectedStyle, onStyleChange }) => {
    return (
        <div className="mb-4">
            <label htmlFor="style-select" className="block text-sm font-medium text-gray-700">
                Select a Style
            </label>
            <select
                id="style-select"
                value={selectedStyle}
                onChange={(e) => onStyleChange(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
            >
                {styles.map((style) => (
                    <option key={style.value} value={style.value}>
                        {style.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default StyleDropdown;