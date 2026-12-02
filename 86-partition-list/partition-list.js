/**
 * @param {ListNode} head
 * @param {number} x
 * @return {ListNode}
 */
var partition = function (head, x) {
  const lessDummy = new ListNode(0);
  const greaterDummy = new ListNode(0);

  let less = lessDummy;
  let greater = greaterDummy;

  while (head !== null) {
    if (head.val < x) {
      less.next = head;
      less = less.next;
    } else {
      greater.next = head;
      greater = greater.next;
    }
    head = head.next;
  }

  // Terminate the second list, then join the two partitions.
  greater.next = null;
  less.next = greaterDummy.next;

  return lessDummy.next;
};