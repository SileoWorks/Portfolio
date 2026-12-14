// Model details, shown in the hero, in "À propos" and on the comp card.
// Fill in the missing values: agencies look at them first.
// A value left at null is simply not shown on the site.
export const profile = {
    name: 'Léon',
    city: 'Paris',
    age: 25,
    agency: null, // agency name once signed; null shows "Sans agence"

    // Lengths in centimetres: the site also shows them in inches.
    measurements: [
        { label: 'Taille', cm: 171 },
        { label: 'Poitrine', cm: null }, // e.g. 92
        { label: 'Tour de taille', cm: null }, // e.g. 76
        { label: 'Entrejambe', cm: null }, // e.g. 80
    ],

    // Sizes as they are written, no conversion.
    sizes: [
        { label: 'Pointure', value: null }, // e.g. '42 EU'
        { label: 'Costume', value: null }, // e.g. '46 EU'
    ],

    features: [
        { label: 'Cheveux', value: 'Noirs' },
        { label: 'Yeux', value: 'Noirs' },
    ],
};

export const contact = {
    email: 'contact.tsielo@gmail.com',
    instagram: 'leoncpr_',
    website: 'book-model-leon.com',
};

// Opens the visitor's mail app with the subject already filled in.
export const mailto = (subject) =>
    `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

// 171 → "5'7½"": inches rounded to the nearest half.
export function toInches(cm, { feet = false } = {}) {
    const halves = Math.round((cm / 2.54) * 2);
    const whole = Math.floor(halves / 2);
    const half = halves % 2 ? '½' : '';
    if (!feet) return `${whole}${half}"`;
    return `${Math.floor(whole / 12)}'${whole % 12}${half}"`;
}

// unit: 'cm', 'in', or 'both' (comp card, read by French and foreign agencies).
export const formatLength = (label, cm, unit) => {
    const inches = toInches(cm, { feet: label === 'Taille' });
    const metric = label === 'Taille' ? `${(cm / 100).toFixed(2).replace('.', ',')} m` : `${cm} cm`;
    if (unit === 'in') return inches;
    if (unit === 'both') return `${metric} · ${inches}`;
    return metric;
};

export const heightCm = profile.measurements.find((m) => m.label === 'Taille')?.cm;

// Every filled-in detail, in display order, for a given unit.
export function profileRows(unit = 'cm') {
    return [
        ...profile.measurements
            .filter((m) => m.cm)
            .map((m) => ({ label: m.label, value: formatLength(m.label, m.cm, unit) })),
        ...profile.sizes.filter((s) => s.value),
        ...profile.features.filter((f) => f.value),
    ];
}
