import React from 'react';

interface Product {
    id: string;
    name: string;
    image: string;
    price: string;
    buyLink: string;
}

interface ProductListProps {
    products: Product[];
}

const ProductList: React.FC<ProductListProps> = ({ products }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map(product => (
                <div key={product.id} className="border rounded-lg p-4 shadow-md">
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md" />
                    <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
                    <p className="text-gray-700">{product.price}</p>
                    <a href={product.buyLink} className="mt-2 inline-block bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                        Buy Now
                    </a>
                </div>
            ))}
        </div>
    );
};

export default ProductList;