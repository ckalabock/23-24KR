import { useState, useEffect } from "react";
import { fetchTechnologies } from "../api/fetchTechnologies";

export function useTechnologiesApi() {
    const [data, setData] = useState([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            loadData();
        }, 400);

        return () => clearTimeout(timeout);
    }, [query]);

    const loadData = async () => {
        try {
            setLoading(true);
            const result = await fetchTechnologies(query);
            setData(result);
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, query, setQuery };
}