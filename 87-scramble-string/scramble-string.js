/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var isScramble = function (s1, s2) {
  const n = s1.length;
  const memo = new Map();

  function dfs(i, j, length) {
    const key = `${i},${j},${length}`;
    if (memo.has(key)) return memo.get(key);

    // Matching substrings need no further splits.
    if (s1.slice(i, i + length) === s2.slice(j, j + length)) {
      memo.set(key, true);
      return true;
    }

    // If the character counts differ, this pair cannot be a scramble.
    const counts = Array(26).fill(0);
    for (let k = 0; k < length; k++) {
      counts[s1.charCodeAt(i + k) - 97]++;
      counts[s2.charCodeAt(j + k) - 97]--;
    }
    if (counts.some((count) => count !== 0)) {
      memo.set(key, false);
      return false;
    }

    for (let split = 1; split < length; split++) {
      // Keep the two parts in the same order.
      if (
        dfs(i, j, split) &&
        dfs(i + split, j + split, length - split)
      ) {
        memo.set(key, true);
        return true;
      }

      // Swap the two parts.
      if (
        dfs(i, j + length - split, split) &&
        dfs(i + split, j, length - split)
      ) {
        memo.set(key, true);
        return true;
      }
    }

    memo.set(key, false);
    return false;
  }

  return dfs(0, 0, n);
};