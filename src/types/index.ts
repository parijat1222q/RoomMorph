export interface Product {
    id: string;
    name: string;
    imageUrl: string;
    price: number;
    buyLink: string;
}

export interface DesignSuggestion {
    id: string;
    styleName: string;
    previewImageUrl: string;
    products: Product[];
}

export interface RoomAnalysis {
    detectedFurniture: string[];
    colorScheme: string[];
    suggestedStyles: DesignSuggestion[];
}