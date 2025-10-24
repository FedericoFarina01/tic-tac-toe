import { useState } from "react";

// Definir cada cuadrado
function Square({ value, onSquareClick }) {
	return (
		<button type="button" className="square" onClick={onSquareClick}>
			{value}
		</button>
	);
}

// Componente principal del juego
export default function Game() {
	const [history, setHistory] = useState([Array(9).fill(null)]); // Inicializar el historial del juego
	const [currentMove, setCurrentMove] = useState(0); // Movimiento actual
	const xIsNext = currentMove % 2 === 0; // Determinar el jugador actual
	const currentSquares = history[currentMove]; // Estado actual del tablero

	// Manejar el juego
	function handlePlay(nextSquares) {
		const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]; // Actualizar el historial
		setHistory(nextHistory); // Actualizar el estado del historial
		setCurrentMove(nextHistory.length - 1); // Actualizar el movimiento actual
	}

	// Saltar a un movimiento específico
	function jumpTo(nextMove) {
		setCurrentMove(nextMove);
	}

	const moves = history.map((_, move) => {
		const key = `move-${move}`;
		let description;
		if (move > 0) {
			description = `Go to move #${move}`;
		} else {
			description = "Go to game start";
		}
		return (
			<li key={key}>
				<button type="button" onClick={() => jumpTo(move)}>
					{description}
				</button>
			</li>
		);
	});

	return (
		<div className="game">
			<div className="game-board">
				<Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
			</div>
			<div className="game-info">
				<ol>{moves}</ol>
			</div>
		</div>
	);
}

// Dibujar el tablero
function Board({ xIsNext, squares, onPlay }) {
	function handleClick(i) {
		if (calculateWinner(squares) || squares[i]) return;
		const nextSquares = squares.slice();
		nextSquares[i] = xIsNext ? "X" : "O";
		onPlay(nextSquares);
	}

	const winner = calculateWinner(squares);
	const status = winner
		? `Winner: ${winner}`
		: `Next player: ${xIsNext ? "X" : "O"}`;

	const size = 3; // tamaño del tablero
	const rows = Array(size).fill(null); // crea 3 filas vacías

	return (
		<>
			<div className="status">{status}</div>

			{rows.map((_, row) => {
				const ROWKEY = `row-${row}`;
				const cols = Array(size).fill(null); // 3 columnas por fila

				return (
					<div className="board-row" key={ROWKEY}>
						{cols.map((_, col) => {
							const CELLKEY = `cell-${row}-${col}`;
							const index = row * size + col; // número de celda

							return (
								<Square
									key={CELLKEY}
									value={squares[index]}
									onSquareClick={() => handleClick(index)}
								/>
							);
						})}
					</div>
				);
			})}
		</>
	);
}

// Función para calcular el ganador
function calculateWinner(squares) {
	const lines = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];
	for (let i = 0; i < lines.length; i++) {
		const [a, b, c] = lines[i];
		if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
			return squares[a];
		}
	}
	return null;
}
