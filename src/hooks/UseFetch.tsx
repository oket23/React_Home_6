import { useState, useCallback } from "react";

type FetchMethod = "GET" | "POST" | "PUT" | "DELETE";

export default function useFetch<T = unknown>() {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const request = useCallback(
        async (url: string, method: FetchMethod = "GET", body?: unknown) => {
            setIsLoading(true);
            setError(null);

            try {
                const res = await fetch(url, {
                    method,
                    headers: { "Content-Type": "application/json" },
                    body: body ? JSON.stringify(body) : undefined,
                });

                if (!res.ok) {
                    throw new Error(`${res.status} ${res.statusText}`);
                }

                const json = (await res.json()) as T;
                setData(json);
                return json;
            } catch (e) {
                setError(e as Error);
                throw e;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    return { data, isLoading, error, request };
}