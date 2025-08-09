import React from 'react';

interface ARViewerProps {
    modelSrc: string;
}

const ARViewer: React.FC<ARViewerProps> = ({ modelSrc }) => {
    return (
        <div className="ar-viewer">
            <model-viewer
                src={modelSrc}
                alt="3D furniture model"
                auto-rotate
                camera-controls
                style={{ width: '100%', height: '100%' }}
            >
                <button slot="ar-button" id="ar-button" style={{ display: 'none' }}>
                    View in AR
                </button>
            </model-viewer>
        </div>
    );
};

export default ARViewer;