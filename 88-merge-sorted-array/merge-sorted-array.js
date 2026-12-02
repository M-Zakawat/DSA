/**
 * Merges nums2 into nums1 in-place.
 *
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything; modify nums1 in-place instead.
 */
var merge = function (nums1, m, nums2, n) {
  let i = m - 1;         // Last valid element in nums1
  let j = n - 1;         // Last element in nums2
  let write = m + n - 1; // Last position in nums1

  // Fill nums1 from the end to avoid overwriting its valid elements.
  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[write] = nums1[i];
      i--;
    } else {
      nums1[write] = nums2[j];
      j--;
    }
    write--;
  }
};