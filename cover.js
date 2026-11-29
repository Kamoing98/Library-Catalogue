// Generates a stable placeholder cover colour from a book's title,
// so books without cover images still look distinct.
export function coverStyle(title = '') {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 31 + title.charCodeAt(i)) % 360;
  }
  return {
    background: `linear-gradient(160deg, hsl(${hash} 38% 32%), hsl(${(hash + 30) % 360} 40% 22%))`,
  };
}

export function genreName(book) {
  const g = book?.genre;
  return typeof g === 'string' ? g : g?.name ?? '';
}
