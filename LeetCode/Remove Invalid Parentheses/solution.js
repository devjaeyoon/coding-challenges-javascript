/**
 * @param {string} s
 * @return {string[]}
 */
var removeInvalidParentheses = function (s) {
  const isValid = function (str) {
    let count = 0;

    for (const char of str) {
      if (char === '(') {
        count++;
      } else if (char === ')') {
        count--;

        if (count < 0) {
          return false;
        }
      }
    }

    return count === 0;
  };

  const visited = new Set([s]);
  let queue = [s];

  while (queue.length > 0) {
    const result = [];

    for (const current of queue) {
      if (isValid(current)) {
        result.push(current);
      }
    }

    if (result.length > 0) {
      return result;
    }

    const nextQueue = [];

    for (const current of queue) {
      for (let i = 0; i < current.length; i++) {
        const char = current[i];

        if (char !== '(' && char !== ')') {
          continue;
        }

        const next = current.slice(0, i) + current.slice(i + 1);

        if (!visited.has(next)) {
          visited.add(next);
          nextQueue.push(next);
        }
      }
    }

    queue = nextQueue;
  }

  return [''];
};
