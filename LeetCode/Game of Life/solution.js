/**
 * @param {number[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var gameOfLife = function (board) {
  const m = board.length;
  const n = board[0].length;

  const directions = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let liveNeighbors = 0;

      for (const [dx, dy] of directions) {
        const x = i + dx;
        const y = j + dy;

        if (x >= 0 && x < m && y >= 0 && y < n && (board[x][y] & 1) === 1) {
          liveNeighbors++;
        }
      }

      if (board[i][j] === 1) {
        if (liveNeighbors === 2 || liveNeighbors === 3) {
          board[i][j] |= 2;
        }
      } else {
        if (liveNeighbors === 3) {
          board[i][j] |= 2;
        }
      }
    }
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      board[i][j] >>= 1;
    }
  }
};
