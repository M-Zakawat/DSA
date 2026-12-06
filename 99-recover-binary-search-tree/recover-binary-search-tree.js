/**
 * LeetCode provides the TreeNode definition.
 *
 * @param {TreeNode} root
 * @return {void} Do not return anything; modify root in-place.
 */
var recoverTree = function (root) {
  let first = null;
  let second = null;
  let previous = null;

  function inorder(node) {
    if (node === null) return;

    inorder(node.left);

    // In a valid BST, inorder values are increasing.
    if (previous !== null && previous.val > node.val) {
      if (first === null) first = previous;
      second = node;
    }

    previous = node;
    inorder(node.right);
  }

  inorder(root);

  // Swap the two misplaced values.
  [first.val, second.val] = [second.val, first.val];
};
