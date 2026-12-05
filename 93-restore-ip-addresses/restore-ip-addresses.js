/**
 * @param {string} s
 * @return {string[]}
 */
var restoreIpAddresses = function (s) {
  const result = [];
  const parts = [];

  function backtrack(start) {
    // Four parts must use every digit.
    if (parts.length === 4) {
      if (start === s.length) result.push(parts.join("."));
      return;
    }

    // Each part contains 1–3 digits.
    for (let length = 1; length <= 3; length++) {
      if (start + length > s.length) break;

      const part = s.slice(start, start + length);

      // Reject leading zeros and values greater than 255.
      if (part.length > 1 && part[0] === "0") break;
      if (Number(part) > 255) break;

      parts.push(part);
      backtrack(start + length);
      parts.pop();
    }
  }

  backtrack(0);
  return result;
};