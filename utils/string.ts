export function capitalize(s: string | null | undefined): string {
    if (!s || s.length == 0) return '';
    if (s.length == 1) return s.toUpperCase();
    return s.at(0)?.toUpperCase() + s.slice(1);
};

export function plural(s: string | null | undefined, plural: boolean = true): string {
    if (!s || s.length == 0) return '';
    if (s.slice(s.length - 1) === 's') return s;
    return plural ? s + 's' : s;
};
