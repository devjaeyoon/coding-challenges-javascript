/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function (nums) {
  let xor = 0;

  for (const num of nums) {
    xor ^= num;
  }

  const diffBit = xor & -xor;

  let num1 = 0;
  let num2 = 0;

  for (const num of nums) {
    if (num & diffBit) {
      num1 ^= num;
    } else {
      num2 ^= num;
    }
  }

  return [num1, num2];
};
