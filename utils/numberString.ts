// OBS: Regex has been generated with an LLM

export function getNumberFromString(input: string): number | null {
    // Step 1: Replace all commas with periods
    let sanitized = input.replace(/,/g, '.');

    // Step 2: Remove all characters except digits, period, and minus
    sanitized = sanitized.replace(/[^0-9.\-]/g, '');

    // Step 3: Only allow minus at the start
    sanitized = sanitized.replace(/(?!^)-/g, '');

    // Step 4: Only allow one period
    const firstPeriodIndex = sanitized.indexOf('.');
    if (firstPeriodIndex !== -1) {
        // Remove all periods after the first
        sanitized = sanitized.substring(0, firstPeriodIndex + 1) + sanitized.substring(firstPeriodIndex + 1).replace(/\./g, '');
    }

    // Step 5: If string starts with period, prepend zero
    if (sanitized.startsWith('.')) {
        sanitized = '0' + sanitized;
    } else if (sanitized.startsWith('-.')) {
        sanitized = '-0' + sanitized.substring(1);
    }

    // Step 6: Try to cast to number, return null if not possible
    const num = Number(sanitized);
    return isNaN(num) ? null : num;
};

export function isValidNumberString(input: string): boolean {
    // Use the same logic as sanitizeNumberInput, but check if the result is a valid number
    const num = getNumberFromString(input);
    return typeof num === 'number' && !isNaN(num);
};
