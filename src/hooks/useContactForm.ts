import { useEffect, useState, type FormEvent } from "react";
import { getDictionary } from "../../public/locales/dictionaries";
import { getApiUrl } from "@/services/api-url";

const CONTACT_FIELDS = ["fullName", "email", "phone", "subject", "message"] as const;
type ContactField = typeof CONTACT_FIELDS[number];
type ContactValues = Record<ContactField, string>;
type ContactErrors = Partial<Record<ContactField, string>>;
type SubmissionStatus = { type: "success" | "error"; message: string };
type ContactFormText = ReturnType<typeof getDictionary>["form"];

const EMPTY_VALUES: ContactValues = {
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getApiErrors(data: unknown): ContactErrors {
    if (!isRecord(data) || !isRecord(data.errors)) {
        return {};
    }

    const errors: ContactErrors = {};
    for (const field of CONTACT_FIELDS) {
        const messages = data.errors[field];
        if (Array.isArray(messages) && typeof messages[0] === "string") {
            errors[field] = messages[0];
        }
    }
    return errors;
}

function validateField(
    field: ContactField,
    value: string,
    contactText: ContactFormText
): string | undefined {
    if (!value.trim()) {
        return contactText.required;
    }
    if (field === "fullName" && !/\p{L}/u.test(value)) {
        return contactText.nameMustContainLetters;
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return contactText.invalidEmail;
    }
    return undefined;
}

function validateValues(values: ContactValues, contactText: ContactFormText): ContactErrors {
    const errors: ContactErrors = {};
    for (const field of CONTACT_FIELDS) {
        const error = validateField(field, values[field], contactText);
        if (error) {
            errors[field] = error;
        }
    }
    return errors;
}

export function useContactForm(contactText: ContactFormText) {
    const [errors, setErrors] = useState<ContactErrors>({});
    const [values, setValues] = useState<ContactValues>(EMPTY_VALUES);
    const [status, setStatus] = useState<SubmissionStatus | null>(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!status) {
            return;
        }

        const timeout = window.setTimeout(
            () => setStatus(null),
            status.type === "success" ? 5000 : 7000
        );
        return () => window.clearTimeout(timeout);
    }, [status]);

    const updateField = (field: ContactField, value: string) => {
        setValues((currentValues) => ({ ...currentValues, [field]: value }));
        setErrors((currentErrors) => {
            const nextErrors = { ...currentErrors };
            const error = validateField(field, value, contactText);
            if (error) {
                nextErrors[field] = error;
            } else {
                delete nextErrors[field];
            }
            return nextErrors;
        });
        setStatus(null);
    };

    const validateOnBlur = (field: ContactField) => {
        setErrors((currentErrors) => {
            const nextErrors = { ...currentErrors };
            const error = validateField(field, values[field], contactText);
            if (error) {
                nextErrors[field] = error;
            } else {
                delete nextErrors[field];
            }
            return nextErrors;
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus(null);
        const validationErrors = validateValues(values, contactText);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) {
            setStatus({ type: "error", message: contactText.validationSummary });
            const firstInvalidField = CONTACT_FIELDS.find((field) => validationErrors[field]);
            const invalidInput = firstInvalidField && event.currentTarget.elements.namedItem(firstInvalidField);
            if (invalidInput instanceof HTMLElement) {
                invalidInput.focus();
            }
            return;
        }

        setSubmitting(true);
        try {
            const response = await fetch(getApiUrl("/contact-us"), {
                method: "POST",
                headers: { Accept: "application/json", "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });
            const data: unknown = await response.json();

            if (response.status === 201 && isRecord(data) && data.success === "true") {
                setStatus({ type: "success", message: contactText.success });
                setValues(EMPTY_VALUES);
                setErrors({});
            } else if (response.status === 422) {
                setErrors(getApiErrors(data));
                setStatus({ type: "error", message: contactText.error422 });
            } else {
                setStatus({ type: "error", message: contactText.error422 });
            }
        } catch {
            setStatus({ type: "error", message: contactText.error500 });
        } finally {
            setSubmitting(false);
        }
    };

    return {
        errors,
        values,
        status,
        submitting,
        updateField,
        validateOnBlur,
        handleSubmit,
        dismissStatus: () => setStatus(null),
    };
}
