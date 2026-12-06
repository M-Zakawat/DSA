/**
 * LeetCode provides the TreeNode definition.
 *
 * @param {TreeNode} root
 * @return {boolean}
 */
var isValidBST = function (root) {
  function validate(node, lower, upper) {
    if (node === null) return true;

    if (node.val <= lower || node.val >= upper) return false;

    return (
      validate(node.left, lower, node.val) &&
      validate(node.right, node.val, upper)
    );
  }

  return validate(root, -Infinity, Infinity);
};
