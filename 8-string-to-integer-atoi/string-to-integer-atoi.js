var myAtoi = function(s) {
  let i = 0;
  const n = s.length;

  // Skip leading spaces
  while (i < n && s[i] === ' ') i++;

  // Read optional sign
  let sign = 1;
  if (i < n && (s[i] === '+' || s[i] === '-')) {
    if (s[i] === '-') sign = -1;
    i++;
  }

  let result = 0;
  const limit = sign === 1 ? 2147483647 : 2147483648;

  // Read digits and clamp if the value exceeds the 32-bit signed range
  while (i < n && s[i] >= '0' && s[i] <= '9') {
    const digit = s.charCodeAt(i) - 48;

    if (result > Math.floor((limit - digit) / 10)) {
      return sign === 1 ? 2147483647 : -2147483648;
    }

    result = result * 10 + digit;
    i++;
  }

  return sign * result;
};