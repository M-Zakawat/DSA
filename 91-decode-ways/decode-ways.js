/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
  const n = s.length;
  const dp = new Array(n + 1).fill(0);

  // There's one way to decode an empty suffix.
  dp[n] = 1;

  for (let i = n - 1; i >= 0; i--) {
    // A single digit is valid only when it's 1–9.
    if (s[i] !== "0") {
      dp[i] = dp[i + 1];

      // A pair is valid when its value is between 10 and 26.
      if (
        i + 1 < n &&
        (s[i] === "1" || (s[i] === "2" && s[i + 1] <= "6"))
      ) {
        dp[i] += dp[i + 2];
      }
    }
  }

  return dp[0];
};