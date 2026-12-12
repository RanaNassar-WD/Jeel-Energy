"use client";

import { useEffect, useState } from "react";

export type ApiResource<T> =
    | { status: "loading" }
    | { status: "ready"; data: T }
    | { status: "error"; error: unknown };

type Loader<T> = (signal: AbortSignal) => Promise<T>;

export function useApiResource<T>(
    load: Loader<T> | null,
    errorMessage: string,
): ApiResource<T> {
    const [storedResource, setStoredResource] = useState<{
        load: Loader<T> | null;
        resource: ApiResource<T>;
    }>({
        load: null,
        resource: { status: "loading" },
    });

    useEffect(() => {
        if (!load) {
            return;
        }

        const controller = new AbortController();

        load(controller.signal).then((data) => {
            if (!controller.signal.aborted) {
                setStoredResource({
                    load,
                    resource: { status: "ready", data },
                });
            }
        }).catch((error: unknown) => {
            if (controller.signal.aborted) {
                return;
            }
            console.error(errorMessage, error);
            setStoredResource({
                load,
                resource: { status: "error", error },
            });
        });

        return () => controller.abort();
    }, [errorMessage, load]);

    return load && storedResource.load === load
        ? storedResource.resource
        : { status: "loading" };
}
