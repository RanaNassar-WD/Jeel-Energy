import { getApiUrl } from "./api-url";

export interface ServiceSummary {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    description_en: string | null;
    description_ar: string | null;
    file_name: string | null;
}

export interface ServiceDetailBlock {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    description_en: string | null;
    description_ar: string | null;
    file_name: string | null;
}

export interface ServiceWithDetails extends ServiceSummary {
    serviceDetails: ServiceDetailBlock[];
}

export class ServiceApiError extends Error {
    constructor(
        public readonly status: number,
        message: string,
    ) {
        super(message);
        this.name = "ServiceApiError";
    }
}

async function requestJson(path: string, signal?: AbortSignal): Promise<unknown> {
    const response = await fetch(getApiUrl(path), {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
    });

    if (!response.ok) {
        throw new ServiceApiError(response.status, `Service API request failed with status ${response.status}.`);
    }

    const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("application/json")) {
        throw new Error("Service API returned a non-JSON response.");
    }

    const data: unknown = await response.json();
    return data;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNullableString(value: unknown): value is string | null {
    return value === null || typeof value === "string";
}

function isServiceSummary(value: unknown): value is ServiceSummary {
    return (
        isRecord(value) &&
        typeof value.id === "number" &&
        Number.isSafeInteger(value.id) &&
        isNullableString(value.title_en) &&
        isNullableString(value.title_ar) &&
        isNullableString(value.description_en) &&
        isNullableString(value.description_ar) &&
        isNullableString(value.file_name)
    );
}

function isServiceSummaryList(value: unknown): value is ServiceSummary[] {
    return Array.isArray(value) && value.every(isServiceSummary);
}

function isServiceDetailBlock(value: unknown): value is ServiceDetailBlock {
    return isServiceSummary(value);
}

function isServiceWithDetails(value: unknown): value is ServiceWithDetails {
    if (!isServiceSummary(value) || !("serviceDetails" in value)) {
        return false;
    }

    return Array.isArray(value.serviceDetails) && value.serviceDetails.every(isServiceDetailBlock);
}

export async function getAllServices(signal?: AbortSignal): Promise<ServiceSummary[]> {
    const data = await requestJson("/getAllServices", signal);
    if (!isServiceSummaryList(data)) {
        throw new Error("Service API returned an invalid services list.");
    }

    return data;
}

export async function getServiceById(id: number, signal?: AbortSignal): Promise<ServiceWithDetails> {
    if (!Number.isSafeInteger(id) || id < 1) {
        throw new RangeError("Service id must be a positive integer.");
    }

    const data = await requestJson(`/getServiceById/${id}`, signal);
    if (!isRecord(data) || !isServiceWithDetails(data.services)) {
        throw new Error("Service API returned an invalid service detail response.");
    }

    return data.services;
}
