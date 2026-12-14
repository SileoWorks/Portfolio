import { featured } from '../data/gallery';
import { formatLength, heightCm, profile, toInches } from '../data/profile';
import { COMPCARD_HASH } from '../lib/navigation';

export default function Hero() {
    return (
        <section id="top" className="hero">
            <div className="hero__media">
                <img
                    src={featured.hero}
                    alt={`Portrait de ${profile.name} en blazer marine`}
                    width="1202"
                    height="1600"
                    fetchPriority="high"
                />
            </div>

            <div className="hero__content">
                <p className="badge">
                    <span className="badge__dot" aria-hidden="true" />
                    {profile.agency ? `Représenté par ${profile.agency}` : 'Sans agence · Ouvert à la représentation'}
                </p>
                <h1 className="hero__title">{profile.name}</h1>
                <p className="hero__lead">
                    Mannequin homme basé à {profile.city}. Éditorial, commercial, haute couture.
                </p>

                <dl className="hero__stats">
                    {heightCm && (
                        <div>
                            <dt>Taille</dt>
                            <dd>
                                {formatLength('Taille', heightCm, 'cm')}
                                <small>{toInches(heightCm, { feet: true })}</small>
                            </dd>
                        </div>
                    )}
                    {profile.features.map(({ label, value }) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>

                <div className="hero__actions">
                    <a href="#portfolio" className="btn btn--primary">Voir le book</a>
                    <a href={COMPCARD_HASH} className="btn btn--ghost">Carte composite</a>
                </div>
            </div>
        </section>
    );
}
