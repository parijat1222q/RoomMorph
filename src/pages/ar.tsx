import React from 'react';
import ARViewer from '../components/ARViewer';

const ARPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-2xl font-bold mb-4">Augmented Reality Preview</h1>
            <ARViewer />
        </div>
    );
};

export default ARPage;