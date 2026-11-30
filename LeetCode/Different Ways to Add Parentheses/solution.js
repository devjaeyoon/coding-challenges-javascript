/**
 * @param {string} expression
 * @return {number[]}
 */
var diffWaysToCompute = function (expression) {
  const memo = new Map();

  const compute = function (exp) {
    if (memo.has(exp)) {
      return memo.get(exp);
    }

    const results = [];

    for (let i = 0; i < exp.length; i++) {
      const operator = exp[i];

      if (operator === '+' || operator === '-' || operator === '*') {
        const left = compute(exp.slice(0, i));
        const right = compute(exp.slice(i + 1));

        for (const l of left) {
          for (const r of right) {
            if (operator === '+') {
              results.push(l + r);
            } else if (operator === '-') {
              results.push(l - r);
            } else {
              results.push(l * r);
            }
          }
        }
      }
    }

    if (results.length === 0) {
      results.push(Number(exp));
    }

    memo.set(exp, results);

    return results;
  };

  return compute(expression);
};
