"use client"
import Image from 'next/image'
import React, { FormEvent, useState } from 'react'
import { useLocale } from '@/contexts/LocaleContext'
import { getDictionary } from "../../../public/locales/dictionaries";

interface ContactErrors {
    [field: string]: string[] | undefined;
}

const HomeContactSection: React.FC = () => {
    const [errors, setErrors] = useState<ContactErrors>({});
    const [status, setStatus] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const { locale } = useLocale();
    const contactText = getDictionary(locale).form;
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitting(true);
        setErrors({});
        setStatus("");

        const form = event.currentTarget;
        const formData = new FormData(form);
        const payload = {
            fullName: String(formData.get("fullName") ?? ""),
            email: String(formData.get("email") ?? ""),
            phone: String(formData.get("phone") ?? ""),
            subject: String(formData.get("subject") ?? ""),
            message: String(formData.get("message") ?? ""),
        };

        try {
            const response = await fetch("https://jeel-energy.com/api/contact-us", {
                method: "POST",
                headers: { Accept: "application/json", "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await response.json();

            if (response.status === 201 && data.success === "true") {
                setStatus(contactText.success);
                form.reset();
            } else if (response.status === 422) {
                setErrors(data.errors ?? {});
            } else {
                setStatus(contactText.error422);
            }
        } catch {
            setStatus(contactText.error500);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="home6-contact-section mb-120" id="scroll-contact-section">
            <div className="container">
                <div className="contact-wrapper">
                    <div className="row gy-5 align-items-center">
                        <div className="col-lg-6 d-md-block d-none">
                            <div className="contact-img" style={{ position: 'relative', width: '600px', height: '650px' }}>
                                <Image fill sizes='' src="/assets/img/home6/contact-us.jpg" alt="Contact Us" style={{ objectFit: 'contain' }} />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="contact-form-wrap">
                                <form onSubmit={handleSubmit}>
                                    <div className="row g-4">
                                        <div className="col-md-12">
                                            <div className="form-inner">
                                                <label>{contactText.name}</label>
                                                <input type="text" name="fullName" required />
                                                {errors.fullName?.[0] && <small className="text-danger">{errors.fullName[0]}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-inner">
                                                <label>{contactText.email}</label>
                                                <input type="email" name="email" required />
                                                {errors.email?.[0] && <small className="text-danger">{errors.email[0]}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-inner">
                                                <label>{contactText.phone}</label>
                                                <input type="text" name="phone" required />
                                                {errors.phone?.[0] && <small className="text-danger">{errors.phone[0]}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-inner">
                                                <label>{contactText.subject}</label>
                                                <input type="text" name="subject" required />
                                                {errors.subject?.[0] && <small className="text-danger">{errors.subject[0]}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-inner">
                                                <label>{contactText.message}</label>
                                                <textarea name="message" required />
                                                {errors.message?.[0] && <small className="text-danger">{errors.message[0]}</small>}
                                            </div>
                                        </div>
                                        {/* <div className="col-lg-12">
                                            <div className="form-inner2">
                                                <div className="form-check">
                                                    <input className="form-check-input" type="checkbox"  id="contactCheck" />
                                                    <label className="form-check-label" htmlFor="contactCheck">
                                                        I have read &amp; accepted Terms &amp; Conditions.
                                                    </label>
                                                </div>
                                            </div>
                                        </div> */}
                                    </div>
                                    {status && <div className="mt-3" role="status">{status}</div>}
                                    <button type="submit" className="primary-btn6" disabled={submitting}>
                                        {submitting ? contactText.sending : contactText.submit}
                                        <svg width={28} height={28} viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
                                            <g>
                                                <path d="M14.1952 0.936056L27.5226 14.2634L25.0277 16.7583L3.25495 16.7829L3.23022 11.7684L18.0098 11.8413L10.5842 4.54707L14.1952 0.936056Z" />
                                                <path d="M14.1298 27.657L22.5336 19.2532L15.4078 19.218L10.5493 24.0765L14.1298 27.657Z" />
                                            </g>
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default HomeContactSection
