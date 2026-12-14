// Opens a category of the book (e.g. 'video') from anywhere on the page.
export function showInBook(categoryId) {
    window.dispatchEvent(new CustomEvent('book:show', { detail: categoryId }));
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
}

// The comp card opens on the #compcard address, so the link can be sent as is.
export const COMPCARD_HASH = '#compcard';
