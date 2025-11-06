import "cubing/twisty";
import { Alg } from "cubing/alg";
import { randomScrambleForEvent } from "cubing/scramble";
import cubejs from "cubejs";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function init() {
  await customElements.whenDefined("twisty-player");

  const player = document.getElementById("player");
  const movesEl = document.getElementById("moves");
  const btnScramble = document.getElementById("btn-scramble");
  const btnReset = document.getElementById("btn-reset");
  const btnSolve = document.getElementById("btn-solve");
  const btnPlay = document.getElementById("btn-play");
  const btnClearSolution = document.getElementById("btn-clear-solution");
  const historyEl = document.getElementById("history");
  const solutionEl = document.getElementById("solution");

  let historyStr = "";
  let solutionStr = "";
  let playing = false;
  let moveQueue = Promise.resolve();

  const MOVE_LIST = [
    "R", "R'", "R2",
    "U", "U'", "U2",
    "F", "F'", "F2",
    "L", "L'", "L2",
    "D", "D'", "D2",
    "B", "B'", "B2",
  ];

  function createMoveButtons() {
    for (const m of MOVE_LIST) {
      const btn = document.createElement("button");
      btn.textContent = m;
      btn.addEventListener("click", () => {
        enqueueMoves([m], { animate: true, stepDelay: 260 }).catch(console.error);
      });
      movesEl.appendChild(btn);
    }
  }

  function setHistoryText() {
    const text = historyStr.trim();
    historyEl.value = text || "(空)";
  }

  function setSolutionText() {
    solutionEl.value = solutionStr || "(尚未求解)";
    const hasSolution = Boolean(solutionStr);
    btnPlay.disabled = !hasSolution;
    btnClearSolution.disabled = !hasSolution;
  }

  async function performMoves(moves, { animate = true, stepDelay = 260, clearSolutionBefore = true } = {}) {
    const sequence = moves.filter(Boolean);
    if (!sequence.length) {
      if (clearSolutionBefore && solutionStr) {
        solutionStr = "";
        setSolutionText();
      }
      return;
    }

    if (clearSolutionBefore && solutionStr) {
      solutionStr = "";
      setSolutionText();
    }

    for (const move of sequence) {
      historyStr = historyStr ? `${historyStr} ${move}` : move;
      setHistoryText();
      await Promise.resolve(
        player.experimentalAddMove(move, { cancel: false })
      );
      if (animate) {
        player.play({ untilBoundary: "move", autoSkipToOtherEndIfStartingAtBoundary: false });
        const delay = move.includes("2") ? stepDelay * 1.5 : stepDelay;
        if (delay > 0) await wait(delay);
        player.pause();
      }
      if (animate) {
        player.timestamp = "end";
      }
    }

    if (!animate) {
      player.timestamp = "end";
    }
  }

  function enqueueMoves(moves, options) {
    const execution = moveQueue.then(() => performMoves(moves, options));
    moveQueue = execution.catch((err) => {
      console.error(err);
      return undefined;
    });
    return execution;
  }

  async function scramble() {
    btnScramble.disabled = true;
    btnReset.disabled = true;
    await moveQueue;
    historyStr = "";
    solutionStr = "";
    setHistoryText();
    setSolutionText();
    player.alg = new Alg("");
    player.timestamp = "end";
    const scrambleAlg = (await randomScrambleForEvent("333")).toString().trim();
    const moves = scrambleAlg ? scrambleAlg.split(/\s+/) : [];
    try {
      await enqueueMoves(moves, { animate: true, stepDelay: 180 });
    } finally {
      btnScramble.disabled = false;
      btnReset.disabled = false;
    }
  }

  async function resetCube() {
    btnReset.disabled = true;
    await moveQueue;
    historyStr = "";
    solutionStr = "";
    setHistoryText();
    setSolutionText();
    player.alg = new Alg("");
    player.timestamp = "end";
    btnReset.disabled = false;
    player.focus();
  }

  let solverInited = false;
  async function ensureSolver() {
    if (!solverInited) {
      cubejs.initSolver();
      solverInited = true;
    }
  }

  async function solve() {
    try {
      btnSolve.disabled = true;
      await moveQueue;
      const scrambleStr = historyStr.trim();
      if (!scrambleStr) {
        solutionStr = "";
      } else {
        await ensureSolver();
        const c = new cubejs();
        c.move(scrambleStr);
        solutionStr = c.solve();
      }
      setSolutionText();
    } catch (err) {
      console.error(err);
      solutionStr = `求解失败：${err?.message || err}`;
      setSolutionText();
    } finally {
      btnSolve.disabled = false;
    }
  }

  async function playSolution() {
    if (!solutionStr || playing) return;
    playing = true;
    btnPlay.disabled = true;
    try {
      const moves = solutionStr.split(/\s+/).filter(Boolean);
      await enqueueMoves(moves, { animate: true, stepDelay: 3600, clearSolutionBefore: false });
    } finally {
      playing = false;
      btnPlay.disabled = !solutionStr;
    }
  }

  function clearSolution() {
    solutionStr = "";
    setSolutionText();
  }

  createMoveButtons();
  setHistoryText();
  setSolutionText();

  btnScramble.addEventListener("click", () => {
    void scramble();
  });
  btnReset.addEventListener("click", () => {
    void resetCube();
  });
  btnSolve.addEventListener("click", () => {
    void solve();
  });
  btnPlay.addEventListener("click", () => {
    void playSolution();
  });
  btnClearSolution.addEventListener("click", clearSolution);

  player.setAttribute("control-panel", "full");
  player.tempoScale = 0.25;

  void scramble();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  void init();
}
