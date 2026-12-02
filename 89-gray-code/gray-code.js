/**
 * @param {number} n
 * @return {number[]}
 */
var grayCode = function (n) {
  const result = [];

  // Binary-reflected Gray code: each value differs from the previous
  // (and the last differs from the first) by exactly one bit.
  for (let i = 0; i < 2 ** n; i++) {
    result.push(i ^ (i >> 1));
  }

  return result;
};