import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { featured } from '../data/gallery';
import { contact, profile, profileRows } from '../data/profile';

// Printable comp card: an A4 landscape sheet with the front (left) and the back (right),
// as a printed card would be. "Enregistrer en PDF" opens the browser's print dialog.
export default function CompCard({ onClose }) {
    const closeRef = useRef(null);
    const rows = profileRows('both');

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement;
        document.addEventListener('keydown', onKey);
        document.body.classList.add('compcard-open');
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.classList.remove('compcard-open');
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus?.();
        };
    }, [onClose]);

    return createPortal(
        <div className="compcard-overlay" role="dialog" aria-modal="true" aria-labelledby="compcard-title">
            <div className="compcard-overlay__bar">
                <div>
                    <p className="eyebrow">Pour les agences</p>
                    <h2 id="compcard-title">Carte composite</h2>
                </div>
                <div className="compcard-overlay__actions">
                    <button className="btn btn--primary" onClick={() => window.print()}>
                        Enregistrer en PDF
                    </button>
                    <button ref={closeRef} className="btn btn--ghost" onClick={onClose}>
                        Fermer
                    </button>
                </div>
            </div>
            <p className="compcard-overlay__hint">
                Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».
            </p>

            <article className="compcard">
                <div className="compcard__front">
                    <img src={featured.compFront} alt={`${profile.name}, photo principale`} />
                    <p className="compcard__name">{profile.name}</p>
                    <p className="compcard__tagline">Mannequin · {profile.city}</p>
                </div>

                <div className="compcard__back">
                    <div className="compcard__grid">
                        {featured.compBack.map((photo) => (
                            <img key={photo.src} src={photo.src} alt={photo.alt} />
                        ))}
                    </div>
                    <dl className="compcard__stats">
                        {rows.map(({ label, value }) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="compcard__footer">
                        <span>{contact.email}</span>
                        <span>@{contact.instagram}</span>
                        <span>{contact.website}</span>
                    </div>
                </div>
            </article>
        </div>,
        document.body
    );
}
