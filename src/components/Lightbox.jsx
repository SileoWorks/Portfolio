import { useEffect, useRef } from 'react';

const Icon = ({ d }) => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
    </svg>
);

export default function Lightbox({ items, index, onClose, onNavigate }) {
    const closeRef = useRef(null);
    const touchStartX = useRef(null);
    const count = items.length;
    const item = items[index];

    const prev = () => onNavigate((index - 1 + count) % count);
    const next = () => onNavigate((index + 1) % count);

    // Keyboard: Escape closes, arrows navigate. Re-bound each render so it sees the current index.
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
            else if (e.key === 'ArrowLeft') onNavigate((index - 1 + count) % count);
            else if (e.key === 'ArrowRight') onNavigate((index + 1) % count);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [index, count, onClose, onNavigate]);

    // Lock page scroll while open and give focus back to the opening element on close.
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        return () => {
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus?.();
        };
    }, []);

    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
    };

    return (
        <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Visionneuse de photos"
            onClick={onClose}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
        >
            <button ref={closeRef} className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Fermer">
                <Icon d="M6 6l12 12M18 6L6 18" />
            </button>

            {count > 1 && (
                <button
                    className="lightbox__btn lightbox__nav lightbox__nav--prev"
                    onClick={(e) => { e.stopPropagation(); prev(); }}
                    aria-label="Photo précédente"
                >
                    <Icon d="M15 5l-7 7 7 7" />
                </button>
            )}

            <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
                <img key={item.src} src={item.src} alt={item.alt} />
                <figcaption className="lightbox__caption">
                    <span>{item.caption ?? ''}</span>
                    <span>{index + 1} / {count}</span>
                </figcaption>
            </figure>

            {count > 1 && (
                <button
                    className="lightbox__btn lightbox__nav lightbox__nav--next"
                    onClick={(e) => { e.stopPropagation(); next(); }}
                    aria-label="Photo suivante"
                >
                    <Icon d="M9 5l7 7-7 7" />
                </button>
            )}
        </div>
    );
}
