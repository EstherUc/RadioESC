import { useState, useEffect } from "react";


export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValue] = useState(() => {
        const result = localStorage.getItem(key);
        if (result) {
            return JSON.parse(result);
        } else {
            return initialValue;
        }
    })

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value])

    return useState<T>(initialValue);
}

export default useLocalStorage;