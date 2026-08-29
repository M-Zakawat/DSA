var exist = function(board, word) {
    const rows = board.length;
    const cols = board[0].length;

    function dfs(row, col, index) {
        // We found the entire word
        if (index === word.length) {
            return true;
        }

        // Out of bounds
        if (
            row < 0 ||
            row >= rows ||
            col < 0 ||
            col >= cols
        ) {
            return false;
        }

        // Current cell doesn't match
        if (board[row][col] !== word[index]) {
            return false;
        }

        // Mark cell as visited
        const temp = board[row][col];
        board[row][col] = "#";

        // Search in 4 directions
        const found =
            dfs(row + 1, col, index + 1) || // Down
            dfs(row - 1, col, index + 1) || // Up
            dfs(row, col + 1, index + 1) || // Right
            dfs(row, col - 1, index + 1);   // Left

        // Backtrack: restore cell
        board[row][col] = temp;

        return found;
    }

    // Try every cell as the starting point
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            if (dfs(row, col, 0)) {
                return true;
            }
        }
    }

    return false;
};