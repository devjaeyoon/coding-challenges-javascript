/**
 * @param {string} secret
 * @param {string} guess
 * @return {string}
 */
var getHint = function (secret, guess) {
  const count = Array(10).fill(0);
  let bulls = 0;
  let cows = 0;

  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) {
      bulls++;
    } else {
      const secretDigit = Number(secret[i]);
      const guessDigit = Number(guess[i]);

      if (count[secretDigit] < 0) {
        cows++;
      }

      if (count[guessDigit] > 0) {
        cows++;
      }

      count[secretDigit]++;
      count[guessDigit]--;
    }
  }

  return `${bulls}A${cows}B`;
};
