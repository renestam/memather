// OBS: Regex has been generated with an LLM

export function evaluateExpression(expression: string): number | null {
    try {
        const cleaned = sanitizeExpression(expression);

        // Allow only safe math characters
        const sanitized = cleaned.replace(/[^0-9+\-*/^().]/g, '');

        // Reject if anything was removed (means invalid characters were present)
        if (sanitized !== cleaned) return null;

        // Prevent dangerous patterns
        if (
            /[\d)]([+\-*/^]{2,})/.test(sanitized) || // consecutive operators
            /\(\)/.test(sanitized)                   // empty parentheses
        ) {
            return null;
        }

        // Convert ^ to JS exponentiation
        const evalExpr = sanitized.replace(/\^/g, '**');

        const result = Function(`"use strict"; return (${evalExpr})`)();

        return typeof result === 'number' && isFinite(result)
            ? result
            : null;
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

    // Normalize common math symbols
    let normalized = expression
        .replace(/÷/g, '/')
        .replace(/[–−]/g, '-')   // en dash + unicode minus
        .replace(/×/g, '*')
        .replace(/,/g, '.');     // decimal comma

    const SUP_MAP: Record<string, string> = {
        '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
        '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
        '⁻': '-', '⁺': '+', '⁽': '(', '⁾': ')'
    };

    const withCaret = normalized.replace(
        /([0-9\)])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g,
        (match, base, sup) => {
            const mapped = sup.split('').map((ch: string | number) => SUP_MAP[ch] ?? ch).join('');
            return base + '^' + mapped;
        }
    );

    const final = withCaret.replace(
        /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺⁽⁾]/g,
        ch => SUP_MAP[ch] ?? ch
    );

    return final;
}
