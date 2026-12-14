import { useState } from 'react';
import { contact, mailto, profile } from '../data/profile';
import { COMPCARD_HASH } from '../lib/navigation';

const icons = {
    email: (
        <>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 6l-10 7L2 6" />
        </>
    ),
    instagram: (
        <>
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <path d="M17.5 6.5h.01" />
        </>
    ),
    card: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="1" />
            <path d="M12 3v18M6.5 8h2M6.5 11h2M15 14h3M15 17h3" />
        </>
    ),
};

const Icon = ({ name }) => (
    <svg className="contact-card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {icons[name]}
    </svg>
);

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(contact.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard unavailable (old browser, no HTTPS): the email stays visible and clickable.
        }
    };

    return (
        <section id="contact" className="section contact">
            <div className="container contact__inner reveal">
                <p className="eyebrow">Contact</p>
                <h2 className="section-title">Travaillons ensemble</h2>
                <p className="contact__text">
                    {profile.agency
                        ? 'Pour toute demande de collaboration ou de projet, n’hésitez pas à me contacter.'
                        : 'Actuellement sans agence, je suis ouvert aux propositions de représentation. Photographes, marques et créateurs : n’hésitez pas à me contacter pour toute collaboration.'}
                </p>
                {!profile.agency && (
                    <a className="btn btn--primary contact__cta" href={mailto(`Proposition de représentation · ${profile.name}`)}>
                        Proposer une représentation
                    </a>
                )}

                <div className="contact__links">
                    <div className="contact-card">
                        <Icon name="email" />
                        <a className="contact-card__label" href={mailto(`Demande de collaboration · ${profile.name}`)}>Email</a>
                        <span className="contact-card__value">{contact.email}</span>
                        <button className="contact-card__action" onClick={copyEmail} aria-live="polite">
                            {copied ? 'Adresse copiée ✓' : 'Copier l’adresse'}
                        </button>
                    </div>

                    <div className="contact-card">
                        <Icon name="instagram" />
                        <a
                            className="contact-card__label"
                            href={`https://www.instagram.com/${contact.instagram}/`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Instagram
                        </a>
                        <span className="contact-card__value">@{contact.instagram}</span>
                    </div>

                    <div className="contact-card">
                        <Icon name="card" />
                        <a className="contact-card__label" href={COMPCARD_HASH}>Carte composite</a>
                        <span className="contact-card__value">Photos et mensurations · PDF A4</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
