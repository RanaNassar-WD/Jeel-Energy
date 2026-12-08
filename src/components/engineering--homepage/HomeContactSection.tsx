"use client"
import Image from 'next/image'
import { useLocale } from '@/contexts/LocaleContext'
import { getDictionary } from "../../../public/locales/dictionaries";
import { useContactForm } from "@/hooks/useContactForm";

const HomeContactSection = () => {
    const { locale } = useLocale();
    const contactText = getDictionary(locale).form;
    const {
        errors,
        values,
        status,
        submitting,
        updateField,
        validateOnBlur,
        handleSubmit,
        dismissStatus,
    } = useContactForm(contactText);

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
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="row g-4">
                                        <div className="col-md-12">
                                            <div className="form-inner">
                                                <label htmlFor="contact-fullName">{contactText.name}</label>
                                                <input
                                                    id="contact-fullName"
                                                    type="text"
                                                    name="fullName"
                                                    autoComplete="name"
                                                    value={values.fullName}
                                                    onChange={(event) => updateField("fullName", event.target.value)}
                                                    onBlur={() => validateOnBlur("fullName")}
                                                    required
                                                    aria-invalid={Boolean(errors.fullName)}
                                                    aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
                                                />
                                                {errors.fullName && <small id="contact-fullName-error" className="text-danger">{errors.fullName}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-inner">
                                                <label htmlFor="contact-email">{contactText.email}</label>
                                                <input
                                                    id="contact-email"
                                                    type="email"
                                                    name="email"
                                                    autoComplete="email"
                                                    value={values.email}
                                                    onChange={(event) => updateField("email", event.target.value)}
                                                    onBlur={() => validateOnBlur("email")}
                                                    required
                                                    aria-invalid={Boolean(errors.email)}
                                                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                                                />
                                                {errors.email && <small id="contact-email-error" className="text-danger">{errors.email}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-inner">
                                                <label htmlFor="contact-phone">{contactText.phone}</label>
                                                <input
                                                    id="contact-phone"
                                                    type="text"
                                                    name="phone"
                                                    autoComplete="tel"
                                                    value={values.phone}
                                                    onChange={(event) => updateField("phone", event.target.value)}
                                                    onBlur={() => validateOnBlur("phone")}
                                                    required
                                                    aria-invalid={Boolean(errors.phone)}
                                                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                                                />
                                                {errors.phone && <small id="contact-phone-error" className="text-danger">{errors.phone}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-inner">
                                                <label htmlFor="contact-subject">{contactText.subject}</label>
                                                <input
                                                    id="contact-subject"
                                                    type="text"
                                                    name="subject"
                                                    value={values.subject}
                                                    onChange={(event) => updateField("subject", event.target.value)}
                                                    onBlur={() => validateOnBlur("subject")}
                                                    required
                                                    aria-invalid={Boolean(errors.subject)}
                                                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                                                />
                                                {errors.subject && <small id="contact-subject-error" className="text-danger">{errors.subject}</small>}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-inner">
                                                <label htmlFor="contact-message">{contactText.message}</label>
                                                <textarea
                                                    id="contact-message"
                                                    name="message"
                                                    value={values.message}
                                                    onChange={(event) => updateField("message", event.target.value)}
                                                    onBlur={() => validateOnBlur("message")}
                                                    required
                                                    aria-invalid={Boolean(errors.message)}
                                                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                                                />
                                                {errors.message && <small id="contact-message-error" className="text-danger">{errors.message}</small>}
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
                    {status && (
                        <div
                            className={`contact-toast contact-toast--${status.type}`}
                            role={status.type === "error" ? "alert" : "status"}
                            aria-live={status.type === "error" ? "assertive" : "polite"}
                            aria-atomic="true"
                        >
                            <span className="contact-toast__icon" aria-hidden="true">
                                {status.type === "success" ? (
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path d="m6 12.5 4 4L18.5 8" />
                                    </svg>
                                ) : (
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path d="M12 7v6m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z" />
                                    </svg>
                                )}
                            </span>
                            <p className="contact-toast__message">{status.message}</p>
                            <button
                                type="button"
                                className="contact-toast__close"
                                onClick={dismissStatus}
                                aria-label={contactText.dismiss}
                            >
                                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                    <path d="m5 5 10 10M15 5 5 15" />
                                </svg>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>

    )
}

export default HomeContactSection
