import React from 'react';

interface DesignSuggestionCardProps {
    imageUrl: string;
    arModelUrl: string;
    products: { name: string; link: string }[];
}

const DesignSuggestionCard: React.FC<DesignSuggestionCardProps> = ({ imageUrl, arModelUrl, products }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            <img src={imageUrl} alt="Design Suggestion" className="w-full h-48 object-cover rounded-md" />
            <div className="mt-4">
                <a href={arModelUrl} className="text-blue-500 hover:underline">
                    View in AR
                </a>
            </div>
            <div className="mt-4">
                <h3 className="text-lg font-semibold">Suggested Products:</h3>
                <ul className="list-disc pl-5">
                    {products.map((product, index) => (
                        <li key={index}>
                            <a href={product.link} className="text-blue-500 hover:underline">
                                {product.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default DesignSuggestionCard;