import { useEffect, useState } from "react";

export const useFetch = (url) => {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        setError(null);
        fetch(url)
        .then((response) => {
            if(!response.ok) {
                throw new Error("Couldn't retrieve data")
            }
            return response.json();
        })
        .then((val) => {
            setData(val);
        })
        .catch((ex) => setError(ex.message));
    },[url]);

    return [data, error];
};