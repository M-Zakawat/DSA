var largestRectangleArea = function(heights) {
  const stack = []; // Stores indices of bars in increasing height order
  let maxArea = 0;

  // The extra zero-height bar flushes all remaining bars from the stack.
  for (let i = 0; i <= heights.length; i++) {
    const currentHeight = i === heights.length ? 0 : heights[i];

    while (
      stack.length > 0 &&
      heights[stack[stack.length - 1]] > currentHeight
    ) {
      const height = heights[stack.pop()];
      const leftBoundary = stack.length > 0 ? stack[stack.length - 1] : -1;
      const width = i - leftBoundary - 1;

      maxArea = Math.max(maxArea, height * width);
    }

    stack.push(i);
  }

  return maxArea;
};