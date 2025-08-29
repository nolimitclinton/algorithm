function orangesRotting(grid) {
    const rows = grid.length, cols = grid[0].length;
    const queue = [];
    let fresh = 0, minutes = 0;
  
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] === 2) queue.push([r, c, 0]);
        if (grid[r][c] === 1) fresh++;
      }
    }
  
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    while (queue.length) {
      const [r, c, t] = queue.shift();
      minutes = Math.max(minutes, t);
  
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (
          nr >= 0 && nr < rows &&
          nc >= 0 && nc < cols &&
          grid[nr][nc] === 1
        ) {
          grid[nr][nc] = 2;
          fresh--;
          queue.push([nr, nc, t + 1]);
        }
      }
    }
  
    return fresh === 0 ? minutes : -1;
  }
  
  console.log(orangesRotting([
    [2,1,1],
    [1,1,1],
    [0,0,1]
  ])); 