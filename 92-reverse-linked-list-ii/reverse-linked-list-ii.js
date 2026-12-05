/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *   this.val = (val === undefined ? 0 : val);
 *   this.next = (next === undefined ? null : next);
 * }
 */

/**
 * @param {ListNode} head
 * @param {number} left
 * @param {number} right
 * @return {ListNode}
 */
var reverseBetween = function (head, left, right) {
  const dummy = new ListNode(0, head);
  let before = dummy;

  // Move to the node immediately before the section to reverse.
  for (let i = 1; i < left; i++) {
    before = before.next;
  }

  // Repeatedly move the next node to the front of the reversed section.
  let current = before.next;
  for (let i = 0; i < right - left; i++) {
    const node = current.next;
    current.next = node.next;
    node.next = before.next;
    before.next = node;
  }

  return dummy.next;
};