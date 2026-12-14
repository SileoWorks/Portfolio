import { useEffect, useState } from 'react';
import { categories } from '../data/gallery';
import Lightbox from '../components/Lightbox';

function VideoPanel({ video }) {
    return (
        <div className="video-panel">
            <div className="video-panel__player">
                <video controls playsInline preload="none" poster={video.poster} src={video.src} width="720" height="1280">
                    Votre navigateur ne permet pas de lire cette vidéo.
                </video>
            </div>
            <div className="video-panel__text">
                <p className="eyebrow">{video.meta}</p>
                <h3>{video.title}</h3>
                <p>{video.text}</p>
            </div>
        </div>
    );
}

export default function Portfolio() {
    const [activeId, setActiveId] = useState(categories[0].id);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const active = categories.find((c) => c.id === activeId);

    const selectCategory = (id) => {
        setActiveId(id);
        setLightboxIndex(null);
    };

    // Other sections open a category through showInBook() (see lib/navigation.js).
    useEffect(() => {
        const onShow = (e) => {
            if (categories.some((c) => c.id === e.detail)) {
                setActiveId(e.detail);
                setLightboxIndex(null);
            }
        };
        window.addEventListener('book:show', onShow);
        return () => window.removeEventListener('book:show', onShow);
    }, []);

    return (
        <section id="portfolio" className="section portfolio">
            <div className="container">
                <header className="section-head reveal">
                    <p className="eyebrow">Portfolio</p>
                    <h2 className="section-title">Book</h2>
                </header>

                <div className="tabs" role="tablist" aria-label="Catégories du book">
                    {categories.map((c) => (
                        <button
                            key={c.id}
                            id={`tab-${c.id}`}
                            role="tab"
                            aria-selected={c.id === activeId}
                            aria-controls="portfolio-panel"
                            className={`tabs__tab${c.id === activeId ? ' is-active' : ''}`}
                            onClick={() => selectCategory(c.id)}
                        >
                            {c.label}
                            {c.type === 'photos' && <span className="tabs__count">{c.photos.length}</span>}
                        </button>
                    ))}
                </div>

                <div
                    key={activeId}
                    id="portfolio-panel"
                    role="tabpanel"
                    aria-labelledby={`tab-${activeId}`}
                    className="panel"
                >
                    {active.type === 'video' ? (
                        <VideoPanel video={active.video} />
                    ) : (
                        <ul className={`gallery${active.layout === 'grid' ? ' gallery--grid' : ''}`}>
                            {active.photos.map((photo, i) => (
                                <li key={photo.src}>
                                    <button
                                        className="gallery__item"
                                        onClick={() => setLightboxIndex(i)}
                                        aria-label={`Agrandir : ${photo.alt}`}
                                    >
                                        <img
                                            src={photo.src}
                                            alt={photo.alt}
                                            width={photo.width}
                                            height={photo.height}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        {photo.caption && <span className="gallery__caption">{photo.caption}</span>}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            {lightboxIndex !== null && active.type === 'photos' && (
                <Lightbox
                    items={active.photos}
                    index={lightboxIndex}
                    onClose={() => setLightboxIndex(null)}
                    onNavigate={setLightboxIndex}
                />
            )}
        </section>
    );
}
