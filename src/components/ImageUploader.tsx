import React, { useState } from 'react';


const ImageUploader: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [uploading, setUploading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setSelectedImage(event.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!selectedImage) return;

        setUploading(true);
        setError(null);

        try {
            // Convert file to base64
            const toBase64 = (file: File) =>
                new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onload = () => resolve(reader.result as string);
                    reader.onerror = error => reject(error);
                });

            const base64Image = await toBase64(selectedImage);
            // Send to backend API
            const response = await fetch('/api/upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/octet-stream' },
                body: base64Image,
            });
            const data = await response.json();
            if (response.ok) {
                console.log('Image uploaded successfully:', data.imageUrl);
                // Handle the imageUrl (e.g., save metadata to Supabase)
            } else {
                setError(data.error || 'Failed to upload image.');
            }
        } catch (err) {
            setError('Failed to upload image. Please try again.');
            console.error(err);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex flex-col items-center">
            <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="mb-4"
            />
            <button
                onClick={handleUpload}
                disabled={uploading || !selectedImage}
                className={`px-4 py-2 text-white ${uploading ? 'bg-gray-400' : 'bg-blue-500'} rounded`}
            >
                {uploading ? 'Uploading...' : 'Upload Image'}
            </button>
            {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>
    );
};

export default ImageUploader;