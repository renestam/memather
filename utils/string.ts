export function capitalize(s: string | null | undefined): string {
    if (!s || s.length == 0) return '';
    if (s.length == 1) return s.toUpperCase();
    return s.at(0)?.toUpperCase() + s.slice(1);
};
