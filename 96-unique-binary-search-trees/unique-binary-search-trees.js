/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function (n) {
  // dp[i] = number of unique BSTs with i nodes
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;

  for (let nodes = 1; nodes <= n; nodes++) {
    for (let leftNodes = 0; leftNodes < nodes; leftNodes++) {
      const rightNodes = nodes - 1 - leftNodes;
      dp[nodes] += dp[leftNodes] * dp[rightNodes];
    }
  }

  return dp[n];
};