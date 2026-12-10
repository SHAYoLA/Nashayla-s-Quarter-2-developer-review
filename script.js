
const currentxPlayer = 'X';
const currentoPlayer = 'O';
let currentPlayer = currentxPlayer;
let cells = [];

function handleCellClick(event) {
    const cell = event.target.closest('.cell');

    if (!cell || cell.textContent) {
        return;
    }

    cell.textContent = currentPlayer;

    const grid = cell.closest('.smallgrid');
    const gridCells = Array.from(grid.querySelectorAll('.cell'));

    if (checkWin(gridCells, currentPlayer)) {
        alert(`${currentPlayer} wins!`);
        reset();
    } else if (checkDraw(gridCells)) {
        alert("It's a draw!");
        reset();
    } else {
        currentPlayer = currentPlayer === currentxPlayer
            ? currentoPlayer
            : currentxPlayer;
    }
}

function checkWin(gridCells, player) {
    const winningCombos = [
        [1, 2, 3], [4, 5, 6], [7, 8, 9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
    ];

    return winningCombos.some(combo =>
        combo.every(position => gridCells[position - 1].textContent === player)
    );
}

function checkDraw(gridCells) {
    return gridCells.every(cell => cell.textContent);
}

function reset() {
    cells.forEach(cell => {
        cell.textContent = '';
    });
    currentPlayer = currentxPlayer;
}

document.addEventListener('DOMContentLoaded', () => {
    const bigBoard = document.querySelector('.bigboard');

    if (!bigBoard) {
        throw new Error('Big board element was not found.');
    }

    const bigCells = bigBoard.querySelectorAll('.bigcell');
    const smallGridSize = 3;

    document.querySelector('.smallgrid')?.remove();
    bigBoard.addEventListener('click', handleCellClick);

    bigCells.forEach((bigCell, bigIndex) => {
        const smallGrid = document.createElement('div');
        smallGrid.className = 'smallgrid';

        bigCell.replaceChildren(smallGrid);

        for (let smallIndex = 0; smallIndex < smallGridSize * smallGridSize; smallIndex++) {
            const smallCell = document.createElement('div');
            smallCell.className = 'cell';
            smallCell.dataset.position = `${bigIndex + 1}-${smallIndex + 1}`;

            smallGrid.append(smallCell);
        }
    });

    cells = Array.from(bigBoard.querySelectorAll('.cell'));
});