var minWindow = function(s, t) {
    if (t.length > s.length) return "";

    // Frequency of characters required from t
    const need = new Map();

    for (const char of t) {
        need.set(char, (need.get(char) || 0) + 1);
    }

    let left = 0;
    let right = 0;

    // Number of characters from t that are currently matched
    let have = 0;

    // Total number of characters we need to match
    const required = t.length;

    let minLength = Infinity;
    let minStart = 0;

    const window = new Map();

    while (right < s.length) {
        const char = s[right];

        // Add current character to window
        window.set(char, (window.get(char) || 0) + 1);

        // If this character is needed and we haven't exceeded
        // the required frequency, it contributes to our match
        if (need.has(char) && window.get(char) <= need.get(char)) {
            have++;
        }

        // Window contains all characters of t
        while (have === required) {
            // Update minimum window
            if (right - left + 1 < minLength) {
                minLength = right - left + 1;
                minStart = left;
            }

            // Remove left character
            const leftChar = s[left];

            window.set(leftChar, window.get(leftChar) - 1);

            // If removing this character makes the window invalid
            if (
                need.has(leftChar) &&
                window.get(leftChar) < need.get(leftChar)
            ) {
                have--;
            }

            left++;
        }

        right++;
    }

    return minLength === Infinity
        ? ""
        : s.substring(minStart, minStart + minLength);
};