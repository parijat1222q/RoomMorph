import React from 'react';
import ImageUploader from '../components/ImageUploader';
import StyleDropdown from '../components/StyleDropdown';


import { useState } from 'react';

const HomePage = () => {
    const [selectedStyle, setSelectedStyle] = useState('modern');

    const handleStyleChange = (value: string) => {
        setSelectedStyle(value);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold mb-8">RoomMorph</h1>
            <StyleDropdown selectedStyle={selectedStyle} onStyleChange={handleStyleChange} />
            <ImageUploader />
        </div>
    );
};

export default HomePage;