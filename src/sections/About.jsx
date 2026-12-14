import { useState } from 'react';
import { featured } from '../data/gallery';
import { profile, profileRows } from '../data/profile';
import { showInBook } from '../lib/navigation';

const UNITS = [
    { id: 'cm', label: 'cm' },
    { id: 'in', label: 'inches' },
];

export default function About() {
    const [unit, setUnit] = useState('cm');
    const rows = [
        ...profileRows(unit),
        { label: 'Âge', value: `${profile.age} ans` },
        { label: 'Ville', value: profile.city },
        { label: 'Agence', value: profile.agency ?? 'Sans agence' },
    ];

    return (
        <section id="about" className="section about">
            <div className="container about__grid">
                <div className="about__media reveal">
                    <img
                        src={featured.portrait}
                        alt={`Polaroid de ${profile.name} de face`}
                        width="1200"
                        height="1600"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                <div className="about__content reveal">
                    <p className="eyebrow">À propos</p>
                    <h2 className="section-title">Passionné par l’image</h2>
                    <p>
                        Basé à Paris, je suis un modèle de 25 ans passionné par l’image, la photographie et la mise en scène.
                    </p>
                    <p>
                        Ouvert à tous types de projets (éditoriaux, commerciaux, haute couture…), je m’investis avec sérieux et authenticité dans chaque collaboration.
                    </p>

                    <div className="measure">
                        <div className="measure__head">
                            <h3 className="measure__title">Profil</h3>
                            <div className="unit-toggle" role="group" aria-label="Unité des mesures">
                                {UNITS.map((u) => (
                                    <button
                                        key={u.id}
                                        aria-pressed={unit === u.id}
                                        onClick={() => setUnit(u.id)}
                                    >
                                        {u.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <dl className="stats">
                            {rows.map(({ label, value }) => (
                                <div key={label}>
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="highlight">
                        <div>
                            <p className="eyebrow">Fait marquant</p>
                            <p className="highlight__title">Concours Teyssah Paris</p>
                            <p className="highlight__text">Blazer remporté · interview diffusée par le média AZALES</p>
                        </div>
                        <button className="link-arrow" onClick={() => showInBook('video')}>
                            Voir la vidéo <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
