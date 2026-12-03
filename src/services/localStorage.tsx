import { useState, useEffect } from "react";


function useLocalStorage<T>(key: string, initialValue: T): [T, (valor: T) => void] {
    const [valor, setValor] = useState<T>(() => {
        const result = localStorage.getItem(key);
        return result !== null ? (JSON.parse(result) as T) : initialValue;
    });
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(valor));
    }, [key, valor]);
    return [valor, setValor];
}

export default useLocalStorage;