import { Chess } from "./vendor/chess/chess.js";

const PIECES = {
  P: "\u2659", N: "\u2658", B: "\u2657", R: "\u2656", Q: "\u2655", K: "\u2654",
  p: "\u265F", n: "\u265E", b: "\u265D", r: "\u265C", q: "\u265B", k: "\u265A"
};

const SAMPLE_PGN = `[Event "Najdorf starter"]
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7`;

const PRESET_OPENINGS = [
  {
    name: "Sicilian Defense - Najdorf",
    color: "black",
    pgn: `[Event "Sicilian Defense: Najdorf"]
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7`
  },
  {
    name: "Sicilian Defense - Dragon",
    color: "black",
    pgn: `[Event "Sicilian Defense: Dragon"]
1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6`
  },
  {
    name: "London System",
    color: "white",
    pgn: `[Event "London System"]
1. d4 Nf6 2. Nf3 d5 3. Bf4 e6 4. e3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. Bg3 O-O 8. Bd3`
  },
  {
    name: "Italian Game - Giuoco Piano",
    color: "white",
    pgn: `[Event "Italian Game: Giuoco Piano"]
1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O 7. Re1 a6 8. Bb3 Ba7`
  },
  {
    name: "Italian Game - Two Knights",
    color: "white",
    pgn: `[Event "Italian Game: Two Knights"]
1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O 6. Re1 d6 7. c3 Na5 8. Bb5`
  },
  {
    name: "Queen's Gambit Declined",
    color: "white",
    pgn: `[Event "Queen's Gambit Declined"]
1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. cxd5`
  },
  {
    name: "French Defense - Advance",
    color: "white",
    pgn: `[Event "French Defense: Advance"]
1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. a3 Nh6 7. b4 cxd4 8. cxd4`
  },
  {
    name: "Caro-Kann Defense - Classical",
    color: "white",
    pgn: `[Event "Caro-Kann Defense: Classical"]
1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5`
  },
  {
    name: "King's Indian Defense",
    color: "black",
    pgn: `[Event "King's Indian Defense"]
1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7`
  },
  {
    name: "Ruy Lopez - Morphy Defense",
    color: "white",
    pgn: `[Event "Ruy Lopez: Morphy Defense"]
1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O`
  }
];

const boardEl = document.querySelector("#board");
const pgnInput = document.querySelector("#pgnInput");
const reviewPgnInput = document.querySelector("#reviewPgnInput");
const openingPresetEl = document.querySelector("#openingPreset");
const practiceColorEl = document.querySelector("#practiceColor");
const statusEl = document.querySelector("#status");
const hintEl = document.querySelector("#hint");
const moveListEl = document.querySelector("#moveList");
const lineTitleEl = document.querySelector("#lineTitle");
const evalFillEl = document.querySelector("#evalFill");
const evalTextEl = document.querySelector("#evalText");
const reviewBadgeEl = document.querySelector("#reviewBadge");
const scoreCorrectEl = document.querySelector("#scoreCorrect");
const scoreWrongEl = document.querySelector("#scoreWrong");
const statLinesEl = document.querySelector("#statLines");
const statSeenEl = document.querySelector("#statSeen");
const statAccuracyEl = document.querySelector("#statAccuracy");
const reviewBtn = document.querySelector("#reviewBtn");
const stopReviewBtn = document.querySelector("#stopReviewBtn");
const rewindReviewBtn = document.querySelector("#rewindReviewBtn");
const prevReviewBtn = document.querySelector("#prevReviewBtn");
const nextReviewBtn = document.querySelector("#nextReviewBtn");
const bestReviewBtn = document.querySelector("#bestReviewBtn");
const showReviewBtn = document.querySelector("#showReviewBtn");
const backReviewBtn = document.querySelector("#backReviewBtn");
const reviewProgressFill = document.querySelector("#reviewProgressFill");
const reviewStatusEl = document.querySelector("#reviewStatus");
const reviewListEl = document.querySelector("#reviewList");
const reviewSummaryEl = document.querySelector("#reviewSummary");
const reviewDepthEl = document.querySelector("#reviewDepth");
const reviewLimitEl = document.querySelector("#reviewLimit");
const practiceModeBtn = document.querySelector("#practiceModeBtn");
const reviewModeBtn = document.querySelector("#reviewModeBtn");
const fetchChesscomBtn = document.querySelector("#fetchChesscomBtn");
const chesscomUserEl = document.querySelector("#chesscomUser");
const chesscomGamesEl = document.querySelector("#chesscomGames");
const setupSummaryEl = document.querySelector("#setupSummary");

let game = newGame();
let repertoire = [];
let practiceColor = "white";
let ply = 0;
let selected = null;
let legalTargets = [];
let hintSquares = { from: null, to: null };
let bestSquares = { from: null, to: null };
let hintStep = 0;
let flipped = false;
let score = { correct: 0, wrong: 0 };
let history = [];
let currentLineKey = "";
let currentLineTitle = "";
let coachMode = false;
let lastCoachBest = null;
let dragState = null;
let lastAnimatedMove = null;
let audioCtx = null;
let suppressClickUntil = 0;
let stockfish = null;
let stockfishReady = false;
let stockfishQueue = Promise.resolve();
let chesscomFetchedGames = [];
let chesscomLookupUser = "";
let activeReviewGameMeta = null;
let reviewSnapshots = [];
let activeReviewIndex = -1;
let practiceGameSnapshot = cloneGame(game);
let practicePlySnapshot = 0;
let currentMode = "practice";
let reviewAbort = false;
let showingReviewLine = false;
const REVIEW_CACHE_KEY = "openingLab.reviewCache.v9";
const REVIEW_BOOK_PLIES = 12;
const KNOWN_BOOK_SEQUENCES = [
  "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6",
  "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6",
  "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5",
  "e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nf6 Nc3 d6",
  "e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7",
  "d4 Nf6 Nf3 d5 Bf4 e6 e3 c5 c3 Nc6",
  "d4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3 Nc6",
  "d4 Nf6 Bf4 d5 e3 e6 Nf3 c5 c3 Nc6",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7",
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6",
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5",
  "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7",
  "d4 d5 c4 e6 Nf3 Nf6 Nc3 Be7",
  "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5",
  "d4 Nf6 c4 e6 Nc3 Bb4",
  "e4 e6 d4 d5 e5 c5 c3 Nc6",
  "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7",
  "e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7",
  "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5",
  "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5",
  "e4 c6 d4 d5 exd5 cxd5 c4 Nf6",
  "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6",
  "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6",
  "d4 Nf6 c4 g6 Nc3 d5",
  "d4 Nf6 c4 e6 Nf3 b6",
  "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6",
  "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7",
  "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4",
  "e4 c5 Nf3 d6 Bb5+ Nd7",
  "c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5",
  "Nf3 d5 g3 Nf6 Bg2 g6 O-O Bg7",
  "e4 d6 d4 Nf6 Nc3 g6",
  "e4 d5 exd5 Qxd5 Nc3 Qa5",
  "e4 Nf6 e5 Nd5 d4 d6 Nf3",
  "d4 f5 g3 Nf6 Bg2 g6"
].map((line) => line.split(" "));

function newGame() {
  return {
    board: [
      [..."rnbqkbnr"],
      [..."pppppppp"],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [null, null, null, null, null, null, null, null],
      [..."PPPPPPPP"],
      [..."RNBQKBNR"]
    ],
    turn: "w",
    castling: { K: true, Q: true, k: true, q: true },
    ep: null,
    halfmove: 0,
    fullmove: 1
  };
}

function cloneGame(src) {
  return {
    board: src.board.map((row) => row.slice()),
    turn: src.turn,
    castling: { ...src.castling },
    ep: src.ep ? { ...src.ep } : null,
    halfmove: src.halfmove,
    fullmove: src.fullmove
  };
}

function colorOf(piece) {
  if (!piece) return null;
  return piece === piece.toUpperCase() ? "w" : "b";
}

function pieceType(piece) {
  return piece.toUpperCase();
}

function inBounds(r, c) {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function algebraic(r, c) {
  return "abcdefgh"[c] + (8 - r);
}

function fromAlgebraic(sq) {
  return { r: 8 - Number(sq[1]), c: "abcdefgh".indexOf(sq[0]) };
}

function other(color) {
  return color === "w" ? "b" : "w";
}

function renderBoard() {
  const animation = lastAnimatedMove;
  lastAnimatedMove = null;
  const fromRect = animation ? squarePieceRect(animation.from.r, animation.from.c) : null;
  boardEl.innerHTML = "";
  const rows = flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  const cols = flipped ? [...Array(8).keys()].reverse() : [...Array(8).keys()];
  for (const r of rows) {
    for (const c of cols) {
      const sq = document.createElement("button");
      sq.type = "button";
      sq.className = `square ${(r + c) % 2 ? "dark" : "light"}`;
      sq.dataset.r = r;
      sq.dataset.c = c;
      if (selected && selected.r === r && selected.c === c) sq.classList.add("selected");
      if (legalTargets.some((x) => x.r === r && x.c === c)) sq.classList.add("target");
      if (hintSquares.from && hintSquares.from.r === r && hintSquares.from.c === c) sq.classList.add("hint-from");
      if (hintSquares.to && hintSquares.to.r === r && hintSquares.to.c === c) sq.classList.add("hint-to");
      if (bestSquares.from && bestSquares.from.r === r && bestSquares.from.c === c) sq.classList.add("best-from");
      if (bestSquares.to && bestSquares.to.r === r && bestSquares.to.c === c) sq.classList.add("best-to");
      const pieceSpan = document.createElement("span");
      pieceSpan.className = "piece";
      pieceSpan.textContent = PIECES[game.board[r][c]] || "";
      if (game.board[r][c]) {
        pieceSpan.addEventListener("pointerdown", (event) => onPiecePointerDown(event, r, c));
      }
      sq.appendChild(pieceSpan);
      if ((flipped ? r === 0 : r === 7) || (flipped ? c === 7 : c === 0)) {
        const coord = document.createElement("span");
        coord.className = "coord";
        coord.textContent = algebraic(r, c);
        sq.appendChild(coord);
      }
      sq.addEventListener("click", () => onSquareClick(r, c));
      boardEl.appendChild(sq);
    }
  }
  if (animation && fromRect) animateMove(animation, fromRect);
}

function squarePieceRect(r, c) {
  const piece = boardEl.querySelector(`[data-r="${r}"][data-c="${c}"] .piece`);
  return piece ? piece.getBoundingClientRect() : null;
}

function animateMove(move, fromRect) {
  window.requestAnimationFrame(() => {
    const toPiece = boardEl.querySelector(`[data-r="${move.to.r}"][data-c="${move.to.c}"] .piece`);
    if (!toPiece) return;
    const toRect = toPiece.getBoundingClientRect();
    const dx = fromRect.left - toRect.left;
    const dy = fromRect.top - toRect.top;
    toPiece.classList.add("piece-moving");
    toPiece.style.transform = `translate(${dx}px, ${dy}px)`;
    toPiece.style.transition = "none";
    window.requestAnimationFrame(() => {
      toPiece.style.transition = "transform 170ms cubic-bezier(.2,.8,.2,1)";
      toPiece.style.transform = "translate(0, 0)";
      window.setTimeout(() => {
        toPiece.classList.remove("piece-moving");
        toPiece.style.transition = "";
        toPiece.style.transform = "";
      }, 190);
    });
  });
}

function onPiecePointerDown(event, r, c) {
  if (!repertoire.length) return;
  if (!coachMode && !sideToMoveIsTrainer()) return;
  const piece = game.board[r][c];
  if (!piece || colorOf(piece) !== game.turn) return;
  const legal = legalMoves(game).filter((m) => m.from.r === r && m.from.c === c);
  if (!legal.length) return;

  selected = { r, c };
  legalTargets = legal.map((move) => ({ r: move.to.r, c: move.to.c, move }));
  renderBoard();

  const sourcePiece = boardEl.querySelector(`[data-r="${r}"][data-c="${c}"] .piece`);
  if (!sourcePiece) return;
  const rect = sourcePiece.getBoundingClientRect();
  dragState = {
    from: { r, c },
    moves: legal,
    ghost: sourcePiece.cloneNode(true),
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    moved: false,
    startX: event.clientX,
    startY: event.clientY
  };

  dragState.ghost.classList.add("drag-ghost");
  dragState.ghost.style.width = `${rect.width}px`;
  dragState.ghost.style.height = `${rect.height}px`;
  document.body.appendChild(dragState.ghost);
  sourcePiece.classList.add("piece-hidden");
  moveDragGhost(event.clientX, event.clientY);

  window.addEventListener("pointermove", onPiecePointerMove);
  window.addEventListener("pointerup", onPiecePointerUp, { once: true });
  event.preventDefault();
}

function onPiecePointerMove(event) {
  if (!dragState) return;
  if (Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY) > 4) {
    dragState.moved = true;
  }
  moveDragGhost(event.clientX, event.clientY);
}

function onPiecePointerUp(event) {
  if (!dragState) return;
  window.removeEventListener("pointermove", onPiecePointerMove);
  const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(".square");
  const move = target
    ? dragState.moves.find((m) => m.to.r === Number(target.dataset.r) && m.to.c === Number(target.dataset.c))
    : null;
  const wasDrag = dragState.moved;
  dragState.ghost.remove();
  dragState = null;
  document.querySelectorAll(".piece-hidden").forEach((el) => el.classList.remove("piece-hidden"));
  if (move && wasDrag) {
    suppressClickUntil = Date.now() + 250;
    selected = null;
    legalTargets = [];
    attemptMove(move);
  } else {
    renderBoard();
  }
}

function moveDragGhost(x, y) {
  if (!dragState) return;
  dragState.ghost.style.left = `${x - dragState.offsetX}px`;
  dragState.ghost.style.top = `${y - dragState.offsetY}px`;
}

function playSound(kind) {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = kind === "error" ? "square" : "sine";
    osc.frequency.value = kind === "error" ? 150 : 520;
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(kind === "error" ? 0.08 : 0.05, audioCtx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (kind === "error" ? 0.16 : 0.09));
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + (kind === "error" ? 0.17 : 0.1));
  } catch {
    // Audio is optional; browsers may block it before a user gesture.
  }
}

function onSquareClick(r, c) {
  if (Date.now() < suppressClickUntil) return;
  if (!repertoire.length) return;
  if (!coachMode && sideToMoveIsTrainer() === false) return;
  const piece = game.board[r][c];
  if (!selected) {
    if (piece && colorOf(piece) === game.turn) selectSquare(r, c);
    return;
  }
  const move = legalTargets.find((m) => m.r === r && m.c === c);
  if (move) {
    attemptMove(move.move);
    return;
  }
  selected = null;
  legalTargets = [];
  if (piece && colorOf(piece) === game.turn) selectSquare(r, c);
  renderBoard();
}

function selectSquare(r, c) {
  selected = { r, c };
  legalTargets = legalMoves(game)
    .filter((m) => m.from.r === r && m.from.c === c)
    .map((move) => ({ r: move.to.r, c: move.to.c, move }));
  renderBoard();
}

function sideToMoveIsTrainer() {
  return (practiceColor === "white" && game.turn === "w") || (practiceColor === "black" && game.turn === "b");
}

function attemptMove(move) {
  if (coachMode || ply >= repertoire.length) {
    attemptCoachMove(move);
    return;
  }

  const san = moveToSan(game, move);
  const expected = repertoire[ply];
  selected = null;
  legalTargets = [];
  clearHint();
  hintEl.textContent = "";
  if (normalizeSan(san) === normalizeSan(expected)) {
    recordPractice(true);
    pushMove(move, san);
    score.correct += 1;
    status("Correct.", "good");
    playSound("move");
    updateUi();
    savePracticeSnapshot();
    window.setTimeout(() => {
      autoPlayOpponent(true);
      updateUi();
      savePracticeSnapshot();
    }, 190);
    return;
  } else {
    score.wrong += 1;
    status(`Played ${san}, but the repertoire move is different.`, "bad");
    hintEl.textContent = `Best move: ${expected}`;
    recordPractice(false);
    playSound("error");
  }
  updateUi();
  savePracticeSnapshot();
}

function pushMove(move, san) {
  history.push({ game: cloneGame(game), ply, san });
  lastAnimatedMove = { from: { ...move.from }, to: { ...move.to } };
  makeMove(game, move);
  ply += 1;
}

function attemptCoachMove(move) {
  const before = cloneGame(game);
  const best = analyzeBestMove(before);
  const san = moveToSan(before, move);
  const playedScore = scoreMoveChoice(before, move);
  selected = null;
  legalTargets = [];
  clearHint();
  hintEl.textContent = "";
  pushMove(move, san);
  score.correct += best && normalizeSan(san) === normalizeSan(best.san) ? 1 : 0;
  score.wrong += best && normalizeSan(san) !== normalizeSan(best.san) ? 1 : 0;
  playSound("move");
  status(coachComment(san, best, playedScore), best && normalizeSan(san) === normalizeSan(best.san) ? "good" : "");
  updateUi();
}

function autoPlayOpponent(withSound = false) {
  let moved = false;
  while (repertoire[ply] && !sideToMoveIsTrainer()) {
    const move = findMoveBySan(game, repertoire[ply]);
    if (!move) {
      status(`Cannot parse repertoire move: ${repertoire[ply]}`, "bad");
      return;
    }
    pushMove(move, repertoire[ply]);
    moved = true;
  }
  if (moved && withSound) playSound("move");
  if (ply >= repertoire.length) {
    coachMode = true;
    status("Line complete. Coach mode is on: keep playing any legal move.", "good");
  }
}

function loadPgn() {
  const parsed = parsePgn(pgnInput.value);
  if (!parsed.moves.length) {
    status("No playable PGN moves found.", "bad");
    return;
  }
  repertoire = parsed.moves;
  practiceColor = practiceColorEl.value;
  flipped = practiceColor === "black";
  currentLineKey = getLineKey(parsed.moves, practiceColor);
  currentLineTitle = parsed.title || "Custom line";
  lineTitleEl.textContent = parsed.title || `${repertoire.length} plies repertoire`;
  setupSummaryEl.textContent = currentLineTitle;
  resetPractice();
  savePracticeSnapshot();
  saveLine(parsed);
}

function resetPractice() {
  game = newGame();
  ply = 0;
  selected = null;
  legalTargets = [];
  clearHint();
  history = [];
  coachMode = false;
  lastCoachBest = null;
  score = { correct: 0, wrong: 0 };
  status("Play the repertoire move when it is your turn.", "");
  hintEl.textContent = "";
  autoPlayOpponent();
  updateUi();
  savePracticeSnapshot();
}

function parsePgn(text) {
  const titleMatch = text.match(/\[Event\s+"([^"]+)"/i);
  const body = text
    .replace(/\[[^\]]+\]/g, " ")
    .replace(/;[^\n\r]*/g, " ")
    .replace(/\{[^}]*\}/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\$\d+/g, " ")
    .replace(/\d+\.(\.\.)?/g, " ")
    .replace(/\b(1-0|0-1|1\/2-1\/2|\*)\b/g, " ");
  const moves = body
    .trim()
    .split(/\s+/)
    .map((m) => m.trim())
    .filter(Boolean)
    .map((m) => m.replace(/[!?]+$/g, ""));
  return { title: titleMatch?.[1] || "", moves };
}

function reviewPgnText() {
  return reviewPgnInput.value.trim() || pgnInput.value;
}

function normalizeSan(san) {
  return san.replace(/[+#]/g, "").replace(/^0-0/, "O-O").trim();
}

function findMoveBySan(pos, san) {
  const wanted = normalizeSan(san);
  return legalMoves(pos).find((m) => normalizeSan(moveToSan(pos, m)) === wanted);
}

function legalMoves(pos) {
  return pseudoMoves(pos).filter((move) => {
    const next = cloneGame(pos);
    makeMove(next, move);
    return !isKingInCheck(next, pos.turn);
  });
}

function pseudoMoves(pos) {
  const moves = [];
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const piece = pos.board[r][c];
      if (!piece || colorOf(piece) !== pos.turn) continue;
      addPieceMoves(pos, moves, r, c, piece);
    }
  }
  return moves;
}

function addPieceMoves(pos, moves, r, c, piece) {
  const color = colorOf(piece);
  const enemy = other(color);
  const type = pieceType(piece);
  const add = (toR, toC, extra = {}) => {
    if (!inBounds(toR, toC)) return;
    const target = pos.board[toR][toC];
    if (target && colorOf(target) === color) return;
    moves.push({ from: { r, c }, to: { r: toR, c: toC }, piece, capture: target || null, ...extra });
  };

  if (type === "P") {
    const dir = color === "w" ? -1 : 1;
    const start = color === "w" ? 6 : 1;
    const promoRank = color === "w" ? 0 : 7;
    if (inBounds(r + dir, c) && !pos.board[r + dir][c]) {
      addPawnMove(moves, r, c, r + dir, c, piece, null, promoRank);
      if (r === start && !pos.board[r + dir * 2][c]) {
        moves.push({ from: { r, c }, to: { r: r + dir * 2, c }, piece, doublePawn: true });
      }
    }
    for (const dc of [-1, 1]) {
      const tr = r + dir;
      const tc = c + dc;
      if (!inBounds(tr, tc)) continue;
      const target = pos.board[tr][tc];
      if (target && colorOf(target) === enemy) addPawnMove(moves, r, c, tr, tc, piece, target, promoRank);
      if (pos.ep && pos.ep.r === tr && pos.ep.c === tc) {
        moves.push({ from: { r, c }, to: { r: tr, c: tc }, piece, capture: color === "w" ? "p" : "P", enPassant: true });
      }
    }
    return;
  }

  if (type === "N") {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(([dr, dc]) => add(r + dr, c + dc));
    return;
  }

  if (type === "B" || type === "R" || type === "Q") {
    const dirs = [];
    if (type !== "R") dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    if (type !== "B") dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    for (const [dr, dc] of dirs) {
      let tr = r + dr;
      let tc = c + dc;
      while (inBounds(tr, tc)) {
        const target = pos.board[tr][tc];
        if (!target) add(tr, tc);
        else {
          if (colorOf(target) === enemy) add(tr, tc);
          break;
        }
        tr += dr;
        tc += dc;
      }
    }
    return;
  }

  if (type === "K") {
    for (let dr = -1; dr <= 1; dr += 1) {
      for (let dc = -1; dc <= 1; dc += 1) {
        if (dr || dc) add(r + dr, c + dc);
      }
    }
    if (!isKingInCheck(pos, color)) {
      if (color === "w" && r === 7 && c === 4) {
        if (pos.castling.K && !pos.board[7][5] && !pos.board[7][6] && !isAttacked(pos, 7, 5, enemy) && !isAttacked(pos, 7, 6, enemy)) add(7, 6, { castle: "K" });
        if (pos.castling.Q && !pos.board[7][1] && !pos.board[7][2] && !pos.board[7][3] && !isAttacked(pos, 7, 3, enemy) && !isAttacked(pos, 7, 2, enemy)) add(7, 2, { castle: "Q" });
      }
      if (color === "b" && r === 0 && c === 4) {
        if (pos.castling.k && !pos.board[0][5] && !pos.board[0][6] && !isAttacked(pos, 0, 5, enemy) && !isAttacked(pos, 0, 6, enemy)) add(0, 6, { castle: "k" });
        if (pos.castling.q && !pos.board[0][1] && !pos.board[0][2] && !pos.board[0][3] && !isAttacked(pos, 0, 3, enemy) && !isAttacked(pos, 0, 2, enemy)) add(0, 2, { castle: "q" });
      }
    }
  }
}

function addPawnMove(moves, r, c, tr, tc, piece, capture, promoRank) {
  if (tr === promoRank) {
    for (const promotion of ["Q", "R", "B", "N"]) {
      moves.push({ from: { r, c }, to: { r: tr, c: tc }, piece, capture, promotion });
    }
  } else {
    moves.push({ from: { r, c }, to: { r: tr, c: tc }, piece, capture });
  }
}

function makeMove(pos, move) {
  const { from, to } = move;
  const moving = pos.board[from.r][from.c];
  pos.board[from.r][from.c] = null;
  if (move.enPassant) pos.board[from.r][to.c] = null;
  pos.board[to.r][to.c] = move.promotion ? (colorOf(moving) === "w" ? move.promotion : move.promotion.toLowerCase()) : moving;
  if (move.castle) {
    if (move.castle === "K") moveRook(pos, 7, 7, 7, 5);
    if (move.castle === "Q") moveRook(pos, 7, 0, 7, 3);
    if (move.castle === "k") moveRook(pos, 0, 7, 0, 5);
    if (move.castle === "q") moveRook(pos, 0, 0, 0, 3);
  }
  updateCastling(pos, moving, from, to);
  pos.ep = move.doublePawn ? { r: (from.r + to.r) / 2, c: from.c } : null;
  if (pos.turn === "b") pos.fullmove += 1;
  pos.turn = other(pos.turn);
}

function moveRook(pos, fr, fc, tr, tc) {
  pos.board[tr][tc] = pos.board[fr][fc];
  pos.board[fr][fc] = null;
}

function updateCastling(pos, piece, from, to) {
  if (piece === "K") pos.castling.K = pos.castling.Q = false;
  if (piece === "k") pos.castling.k = pos.castling.q = false;
  if (piece === "R" && from.r === 7 && from.c === 0) pos.castling.Q = false;
  if (piece === "R" && from.r === 7 && from.c === 7) pos.castling.K = false;
  if (piece === "r" && from.r === 0 && from.c === 0) pos.castling.q = false;
  if (piece === "r" && from.r === 0 && from.c === 7) pos.castling.k = false;
  if (to.r === 7 && to.c === 0) pos.castling.Q = false;
  if (to.r === 7 && to.c === 7) pos.castling.K = false;
  if (to.r === 0 && to.c === 0) pos.castling.q = false;
  if (to.r === 0 && to.c === 7) pos.castling.k = false;
}

function isKingInCheck(pos, color) {
  let kr = -1;
  let kc = -1;
  const king = color === "w" ? "K" : "k";
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (pos.board[r][c] === king) {
        kr = r;
        kc = c;
      }
    }
  }
  return isAttacked(pos, kr, kc, other(color));
}

function isAttacked(pos, r, c, byColor) {
  const pawnDir = byColor === "w" ? -1 : 1;
  for (const dc of [-1, 1]) {
    const pr = r - pawnDir;
    const pc = c - dc;
    if (inBounds(pr, pc) && pos.board[pr][pc] && colorOf(pos.board[pr][pc]) === byColor && pieceType(pos.board[pr][pc]) === "P") return true;
  }
  for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
    const p = inBounds(r + dr, c + dc) && pos.board[r + dr][c + dc];
    if (p && colorOf(p) === byColor && pieceType(p) === "N") return true;
  }
  const lines = [
    [[-1, -1], [-1, 1], [1, -1], [1, 1], ["B", "Q"]],
    [[-1, 0], [1, 0], [0, -1], [0, 1], ["R", "Q"]]
  ];
  for (const group of lines) {
    const attackers = group[group.length - 1];
    for (let i = 0; i < group.length - 1; i += 1) {
      const [dr, dc] = group[i];
      let tr = r + dr;
      let tc = c + dc;
      while (inBounds(tr, tc)) {
        const p = pos.board[tr][tc];
        if (p) {
          if (colorOf(p) === byColor && attackers.includes(pieceType(p))) return true;
          break;
        }
        tr += dr;
        tc += dc;
      }
    }
  }
  for (let dr = -1; dr <= 1; dr += 1) {
    for (let dc = -1; dc <= 1; dc += 1) {
      if (!dr && !dc) continue;
      const p = inBounds(r + dr, c + dc) && pos.board[r + dr][c + dc];
      if (p && colorOf(p) === byColor && pieceType(p) === "K") return true;
    }
  }
  return false;
}

function moveToSan(pos, move) {
  if (move.castle) return move.castle === "K" || move.castle === "k" ? "O-O" : "O-O-O";
  const type = pieceType(move.piece);
  const capture = Boolean(move.capture || move.enPassant);
  let san = "";
  if (type !== "P") {
    san += type;
    san += disambiguation(pos, move);
  } else if (capture) {
    san += algebraic(move.from.r, move.from.c)[0];
  }
  if (capture) san += "x";
  san += algebraic(move.to.r, move.to.c);
  if (move.promotion) san += `=${move.promotion}`;
  const next = cloneGame(pos);
  makeMove(next, move);
  if (isKingInCheck(next, next.turn)) {
    san += legalMoves(next).length ? "+" : "#";
  }
  return san;
}

function moveToUci(move) {
  return `${algebraic(move.from.r, move.from.c)}${algebraic(move.to.r, move.to.c)}${move.promotion ? move.promotion.toLowerCase() : ""}`;
}

function replayPgnMoves(moves) {
  const pos = newGame();
  const played = [];
  for (const san of moves) {
    const move = findMoveBySan(pos, san);
    if (!move) throw new Error(`Cannot parse move: ${san}`);
    const before = cloneGame(pos);
    const cleanSan = moveToSan(pos, move);
    const uci = moveToUci(move);
    makeMove(pos, move);
    played.push({ before, after: cloneGame(pos), san: cleanSan, uci, move });
  }
  return played;
}

function replayReviewPgn(pgnText) {
  const chess = new Chess();
  chess.loadPgn(pgnText, { strict: false });
  return chess.history({ verbose: true }).map((move) => ({
    before: gameFromFen(move.before),
    after: gameFromFen(move.after),
    san: move.san,
    uci: move.lan,
    move: {
      from: fromAlgebraic(move.from),
      to: fromAlgebraic(move.to),
      promotion: move.promotion ? move.promotion.toUpperCase() : undefined
    }
  }));
}

function gameFromFen(fen) {
  const [placement, turn, castling = "-", ep = "-", halfmove = "0", fullmove = "1"] = fen.split(/\s+/);
  const board = placement.split("/").map((rankText) => {
    const row = [];
    for (const char of rankText) {
      if (/\d/.test(char)) {
        for (let i = 0; i < Number(char); i += 1) row.push(null);
      } else {
        row.push(char);
      }
    }
    return row;
  });
  return {
    board,
    turn,
    castling: {
      K: castling.includes("K"),
      Q: castling.includes("Q"),
      k: castling.includes("k"),
      q: castling.includes("q")
    },
    ep: ep === "-" ? null : fromAlgebraic(ep),
    halfmove: Number(halfmove),
    fullmove: Number(fullmove)
  };
}

function ensureStockfish() {
  if (stockfish) return Promise.resolve();
  stockfish = new Worker("vendor/stockfish/stockfish.js");
  stockfishReady = false;
  stockfish.postMessage("uci");
  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error("Stockfish startup timed out.")), 20000);
    const onMessage = (event) => {
      const line = String(event.data || "");
      if (line === "uciok") {
        stockfish.removeEventListener("message", onMessage);
        window.clearTimeout(timeout);
        stockfishReady = true;
        stockfish.postMessage("isready");
        resolve();
      }
    };
    stockfish.addEventListener("message", onMessage);
  });
}

function analyzePosition(uciMoves, depth = 10) {
  stockfishQueue = stockfishQueue.then(() => runStockfishAnalysis(uciMoves, depth));
  return stockfishQueue;
}

function runStockfishAnalysis(uciMoves, depth) {
  return ensureStockfish().then(() => new Promise((resolve, reject) => {
    let bestmove = "";
    let bestUci = "";
    let score = null;
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("Stockfish analysis timed out."));
    }, 15000);
    const cleanup = () => {
      stockfish.removeEventListener("message", onMessage);
      window.clearTimeout(timeout);
    };
    const onMessage = (event) => {
      const line = String(event.data || "");
      const scoreMatch = line.match(/\bscore (cp|mate) (-?\d+)/);
      if (scoreMatch) {
        score = scoreMatch[1] === "mate"
          ? { type: "mate", value: Number(scoreMatch[2]) }
          : { type: "cp", value: Number(scoreMatch[2]) };
      }
      if (line.startsWith("bestmove ")) {
        bestmove = line;
        bestUci = line.split(/\s+/)[1] || "";
        cleanup();
        resolve({ bestmove, bestUci, score });
      }
    };
    stockfish.addEventListener("message", onMessage);
    stockfish.postMessage("ucinewgame");
    stockfish.postMessage(uciMoves.length ? `position startpos moves ${uciMoves.join(" ")}` : "position startpos");
    stockfish.postMessage(`go depth ${depth}`);
  }));
}

async function runGameReview() {
  const pgnText = reviewPgnText();
  if (!pgnText.trim()) {
    reviewStatusEl.textContent = "No PGN moves to analyze.";
    return;
  }
  const depth = Number(reviewDepthEl.value);
  const limit = Number(reviewLimitEl.value);
  reviewAbort = false;
  reviewBtn.disabled = true;
  stopReviewBtn.disabled = false;
  prevReviewBtn.disabled = true;
  nextReviewBtn.disabled = true;
  updateReviewProgress(0, 1);
  reviewListEl.innerHTML = "";
  reviewSummaryEl.innerHTML = "";
  reviewSnapshots = [];
  activeReviewIndex = -1;
  try {
    const allPlayed = replayReviewPgn(pgnText);
    if (!allPlayed.length) throw new Error("No legal PGN moves found.");
    const cacheKey = reviewCacheKey(allPlayed.map((move) => move.san), depth, limit);
    const cached = readReviewCache()[cacheKey];
    if (cached) {
      loadCachedReview(cached);
      reviewStatusEl.textContent = "Review loaded from cache.";
      return;
    }

    const played = allPlayed.slice(0, limit);
    const uciMoves = [];
    reviewStatusEl.textContent = `Analyzing ${played.length} moves with Stockfish...`;
    for (let i = 0; i < played.length; i += 1) {
      if (reviewAbort) {
        reviewStatusEl.textContent = `Analysis stopped at ${reviewSnapshots.length}/${played.length}.`;
        break;
      }
      const beforeResult = await analyzePosition(uciMoves, depth);
      if (reviewAbort) {
        reviewStatusEl.textContent = `Analysis stopped at ${reviewSnapshots.length}/${played.length}.`;
        break;
      }
      const beforeWhiteScore = scoreForWhite(beforeResult.score, played[i].before.turn);
      const beforeScore = played[i].before.turn === "w" ? beforeWhiteScore : -beforeWhiteScore;
      uciMoves.push(played[i].uci);
      const afterResult = await analyzePosition(uciMoves, depth);
      if (reviewAbort) {
        reviewStatusEl.textContent = `Analysis stopped at ${reviewSnapshots.length}/${played.length}.`;
        break;
      }
      const afterWhiteScore = scoreForWhite(afterResult.score, played[i].after.turn);
      const punishMove = uciToMove(played[i].after, afterResult.bestUci);
      const punishSan = punishMove ? moveToSan(played[i].after, punishMove) : afterResult.bestUci;
      const afterScore = played[i].before.turn === "w" ? afterWhiteScore : -afterWhiteScore;
      const loss = Math.max(0, beforeScore - afterScore);
      const bestSan = sanFromUci(played[i].before, beforeResult.bestUci);
      const bestMove = uciToMove(played[i].before, beforeResult.bestUci);
      const label = classifyReviewMove({
        index: i,
        san: played[i].san,
        bestSan,
        loss,
        movesSoFar: played.slice(0, i + 1).map((move) => move.san),
        before: played[i].before,
        after: played[i].after,
        move: played[i].move,
        bestMove,
        beforeScore,
        afterScore,
        previousLabel: reviewSnapshots.at(-1)?.label || ""
      });
      const reason = reviewReason({
        label,
        san: played[i].san,
        bestSan,
        loss,
        beforeScore,
        afterScore,
        beforeWhiteScore,
        afterWhiteScore,
        previousLabel: reviewSnapshots.at(-1)?.label || ""
      });
      reviewSnapshots.push({
        position: cloneGame(played[i].after),
        beforePosition: cloneGame(played[i].before),
        move: played[i].move,
        bestMove,
        punishMove,
        punishSan,
        san: played[i].san,
        bestSan,
        beforeScore,
        afterScore,
        beforeWhiteScore,
        afterWhiteScore,
        label,
        reason
      });
      addReviewItem(i, played[i].san, bestSan, beforeWhiteScore, afterWhiteScore, label, reason);
      if (i === 0) showReviewMove(0);
      updateReviewProgress(i + 1, played.length);
      reviewStatusEl.textContent = `Analyzed ${i + 1}/${played.length}`;
    }
    if (!reviewAbort) {
      renderReviewSummary();
      writeReviewCacheEntry(cacheKey);
      if (reviewSnapshots.length) showReviewMove(0);
      reviewStatusEl.textContent = "Review complete.";
    }
  } catch (error) {
    reviewStatusEl.textContent = error.message || "Review failed.";
  } finally {
    reviewBtn.disabled = false;
    stopReviewBtn.disabled = true;
    updateReviewNavButtons();
  }
}

function scoreFromSideToMove(score, side) {
  if (!score) return 0;
  if (score.type === "mate") return Math.sign(score.value) * 10000;
  return score.value / 100;
}

function scoreForWhite(score, sideToMove) {
  const sideScore = scoreFromSideToMove(score, sideToMove);
  return sideToMove === "w" ? sideScore : -sideScore;
}

function classifyLoss(loss) {
  if (loss < 0.35) return "Good";
  if (loss < 1.0) return "Inaccuracy";
  if (loss < 2.2) return "Mistake";
  return "Blunder";
}

function classifyReviewMove({ index, san, bestSan, loss, movesSoFar, before, after, move, bestMove, beforeScore, afterScore, previousLabel }) {
  const isBest = normalizeSan(san) === normalizeSan(bestSan);
  if (isBest && isBrilliantCandidate({ before, after, move, bestMove, beforeScore, afterScore })) return "Brilliant";
  if (isBest) return "Best";
  if (isKnownBookPrefix(movesSoFar)) return "Book";
  const label = classifyLoss(loss);
  if (index < REVIEW_BOOK_PLIES && label === "Blunder") return loss >= 3.5 ? "Mistake" : "Inaccuracy";
  if (index < REVIEW_BOOK_PLIES && label === "Mistake") return "Inaccuracy";
  return label;
}

function isBrilliantCandidate({ before, after, move, bestMove, beforeScore, afterScore }) {
  if (!bestMove || moveToUci(move) !== moveToUci(bestMove)) return false;
  if (afterScore - beforeScore < 0.65 && afterScore < 1.5) return false;
  const movedValue = pieceValue(move.piece || before.board[move.from.r][move.from.c]);
  if (movedValue < 3) return false;
  return isPieceEnPrise(after, move.to, colorOf(move.piece || before.board[move.from.r][move.from.c]), movedValue);
}

function isPieceEnPrise(pos, square, color, movedValue) {
  const opponentMoves = legalMoves(pos);
  return opponentMoves.some((reply) => (
    reply.to.r === square.r &&
    reply.to.c === square.c &&
    reply.capture &&
    pieceValue(reply.piece) <= movedValue
  ));
}

function reviewReason({ label, san, bestSan, loss, beforeScore, afterScore, beforeWhiteScore, afterWhiteScore, previousLabel }) {
  const lossText = `${loss.toFixed(2)} pawns`;
  if (label === "Brilliant") return `${san} is the engine's top move and offers material while improving the position.`;
  if (label === "Book") return "Known opening move; engine depth is not used to punish normal book play.";
  if (label === "Best" && ["Inaccuracy", "Mistake", "Blunder"].includes(previousLabel)) {
    return "Best response: this punishes the opponent's previous mistake.";
  }
  if (label === "Best") return "Matches Stockfish's top move in this position.";
  if (label === "Good") return `Close to the engine choice. Eval changed from ${formatEval(beforeWhiteScore)} to ${formatEval(afterWhiteScore)}.`;
  const swing = beforeScore >= 0 && afterScore < 0
    ? " It also gives the advantage to the opponent."
    : beforeScore > 1.5 && afterScore < 0.5
      ? " It gives up most of the advantage."
      : "";
  return `${san} drops about ${lossText} compared with ${bestSan}.${swing}`;
}

function isKnownBookPrefix(moves) {
  const normalized = moves.map(normalizeSan);
  return KNOWN_BOOK_SEQUENCES.some((line) => {
    if (normalized.length > line.length) return false;
    return normalized.every((move, index) => move === normalizeSan(line[index]));
  });
}

function sanFromUci(pos, uci) {
  if (!uci) return "-";
  const move = legalMoves(pos).find((m) => moveToUci(m) === uci);
  return move ? moveToSan(pos, move) : uci;
}

function uciToMove(pos, uci) {
  if (!uci) return null;
  return legalMoves(pos).find((m) => moveToUci(m) === uci) || null;
}

function addReviewItem(index, san, bestSan, beforeScore, afterScore, label, reason = "") {
  const li = document.createElement("li");
  li.dataset.index = String(index);
  li.classList.add(reviewItemClass(label));
  li.innerHTML = `<strong>${classificationIcon(label)} ${Math.floor(index / 2) + 1}${index % 2 ? "..." : "."} ${san}</strong><span class="tag">${label}</span><br>Best: ${bestSan} 繚 Eval ${formatEval(beforeScore)} -> ${formatEval(afterScore)}${reason ? `<br><small>Why: ${escapeHtml(reason)}</small>` : ""}`;
  li.addEventListener("click", () => showReviewMove(index));
  reviewListEl.appendChild(li);
}

function reviewItemClass(label) {
  if (label === "Brilliant") return "best";
  if (label === "Best") return "best";
  if (label === "Book") return "book";
  if (label === "Good") return "good";
  if (label === "Inaccuracy") return "inaccuracy";
  if (label === "Mistake") return "mistake";
  if (label === "Blunder") return "blunder";
  return "";
}

function formatEval(score) {
  if (Math.abs(score) > 9000) return score > 0 ? "M+" : "M-";
  return `${score >= 0 ? "+" : ""}${score.toFixed(2)}`;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function classificationIcon(label) {
  if (label === "Brilliant") return "!!";
  if (label === "Best") return "!";
  if (label === "Book") return "Bk";
  if (label === "Good") return "+";
  if (label === "Inaccuracy") return "?!";
  if (label === "Mistake") return "?";
  if (label === "Blunder") return "??";
  return "-";
}

function showReviewMove(index) {
  const snap = reviewSnapshots[index];
  if (!snap) return;
  activeReviewIndex = index;
  showingReviewLine = false;
  game = cloneGame(snap.position);
  selected = null;
  legalTargets = [];
  hintSquares = { from: { ...snap.move.from }, to: { ...snap.move.to } };
  bestSquares = { from: null, to: null };
  hintEl.textContent = "";
  lineTitleEl.textContent = `Review: ${Math.floor(index / 2) + 1}${index % 2 ? "..." : "."} ${snap.san}`;
  const playerText = activeReviewGameMeta
    ? `${activeReviewGameMeta.username}: ${activeReviewGameMeta.color}, ${activeReviewGameMeta.outcome}. `
    : "";
  status(`${playerText}Review: ${snap.label}. Best was ${snap.bestSan}.`, snap.label === "Best" || snap.label === "Good" ? "good" : snap.label === "Blunder" ? "bad" : "");
  updateReviewBadge(snap, index);
  updateEvalBar(snap.afterWhiteScore ?? snap.afterScore);
  renderBoard();
  document.querySelectorAll("#reviewList li").forEach((li) => {
    li.classList.toggle("active", Number(li.dataset.index) === index);
  });
  updateReviewNavButtons();
}

function updateReviewBadge(snap, index) {
  reviewBadgeEl.className = `review-badge ${reviewBadgeClass(snap.label)}`;
  const showAction = isShowLineSnapshot(snap) && snap.punishMove
    ? '<button id="badgeShowBtn" type="button">Show line</button>'
    : "";
  reviewBadgeEl.innerHTML = `
    <span>${classificationIcon(snap.label)} ${snap.label}</span>
    <small>${Math.floor(index / 2) + 1}${index % 2 ? "..." : "."} ${snap.san} · best ${snap.bestSan}<br>${escapeHtml(snap.reason || "")}</small>
    ${showAction}
  `;
  reviewBadgeEl.querySelector("#badgeShowBtn")?.addEventListener("click", showPunishLine);
}

function reviewBadgeClass(label) {
  if (label === "Brilliant" || label === "Best" || label === "Good" || label === "Book") return "best";
  if (label === "Inaccuracy") return "inaccuracy";
  if (label === "Mistake") return "mistake";
  if (label === "Blunder") return "blunder";
  return "";
}

function updateEvalBar(score) {
  const clamped = Math.max(-6, Math.min(6, score));
  const whitePct = Math.round(((clamped + 6) / 12) * 100);
  evalFillEl.style.width = `${whitePct}%`;
  evalTextEl.textContent = formatEval(score);
}

function updateReviewProgress(done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  reviewProgressFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
}

function updateReviewNavButtons() {
  const hasItems = reviewSnapshots.length > 0;
  const canShow = hasItems && isShowLineSnapshot(reviewSnapshots[activeReviewIndex]) && Boolean(reviewSnapshots[activeReviewIndex]?.punishMove);
  rewindReviewBtn.disabled = !hasItems || !reviewSnapshots.some(isProblemSnapshot);
  prevReviewBtn.disabled = !hasItems || activeReviewIndex <= 0;
  nextReviewBtn.disabled = !hasItems || activeReviewIndex >= reviewSnapshots.length - 1;
  bestReviewBtn.disabled = !hasItems || !reviewSnapshots[activeReviewIndex]?.bestMove;
  showReviewBtn.disabled = !canShow;
  showReviewBtn.classList.toggle("hidden", !canShow);
  backReviewBtn.disabled = !showingReviewLine;
  backReviewBtn.classList.toggle("hidden", !showingReviewLine);
}

function stepReview(delta) {
  if (!reviewSnapshots.length) return;
  const next = Math.max(0, Math.min(reviewSnapshots.length - 1, activeReviewIndex + delta));
  showReviewMove(next);
}

function findPreviousProblemIndex(startIndex) {
  for (let i = Math.min(startIndex - 1, reviewSnapshots.length - 1); i >= 0; i -= 1) {
    if (isProblemSnapshot(reviewSnapshots[i])) return i;
  }
  return -1;
}

function rewindReview() {
  let target = findPreviousProblemIndex(activeReviewIndex + 1);
  if (target < 0) target = reviewSnapshots.findIndex(isProblemSnapshot);
  if (target >= 0) showReviewMove(target);
}

function isProblemSnapshot(snap) {
  return snap && ["Inaccuracy", "Mistake", "Blunder"].includes(snap.label);
}

function isShowLineSnapshot(snap) {
  return snap && (isProblemSnapshot(snap) || snap.label === "Brilliant");
}

function showBestMove() {
  const snap = reviewSnapshots[activeReviewIndex];
  if (!snap?.bestMove) return;
  game = cloneGame(snap.beforePosition || snap.position);
  hintSquares = { from: { ...snap.move.from }, to: { ...snap.move.to } };
  bestSquares = { from: { ...snap.bestMove.from }, to: { ...snap.bestMove.to } };
  lineTitleEl.textContent = `Best: ${snap.bestSan}`;
  status(`Best was ${snap.bestSan}. Played ${snap.san}. ${snap.reason || ""}`, snap.label === "Blunder" ? "bad" : "");
  renderBoard();
  showingReviewLine = true;
  updateReviewNavButtons();
}

function showPunishLine() {
  const snap = reviewSnapshots[activeReviewIndex];
  if (!snap?.punishMove || !isShowLineSnapshot(snap)) return;
  game = cloneGame(snap.position);
  const reply = snap.punishMove;
  lastAnimatedMove = { from: { ...reply.from }, to: { ...reply.to } };
  makeMove(game, reply);
  hintSquares = { from: { ...snap.move.from }, to: { ...snap.move.to } };
  bestSquares = { from: { ...reply.from }, to: { ...reply.to } };
  const showIntro = snap.label === "Brilliant"
    ? `${snap.san} is brilliant. Best continuation: ${snap.punishSan}.`
    : `${snap.san} can be answered by ${snap.punishSan}.`;
  lineTitleEl.textContent = `Show: ${snap.san} ${snap.punishSan}`;
  status(`${showIntro} ${snap.reason || ""}`, snap.label === "Blunder" ? "bad" : "");
  reviewBadgeEl.className = `review-badge ${reviewBadgeClass(snap.label)}`;
  reviewBadgeEl.innerHTML = `
    <span>Show line</span>
    <small>${escapeHtml(showIntro)}<br>${escapeHtml(snap.reason || "")}</small>
    <button id="badgeBackBtn" type="button">Back to move</button>
  `;
  reviewBadgeEl.querySelector("#badgeBackBtn")?.addEventListener("click", backToReviewMove);
  renderBoard();
  showingReviewLine = true;
  updateReviewNavButtons();
}

function backToReviewMove() {
  if (activeReviewIndex >= 0) showReviewMove(activeReviewIndex);
}

function stopReviewAnalysis() {
  reviewAbort = true;
  stopReviewBtn.disabled = true;
  if (stockfish) stockfish.postMessage("stop");
}

function renderReviewSummary() {
  const total = reviewSnapshots.length;
  if (!total) {
    reviewSummaryEl.innerHTML = "";
    return;
  }
  const counts = reviewSnapshots.reduce((acc, snap) => {
    acc[snap.label] = (acc[snap.label] || 0) + 1;
    return acc;
  }, {});
  const accuracy = Math.max(0, Math.round(100 - averageLoss() * 22));
  const biggest = reviewSnapshots.reduce((best, snap, index) => {
    const swing = Math.max(0, snap.beforeScore - snap.afterScore);
    return swing > best.swing ? { swing, index, san: snap.san } : best;
  }, { swing: 0, index: -1, san: "-" });
  reviewSummaryEl.innerHTML = `
    <div><strong>${accuracy}%</strong><span>accuracy approx</span></div>
    <div><strong>${total}</strong><span>moves analyzed</span></div>
    <div><strong>${counts["Mistake"] || 0}/${counts["Blunder"] || 0}</strong><span>mistakes / blunders</span></div>
    <div><strong>${biggest.index >= 0 ? `${Math.floor(biggest.index / 2) + 1}${biggest.index % 2 ? "..." : "."} ${biggest.san}` : "-"}</strong><span>biggest swing</span></div>
  `;
}

function averageLoss() {
  if (!reviewSnapshots.length) return 0;
  const losses = reviewSnapshots.map((snap) => Math.max(0, snap.beforeScore - snap.afterScore));
  return losses.reduce((sum, loss) => sum + loss, 0) / losses.length;
}

function reviewCacheKey(moves, depth, limit) {
  return `${depth}:${limit}:${moves.join(" ")}`;
}

function readReviewCache() {
  try {
    return JSON.parse(localStorage.getItem(REVIEW_CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeReviewCacheEntry(cacheKey) {
  const cache = readReviewCache();
  cache[cacheKey] = {
    created: Date.now(),
      snapshots: reviewSnapshots.map((snap) => ({
        san: snap.san,
        bestSan: snap.bestSan,
      beforeScore: snap.beforeScore,
      afterScore: snap.afterScore,
      beforeWhiteScore: snap.beforeWhiteScore,
      afterWhiteScore: snap.afterWhiteScore,
        label: snap.label,
        reason: snap.reason,
        from: snap.move.from,
        to: snap.move.to,
        bestFrom: snap.bestMove?.from || null,
        bestTo: snap.bestMove?.to || null,
        punishFrom: snap.punishMove?.from || null,
        punishTo: snap.punishMove?.to || null,
        punishSan: snap.punishSan || "",
        beforePosition: snap.beforePosition,
        position: snap.position
      }))
  };
  const entries = Object.entries(cache).sort((a, b) => b[1].created - a[1].created).slice(0, 20);
  localStorage.setItem(REVIEW_CACHE_KEY, JSON.stringify(Object.fromEntries(entries)));
}

function loadCachedReview(cached) {
  reviewListEl.innerHTML = "";
  reviewSnapshots = cached.snapshots.map((snap) => ({
    ...snap,
    position: cloneGame(snap.position),
    beforePosition: snap.beforePosition ? cloneGame(snap.beforePosition) : null,
    move: { from: snap.from, to: snap.to },
    bestMove: snap.bestFrom && snap.bestTo ? { from: snap.bestFrom, to: snap.bestTo } : null,
    punishMove: snap.punishFrom && snap.punishTo ? { from: snap.punishFrom, to: snap.punishTo } : null,
    punishSan: snap.punishSan || ""
  }));
  reviewSnapshots.forEach((snap, index) => addReviewItem(
    index,
    snap.san,
    snap.bestSan,
    snap.beforeWhiteScore ?? snap.beforeScore,
    snap.afterWhiteScore ?? snap.afterScore,
    snap.label,
    snap.reason
  ));
  updateReviewProgress(reviewSnapshots.length, reviewSnapshots.length || 1);
  renderReviewSummary();
  if (reviewSnapshots.length) showReviewMove(0);
}

function setMode(mode) {
  const review = mode === "review";
  if (review && currentMode === "practice") {
    savePracticeSnapshot();
  }
  currentMode = mode;
  document.querySelectorAll(".practice-panel").forEach((el) => el.classList.toggle("hidden", review));
  document.querySelectorAll(".review-panel").forEach((el) => el.classList.toggle("hidden", !review));
  practiceModeBtn.classList.toggle("active", !review);
  reviewModeBtn.classList.toggle("active", review);
  if (review) {
    showReviewBoardState();
  } else {
    showPracticeBoardState();
  }
}

function showPracticeBoardState() {
  game = cloneGame(practiceGameSnapshot);
  ply = practicePlySnapshot;
  selected = null;
  legalTargets = [];
  clearHint();
  bestSquares = { from: null, to: null };
  reviewBadgeEl.classList.add("hidden");
  lineTitleEl.textContent = currentLineTitle || "Opening Lab";
  updateEvalBar(0);
  status("Practice mode.", "");
  updateUi();
}

function showReviewBoardState() {
  selected = null;
  legalTargets = [];
  clearHint();
  bestSquares = { from: null, to: null };
  if (activeReviewIndex >= 0 && reviewSnapshots[activeReviewIndex]) {
    showReviewMove(activeReviewIndex);
    return;
  }
  game = newGame();
  reviewBadgeEl.classList.add("hidden");
  if (activeReviewGameMeta) flipped = activeReviewGameMeta.color === "black";
  lineTitleEl.textContent = "Review board";
  status(activeReviewGameMeta
    ? `${activeReviewGameMeta.username} played ${activeReviewGameMeta.color} and ${activeReviewGameMeta.outcome}.`
    : "Review mode. Fetch a Chess.com game or paste PGN, then analyze.", "");
  updateEvalBar(0);
  renderBoard();
}

async function fetchChesscomGames() {
  const username = chesscomUserEl.value.trim().toLowerCase();
  if (!username) {
    reviewStatusEl.textContent = "Enter a Chess.com username first.";
    return;
  }
  fetchChesscomBtn.disabled = true;
  chesscomLookupUser = username;
  chesscomGamesEl.innerHTML = `<option value="">Loading recent games...</option>`;
  reviewStatusEl.textContent = `Fetching public games for ${username}...`;
  try {
    const archiveResponse = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(username)}/games/archives`);
    if (!archiveResponse.ok) throw new Error(`Chess.com user or archives not found (${archiveResponse.status}).`);
    const archiveData = await archiveResponse.json();
    const archives = archiveData.archives || [];
    if (!archives.length) throw new Error("No public archives found for this user.");
    chesscomFetchedGames = await fetchRecentChesscomGames(archives, 20);
    if (!chesscomFetchedGames.length) throw new Error("No recent public PGN games found.");
    renderChesscomGames();
    reviewStatusEl.textContent = `Loaded ${chesscomFetchedGames.length} recent public games.`;
  } catch (error) {
    chesscomFetchedGames = [];
    chesscomGamesEl.innerHTML = `<option value="">Recent public games</option>`;
    reviewStatusEl.textContent = `${error.message || "Chess.com fetch failed."} If this is a browser CORS block, paste PGN manually.`;
  } finally {
    fetchChesscomBtn.disabled = false;
  }
}

async function fetchRecentChesscomGames(archives, targetCount) {
  const games = [];
  const recentArchives = archives.slice(-8).reverse();
  for (const archiveUrl of recentArchives) {
    try {
      reviewStatusEl.textContent = `Fetching ${games.length}/${targetCount} games...`;
      const gamesResponse = await fetch(archiveUrl);
      if (!gamesResponse.ok) continue;
      const gamesData = await gamesResponse.json();
      games.push(...(gamesData.games || []).filter((gameItem) => gameItem.pgn));
      if (games.length >= targetCount) break;
    } catch {
      // Try older archives if one month fails.
    }
  }
  return games
    .sort((a, b) => (b.end_time || 0) - (a.end_time || 0))
    .slice(0, targetCount);
}

function renderChesscomGames() {
  chesscomGamesEl.innerHTML = `<option value="">Choose a recent game</option>`;
  chesscomFetchedGames.forEach((gameItem, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = chesscomGameLabel(gameItem);
    chesscomGamesEl.appendChild(option);
  });
}

function chesscomGameLabel(gameItem) {
  const white = gameItem.white?.username || "White";
  const black = gameItem.black?.username || "Black";
  const player = chesscomPlayerMeta(gameItem);
  const result = player ? `${player.color} ${player.outcome}` : `${gameItem.white?.result || "?"}-${gameItem.black?.result || "?"}`;
  const date = gameItem.end_time ? new Date(gameItem.end_time * 1000).toISOString().slice(0, 10) : "recent";
  return `${date} - ${white} vs ${black} - ${result}`;
}

function loadChesscomGame() {
  const gameItem = chesscomFetchedGames[Number(chesscomGamesEl.value)];
  if (!gameItem?.pgn) return;
  activeReviewGameMeta = chesscomPlayerMeta(gameItem);
  if (activeReviewGameMeta) flipped = activeReviewGameMeta.color === "black";
  reviewPgnInput.value = gameItem.pgn;
  reviewListEl.innerHTML = "";
  reviewSummaryEl.innerHTML = "";
  reviewSnapshots = [];
  activeReviewIndex = -1;
  updateReviewProgress(0, 1);
  updateReviewNavButtons();
  reviewStatusEl.textContent = activeReviewGameMeta
    ? `${activeReviewGameMeta.username} played ${activeReviewGameMeta.color} and ${activeReviewGameMeta.outcome}. Press Analyze PGN.`
    : "Game PGN loaded. Press Analyze PGN.";
  renderBoard();
}

function chesscomPlayerMeta(gameItem) {
  const lookup = chesscomLookupUser.toLowerCase();
  const white = gameItem.white?.username || "";
  const black = gameItem.black?.username || "";
  const isWhite = white.toLowerCase() === lookup;
  const isBlack = black.toLowerCase() === lookup;
  if (!isWhite && !isBlack) return null;
  const color = isWhite ? "white" : "black";
  const player = isWhite ? gameItem.white : gameItem.black;
  const opponent = isWhite ? gameItem.black : gameItem.white;
  return {
    username: player.username || chesscomLookupUser,
    color,
    result: player.result || "?",
    opponent: opponent?.username || "opponent",
    outcome: chesscomOutcome(player.result, opponent?.result)
  };
}

function chesscomOutcome(playerResult, opponentResult) {
  if (playerResult === "win") return "won";
  if (["checkmated", "resigned", "timeout", "abandoned", "lose"].includes(playerResult)) return "lost";
  if (["agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"].includes(playerResult)) return "drew";
  if (opponentResult === "win") return "lost";
  return playerResult || "finished";
}

function showCoachHint() {
  coachMode = true;
  const best = analyzeBestMove(game);
  if (!best) {
    hintEl.textContent = "No legal move available.";
    return;
  }
  lastCoachBest = best;
  hintStep += 1;
  hintSquares = { from: { ...best.move.from }, to: { ...best.move.to } };
  selected = { ...best.move.from };
  legalTargets = [{ r: best.move.to.r, c: best.move.to.c, move: best.move }];
  if (hintStep === 1) {
    hintEl.textContent = `Coach hint: move from ${algebraic(best.move.from.r, best.move.from.c)}.`;
  } else if (hintStep === 2) {
    hintEl.textContent = `Coach hint: ${algebraic(best.move.from.r, best.move.from.c)} to ${algebraic(best.move.to.r, best.move.to.c)}.`;
  } else {
    hintEl.textContent = `Coach best: ${best.san}`;
  }
  renderBoard();
}

function analyzeBestMove(pos) {
  const moves = legalMoves(pos);
  if (!moves.length) return null;
  let best = null;
  for (const move of moves) {
    const score = scoreMoveChoice(pos, move);
    const san = moveToSan(pos, move);
    if (!best || score > best.score) best = { move, san, score };
  }
  return best;
}

function scoreMoveChoice(pos, move) {
  const side = pos.turn;
  const before = evaluatePosition(pos, side);
  const next = cloneGame(pos);
  makeMove(next, move);
  let score = evaluatePosition(next, side) - before;
  const replies = legalMoves(next);
  if (replies.length) {
    let bestReply = -Infinity;
    for (const reply of replies) {
      const afterReply = cloneGame(next);
      makeMove(afterReply, reply);
      bestReply = Math.max(bestReply, evaluatePosition(afterReply, other(side)) - evaluatePosition(next, other(side)));
    }
    score -= bestReply * 0.75;
  }
  if (move.capture) score += pieceValue(move.capture) * 0.08;
  if (move.castle) score += 0.55;
  if (pieceType(move.piece) !== "P" && isBackRank(move.from.r, colorOf(move.piece))) score += 0.18;
  if (move.to.r >= 2 && move.to.r <= 5 && move.to.c >= 2 && move.to.c <= 5) score += 0.08;
  return score;
}

function evaluatePosition(pos, side) {
  let total = 0;
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const piece = pos.board[r][c];
      if (!piece) continue;
      const sign = colorOf(piece) === side ? 1 : -1;
      total += sign * pieceValue(piece);
      if (pieceType(piece) === "N" || pieceType(piece) === "B") {
        if (!isBackRank(r, colorOf(piece))) total += sign * 0.18;
      }
      if (r >= 2 && r <= 5 && c >= 2 && c <= 5) total += sign * 0.06;
    }
  }
  return total;
}

function pieceValue(piece) {
  return { P: 1, N: 3, B: 3.15, R: 5, Q: 9, K: 0 }[pieceType(piece)] || 0;
}

function isBackRank(r, color) {
  return color === "w" ? r === 7 : r === 0;
}

function coachComment(san, best, playedScore) {
  if (!best) return `Played ${san}.`;
  const gap = best.score - playedScore;
  if (normalizeSan(san) === normalizeSan(best.san)) {
    return `Best move: ${san}. Good continuation.`;
  }
  if (gap < 0.25) return `Played ${san}. Also reasonable; coach slightly prefers ${best.san}.`;
  if (gap < 0.8) return `Played ${san}. Inaccuracy: ${best.san} looks more active.`;
  return `Played ${san}. Mistake: best was ${best.san}.`;
}

function disambiguation(pos, move) {
  const same = legalMoves(pos).filter((m) =>
    m !== move &&
    pieceType(m.piece) === pieceType(move.piece) &&
    m.to.r === move.to.r &&
    m.to.c === move.to.c &&
    !(m.from.r === move.from.r && m.from.c === move.from.c)
  );
  if (!same.length) return "";
  const needFile = same.some((m) => m.from.c !== move.from.c);
  const needRank = same.some((m) => m.from.r !== move.from.r);
  const sq = algebraic(move.from.r, move.from.c);
  if (needFile && needRank) return sq;
  if (needFile) return sq[0];
  return sq[1];
}

function status(text, kind) {
  statusEl.textContent = text;
  statusEl.className = `status ${kind || ""}`;
}

function updateUi() {
  renderBoard();
  renderMoves();
  scoreCorrectEl.textContent = score.correct;
  scoreWrongEl.textContent = score.wrong;
  renderStats();
}

function savePracticeSnapshot() {
  if (!coachMode && activeReviewIndex >= 0) return;
  practiceGameSnapshot = cloneGame(game);
  practicePlySnapshot = ply;
}

function renderMoves() {
  moveListEl.innerHTML = "";
  repertoire.forEach((move, index) => {
    const li = document.createElement("li");
    li.textContent = `${Math.floor(index / 2) + 1}${index % 2 ? "..." : "."} ${move}`;
    if (index < ply) li.classList.add("done");
    if (index === ply) li.classList.add("current");
    moveListEl.appendChild(li);
  });
}

function showHint() {
  if (!repertoire[ply]) {
    showCoachHint();
    return;
  }
  const expected = repertoire[ply];
  const move = findMoveBySan(game, expected);
  if (!move) {
    hintEl.textContent = `甇?圾嚗?{expected}`;
    return;
  }

  hintStep += 1;
  hintSquares = { from: { ...move.from }, to: { ...move.to } };
  selected = { ...move.from };
  legalTargets = [{ r: move.to.r, c: move.to.c, move }];

  const from = algebraic(move.from.r, move.from.c);
  const to = algebraic(move.to.r, move.to.c);
  if (hintStep === 1) {
    hintEl.textContent = `Hint: move from ${from}.`;
  } else if (hintStep === 2) {
    hintEl.textContent = `Hint: ${from} to ${to}.`;
  } else {
    hintEl.textContent = `Best move: ${expected}`;
  }
  renderBoard();
}

function undo() {
  const last = history.pop();
  if (!last) return;
  game = cloneGame(last.game);
  ply = last.ply;
  selected = null;
  legalTargets = [];
  clearHint();
  hintEl.textContent = "";
  status("Undone one move.", "");
  updateUi();
  savePracticeSnapshot();
}

function clearHint() {
  hintSquares = { from: null, to: null };
  hintStep = 0;
}

function getLineKey(moves, color) {
  return `${color}:${moves.join(" ")}`;
}

function readMastery() {
  try {
    return JSON.parse(localStorage.getItem("openingLab.mastery") || "{}");
  } catch {
    return {};
  }
}

function writeMastery(mastery) {
  localStorage.setItem("openingLab.mastery", JSON.stringify(mastery));
}

function saveLine(parsed) {
  const lines = JSON.parse(localStorage.getItem("openingLab.lines") || "[]");
  const key = parsed.moves.join(" ");
  if (!lines.some((line) => line.key === key)) {
    lines.push({ key, title: parsed.title || "Untitled", moves: parsed.moves.length, added: Date.now() });
    localStorage.setItem("openingLab.lines", JSON.stringify(lines.slice(-40)));
  }
}

function recordPractice(correct) {
  if (!currentLineKey) return;
  const mastery = readMastery();
  const stats = mastery[currentLineKey] || {
    title: currentLineTitle || "Untitled",
    color: practiceColor,
    moves: repertoire.length,
    seen: 0,
    correct: 0,
    updated: Date.now()
  };
  stats.seen += 1;
  if (correct) stats.correct += 1;
  stats.title = currentLineTitle || stats.title;
  stats.color = practiceColor;
  stats.moves = repertoire.length;
  stats.updated = Date.now();
  mastery[currentLineKey] = stats;
  writeMastery(mastery);
}

function renderStats() {
  const stats = currentLineKey ? readMastery()[currentLineKey] : null;
  statLinesEl.textContent = currentLineKey ? "1" : "0";
  statSeenEl.textContent = stats ? stats.seen : "0";
  statAccuracyEl.textContent = stats && stats.seen ? `${Math.round((stats.correct / stats.seen) * 100)}%` : "0%";
}

function resetMastery() {
  const mastery = readMastery();
  if (currentLineKey) {
    delete mastery[currentLineKey];
    writeMastery(mastery);
  } else {
    localStorage.removeItem("openingLab.mastery");
  }
  score = { correct: 0, wrong: 0 };
  status("Current opening mastery reset.", "");
  updateUi();
}

function populateOpeningPresets() {
  openingPresetEl.innerHTML = "";
  PRESET_OPENINGS.forEach((opening, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = opening.name;
    openingPresetEl.appendChild(option);
  });
}

function loadPreset(index) {
  const opening = PRESET_OPENINGS[index];
  if (!opening) return;
  pgnInput.value = opening.pgn;
  practiceColorEl.value = opening.color;
  setupSummaryEl.textContent = opening.name;
  loadPgn();
}

document.querySelector("#loadBtn").addEventListener("click", loadPgn);
document.querySelector("#loadSampleBtn").addEventListener("click", () => {
  pgnInput.value = SAMPLE_PGN;
  loadPgn();
});
openingPresetEl.addEventListener("change", () => loadPreset(Number(openingPresetEl.value)));
document.querySelector("#newRepBtn").addEventListener("click", resetPractice);
document.querySelector("#hintBtn").addEventListener("click", showHint);
document.querySelector("#undoBtn").addEventListener("click", undo);
document.querySelector("#resetMasteryBtn").addEventListener("click", resetMastery);
reviewBtn.addEventListener("click", runGameReview);
stopReviewBtn.addEventListener("click", stopReviewAnalysis);
rewindReviewBtn.addEventListener("click", rewindReview);
prevReviewBtn.addEventListener("click", () => stepReview(-1));
nextReviewBtn.addEventListener("click", () => stepReview(1));
bestReviewBtn.addEventListener("click", showBestMove);
showReviewBtn.addEventListener("click", showPunishLine);
backReviewBtn.addEventListener("click", backToReviewMove);
practiceModeBtn.addEventListener("click", () => setMode("practice"));
reviewModeBtn.addEventListener("click", () => setMode("review"));
fetchChesscomBtn.addEventListener("click", fetchChesscomGames);
chesscomGamesEl.addEventListener("change", loadChesscomGame);
document.querySelector("#flipBtn").addEventListener("click", () => {
  flipped = !flipped;
  renderBoard();
});

populateOpeningPresets();
pgnInput.value = PRESET_OPENINGS[0].pgn;
practiceColorEl.value = PRESET_OPENINGS[0].color;
updateUi();
