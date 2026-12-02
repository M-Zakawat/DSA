/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function (matrix) {
  if (!matrix.length || !matrix[0].length) return 0;

  const cols = matrix[0].length;
  const heights = Array(cols).fill(0);
  let maxArea = 0;

  for (const row of matrix) {
    // Treat each row as the base of a histogram.
    for (let col = 0; col < cols; col++) {
      heights[col] = row[col] === "1" ? heights[col] + 1 : 0;
    }

    // Find the largest rectangle in this histogram using a monotonic stack.
    const stack = [];
    for (let col = 0; col <= cols; col++) {
      const currentHeight = col === cols ? 0 : heights[col];

      while (
        stack.length > 0 &&
        heights[stack[stack.length - 1]] > currentHeight
      ) {
        const height = heights[stack.pop()];
        const width =
          stack.length === 0
            ? col
            : col - stack[stack.length - 1] - 1;

        maxArea = Math.max(maxArea, height * width);
      }

      stack.push(col);
    }
  }

  return maxArea;
};