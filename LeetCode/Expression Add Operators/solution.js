/**
 * @param {string} num
 * @param {number} target
 * @return {string[]}
 */
var addOperators = function (num, target) {
  const result = [];

  const dfs = function (index, expression, value, prev) {
    if (index === num.length) {
      if (value === target) {
        result.push(expression);
      }

      return;
    }

    for (let i = index; i < num.length; i++) {
      if (i > index && num[index] === '0') {
        break;
      }

      const str = num.slice(index, i + 1);
      const curr = Number(str);

      if (index === 0) {
        dfs(i + 1, str, curr, curr);
      } else {
        dfs(i + 1, expression + '+' + str, value + curr, curr);

        dfs(i + 1, expression + '-' + str, value - curr, -curr);

        dfs(
          i + 1,
          expression + '*' + str,
          value - prev + prev * curr,
          prev * curr,
        );
      }
    }
  };

  dfs(0, '', 0, 0);

  return result;
};
