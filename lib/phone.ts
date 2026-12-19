/** Normalize a US phone input to the canonical +1 format used by the store. */
export function formatUsPhoneNumber(input: string): string {
    let digits = input.replace(/\D/g, '');

    // Accept pasting a full +1 number even though the UI keeps +1 fixed.
    if (digits.length === 11 && digits.startsWith('1')) {
        digits = digits.slice(1);
    }

    digits = digits.slice(0, 10);

    const formatted = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 10)]
        .filter(Boolean)
        .join(' ');

    return formatted ? `+1 ${formatted}` : '';
}

export function getUsPhoneNationalNumber(value: string): string {
    return value.replace(/^\+1\s*/, '');
}
