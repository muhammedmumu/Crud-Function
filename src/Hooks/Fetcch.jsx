import React from 'react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

function FetchData() {
    const [loadData, setLoadData] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        const url = new URL('http://127.0.0.1:8000/api/items/');
        url.search = searchParams.toString();
        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setLoadData(data.results);
            })
            .catch((err) => {
                console.error(err);
            })
    }, [searchParams]); //  refetch when URL changes

    return { loadData, setLoadData, searchParams, setSearchParams };
}
export default FetchData;
