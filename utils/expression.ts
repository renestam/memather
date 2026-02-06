// OBS: Regex has been generated with an LLM

export function evaluateNumberExpression(expression: string): number | null {
    try {
        // Only allow numbers, operators, parentheses, periods, commas, and whitespace
        // Allow caret (^) for power, will map to JS exponentiation before eval
        const sanitized = expression.replace(/[^0-9+\-*/\^()., \t]/g, '').replace(/,/g, '.');
        // Prevent dangerous patterns (e.g., consecutive operators, empty parentheses)
        if (/[\d)]\s*[\+\-\*\/\^]\s*[\+\-\*\/\^]/.test(sanitized) || /\(\s*\)/.test(sanitized)) {
            return null;
        }
        // Map caret to JS exponentiation operator and evaluate safely
        const evalExpr = sanitized.replace(/\^/g, '**');
        const result = Function(`"use strict"; return (${evalExpr})`)();
        return typeof result === 'number' && isFinite(result) ? result : null;
    } catch {
        return null;
    }
};

export function isValidNumberExpression(expression: string): boolean {
    // Only allow numbers, operators, parentheses, periods, commas, and whitespace
    // Allow caret (^) for power; will be mapped to `**` for evaluation
    const sanitized = expression.replace(/[^0-9+\-*/\^()., \t]/g, '').replace(/,/g, '.');
    // Prevent dangerous patterns (e.g., consecutive operators, empty parentheses)
    if (/[\d)]\s*[\+\-\*\/\^]\s*[\+\-\*\/\^]/.test(sanitized) || /\(\s*\)/.test(sanitized)) {
        return false;
    }
    try {
        const evalExpr = sanitized.replace(/\^/g, '**');
        const result = Function(`"use strict"; return (${evalExpr})`)();
        return typeof result === 'number' && isFinite(result);
    } catch {
        return false;
    }
}

export function sanitizeExpression(expression: string): string {
    if (typeof expression !== 'string' || expression.length === 0) return expression;

    const SUP_MAP: Record<string, string> = {
        '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
        '⁻': '-', '⁺': '+', '⁽': '(', '⁾': ')'
    };

    // Replace sequences like "2²" or ")⁴" with "2^2" or ")^4"
    const withCaret = expression.replace(/([0-9\)])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g, (match, base, sup) => {
        const mapped = sup.split('').map((ch: string | number) => SUP_MAP[ch] ?? ch).join('');
        return base + '^' + mapped;
    });

    // Replace any remaining standalone superscript characters with their mapped equivalents
    const final = withCaret.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺⁽⁾]/g, ch => SUP_MAP[ch] ?? ch);
    return final;
}
