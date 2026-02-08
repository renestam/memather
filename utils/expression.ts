// OBS: Regex has been generated with an LLM

export function evaluateExpression(expression: string): number | null {
    try {
        const cleaned = sanitizeExpression(expression);

        // Remove all spaces
        const noSpaces = cleaned.replace(/\s+/g, '');

        // Allow only safe characters: digits, operators, parentheses, caret
        const sanitized = noSpaces.replace(/[^0-9+\-*/^().]/g, '');

        if (sanitized !== noSpaces) return null; // invalid chars

        // Prevent consecutive operators
        if (/[\d)]([+\-*/^]{2,})/.test(sanitized) || /\(\)/.test(sanitized)) {
            return null;
        }

        // Convert ^ to JS exponentiation
        const jsExpr = sanitized.replace(/\^/g, '**');

        const result = Function(`"use strict"; return (${jsExpr})`)();

        return typeof result === 'number' && isFinite(result) ? result : null;
    } catch {
        return null;
    }
}

export function isValidExpression(expression: string): boolean {
    try {
        const cleaned = sanitizeExpression(expression);

        const sanitized = cleaned.replace(/[^0-9+\-*/^().]/g, '');

        if (sanitized !== cleaned) return false;

        if (
            /[\d)]([+\-*/^]{2,})/.test(sanitized) ||
            /\(\)/.test(sanitized)
        ) {
            return false;
        }

        const evalExpr = sanitized.replace(/\^/g, '**');

        const result = Function(`"use strict"; return (${evalExpr})`)();

        return typeof result === 'number' && isFinite(result);
    } catch {
        return false;
    }
}

export function sanitizeExpression(expression: string): string {
    if (typeof expression !== 'string' || expression.length === 0) return expression;

    // Remove spaces upfront
    let normalized = expression.replace(/\s+/g, '');

    // Normalize common math symbols
    normalized = normalized
        .replace(/÷/g, '/')
        .replace(/[–−]/g, '-')   // en dash + unicode minus
        .replace(/×/g, '*')
        .replace(/,/g, '.');     // decimal comma

    const SUP_MAP: Record<string, string> = {
        '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
        '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
        '⁻': '-', '⁺': '+', '⁽': '(', '⁾': ')'
    };

    // Replace all superscripts with ^ notation
    normalized = normalized.replace(/([0-9\)\-+])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (match, base, sup) => {
        const mapped = sup.split('').map((ch: string | number) => SUP_MAP[ch] ?? ch).join('');
        return base + '^' + mapped;
    });

    // Replace remaining superscripts (standalone)
    normalized = normalized.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, ch => SUP_MAP[ch] ?? ch);

    return normalized;
}

