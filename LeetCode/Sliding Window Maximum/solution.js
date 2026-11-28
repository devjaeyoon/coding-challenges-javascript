/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */

var maxSlidingWindow = function (nums, k) {
  const answer = [];
  const deque = new Array(k);

  let head = 0;
  let size = 0;

  for (let i = 0; i < nums.length; i++) {
    if (size > 0 && deque[head] <= i - k) {
      head = (head + 1) % k;
      size--;
    }

    while (size > 0) {
      const back = (head + size - 1) % k;

      if (nums[deque[back]] > nums[i]) {
        break;
      }

      size--;
    }

    const tail = (head + size) % k;
    deque[tail] = i;
    size++;

    if (i >= k - 1) {
      answer.push(nums[deque[head]]);
    }
  }

  return answer;
};
