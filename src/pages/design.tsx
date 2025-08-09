import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import DesignSuggestionCard from '../components/DesignSuggestionCard';
import { supabase } from '../lib/supabase';

const DesignPage = () => {
    const router = useRouter();
    const { id } = router.query; // Assuming the room ID is passed as a query parameter
    const [designData, setDesignData] = useState(null);

    useEffect(() => {
        const fetchDesignData = async () => {
            if (id) {
                const { data, error } = await supabase
                    .from('designs')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (error) {
                    console.error('Error fetching design data:', error);
                } else {
                    setDesignData(data);
                }
            }
        };

        fetchDesignData();
    }, [id]);

    if (!designData) {
        return <div>Loading...</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Design Suggestions</h1>
            <img src={designData.originalImageUrl} alt="Original Room" className="mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {designData.suggestions.map((suggestion) => (
                    <DesignSuggestionCard key={suggestion.id} suggestion={suggestion} />
                ))}
            </div>
        </div>
    );
};

export default DesignPage;