import costume_chapka_1 from '../assets/costume_chapka_1.webp';
import costume_chapka_2 from '../assets/costume_chapka_2.webp';
import costume_chapka_3 from '../assets/costume_chapka_3.webp';
import teyssah_face from '../assets/teyssah_face.webp';
import teyssah_2 from '../assets/teyssah_2.webp';
import teyssah_3 from '../assets/teyssah_3.webp';
import teyssah_4 from '../assets/teyssah_4.webp';
import entreprise_1 from '../assets/entreprise_1.webp';
import entreprise_2 from '../assets/entreprise_2.webp';
import purple_1 from '../assets/purple_1.webp';
import purple_2 from '../assets/purple_2.webp';
import cdg_1 from '../assets/cdg_1.webp';
import cdg_2 from '../assets/cdg_2.webp';
import cdg_3 from '../assets/cdg_3.webp';
import cdg_4 from '../assets/cdg_4.webp';
import full_black_1 from '../assets/full_black_1.webp';
import full_black_2 from '../assets/full_black_2.webp';
import orange_1 from '../assets/orange_1.webp';
import orange_2 from '../assets/orange_2.webp';
import orange_3 from '../assets/orange_3.webp';
import ami_black_1 from '../assets/ami_black_1.webp';
import ami_black_2 from '../assets/ami_black_2.webp';
import ami_black_3 from '../assets/ami_black_3.webp';
import polas_face from '../assets/polas_face.webp';
import polas_profil_droit from '../assets/polas_profil_droit.webp';
import polas_profil_gauche from '../assets/polas_profil_gauche.webp';
import polas_3_4 from '../assets/polas_3_4.webp';
import polas_plein_pied from '../assets/polas_plein_pied.webp';
import videoPoster from '../assets/cover.webp';

// Each entry: [image, width, height, caption?]. Width and height are the file's real
// pixel size: they let the browser reserve the space before the photo loads.
// To add a photo: import it above, then add a line in the right category.
const series = (label, entries) =>
    entries.map(([src, width, height, caption], i) => ({
        src,
        width,
        height,
        caption,
        alt: `Léon, ${label.toLowerCase()} : ${caption ? caption.toLowerCase() : `photo ${i + 1}`}`,
    }));

export const categories = [
    {
        id: 'polaroids',
        label: 'Polaroids',
        type: 'photos',
        layout: 'grid', // same format for every photo: shown in order, on one row on a computer
        photos: series('Polaroids', [
            [polas_face, 1200, 1600, 'Face'],
            [polas_3_4, 1200, 1600, 'Trois-quarts'],
            [polas_profil_droit, 1200, 1600, 'Profil droit'],
            [polas_profil_gauche, 1200, 1600, 'Profil gauche'],
            [polas_plein_pied, 1200, 1600, 'Plein pied'],
        ]),
    },
    {
        id: 'editorial',
        label: 'Éditorial',
        type: 'photos',
        photos: series('Éditorial', [
            [teyssah_face, 1202, 1600],
            [costume_chapka_3, 1179, 1768],
            [entreprise_2, 1600, 1066],
            [teyssah_3, 1202, 1600],
            [costume_chapka_2, 1179, 1768],
            [purple_2, 1600, 1200],
            [teyssah_4, 1202, 1600],
            [costume_chapka_1, 1179, 1768],
            [entreprise_1, 1600, 1066],
            [teyssah_2, 1202, 1600],
            [purple_1, 1560, 1040],
        ]),
    },
    {
        id: 'contemporain',
        label: 'Mode contemporaine',
        type: 'photos',
        photos: series('Mode contemporaine', [
            [full_black_2, 1066, 1600],
            [cdg_1, 1200, 1600],
            [orange_3, 1200, 1600],
            [ami_black_1, 1600, 1066],
            [cdg_3, 1200, 1600],
            [full_black_1, 1066, 1600],
            [orange_1, 1200, 1600],
            [ami_black_3, 1600, 1066],
            [cdg_2, 1200, 1600],
            [orange_2, 1200, 1600],
            [cdg_4, 1200, 1600],
            [ami_black_2, 1600, 1066],
        ]),
    },
    {
        id: 'video',
        label: 'Vidéo',
        type: 'video',
        video: {
            src: `${import.meta.env.BASE_URL}interview_teyssah.mp4?v=2`,
            poster: videoPoster,
            title: 'Interview pour Teyssah Paris',
            meta: 'Diffusée par le média AZALES',
            text: "Cette interview a été réalisée à l'occasion du concours de la marque Teyssah Paris. Elle présente l'univers de la marque et le blazer gagné.",
        },
    },
];

// Photos used outside the book (hero, comp card).
export const featured = {
    hero: teyssah_face,
    portrait: polas_face,
    compFront: teyssah_face,
    compBack: [
        { src: polas_face, alt: 'Polaroid de face' },
        { src: polas_plein_pied, alt: 'Polaroid plein pied' },
        { src: costume_chapka_2, alt: 'Éditorial costume' },
        { src: cdg_1, alt: 'Mode contemporaine' },
    ],
};
