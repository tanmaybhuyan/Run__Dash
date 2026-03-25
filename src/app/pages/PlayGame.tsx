import { useEffect, useMemo, useState } from 'react';
import { useLocation, useParams, Link } from 'react-router';
import { ArrowLeft, Brain, Calculator, Globe, BookOpen, Puzzle, Music2, Palette, Trophy } from 'lucide-react';
import { RhythmReactorGameSimple } from '../components/games/RhythmReactorGameSimple';
import { WordWarriorGameSimple } from '../components/games/WordWarriorGameSimple';
import { WorldExplorerGame } from '../components/games/WorldExplorerGameWorking';

type Question = {
  prompt: string;
  choices: string[];
  answer: string;
};

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

// ---------- REAL GAME: Logic Legends (memory path on 3x3 grid) ----------

function LogicLegendsGame({ sessionId }: { sessionId: string | null }) {
  const [level, setLevel] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [showIndex, setShowIndex] = useState<number>(-1);
  const [phase, setPhase] = useState<'show' | 'input' | 'result'>('show');
  const [input, setInput] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState<string>('Watch the highlighted tiles, then repeat.');

  // generate a random sequence for current level
  useEffect(() => {
    const length = Math.min(3 + level, 8);
    const seq: number[] = [];
    for (let i = 0; i < length; i++) {
      seq.push(Math.floor(Math.random() * 9));
    }
    setSequence(seq);
    setInput([]);
    setPhase('show');
    setShowIndex(-1);
  }, [level]);

  // play back sequence
  useEffect(() => {
    if (phase !== 'show' || sequence.length === 0) return;
    setMessage('Memorize the pattern...');
    let i = 0;
    setShowIndex(sequence[0]);
    const interval = setInterval(() => {
      i += 1;
      if (i >= sequence.length) {
        clearInterval(interval);
        setShowIndex(-1);
        setPhase('input');
        setMessage('Now tap the tiles in the same order!');
        return;
      }
      setShowIndex(sequence[i]);
    }, 800);
    return () => clearInterval(interval);
  }, [phase, sequence]);

  const handleTileClick = (index: number) => {
    if (phase !== 'input') return;
    const next = [...input, index];
    setInput(next);
    const correctSoFar = sequence.slice(0, next.length).every((v, i) => v === next[i]);
    if (!correctSoFar) {
      setPhase('result');
      setMessage('Wrong tile! Pattern resets to level 1.');
      setLevel(1);
      return;
    }
    if (next.length === sequence.length) {
      const gained = 20 + level * 10;
      setScore((s) => s + gained);
      setPhase('result');
      setMessage(`Great memory! +${gained} points. Click "Next Pattern" for a harder level.`);
      setLevel((l) => l + 1);
    }
  };

  const tiles = Array.from({ length: 9 }, (_, i) => i);

  return (
    <div className="bg-slate-950/80 border border-cyan-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
            <Puzzle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1
              className="text-2xl md:text-3xl font-black text-white"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Logic Legends – Memory Grid
            </h1>
            {sessionId && (
              <p className="text-xs text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Session: {sessionId}
              </p>
            )}
          </div>
        </div>
        <div className="text-right">
          <p
            className="text-sm font-bold text-emerald-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Score: {score}
          </p>
          <p
            className="text-xs text-gray-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Level {level}
          </p>
        </div>
      </div>

      <p
        className="text-sm text-gray-200 mb-4"
        style={{ fontFamily: 'Rajdhani, sans-serif' }}
      >
        {message}
      </p>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {tiles.map((idx) => {
          const isActive = showIndex === idx;
          const isPressed = input.includes(idx) && phase === 'input';
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleTileClick(idx)}
              className={`aspect-square rounded-2xl border-2 transition-all ${
                isActive
                  ? 'border-cyan-400 bg-cyan-500/40 shadow-lg shadow-cyan-400/60'
                  : isPressed
                  ? 'border-purple-400 bg-purple-500/30'
                  : 'border-slate-700 bg-slate-900 hover:border-cyan-400/60 hover:bg-slate-900'
              }`}
            />
          );
        })}
      </div>

      {phase === 'result' && (
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              // restarting just bumps level already adjusted in effect dependency
              setPhase('show');
              setInput([]);
            }}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-sm font-bold text-white hover:shadow-lg hover:shadow-cyan-500/40"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Next Pattern
          </button>
        </div>
      )}
    </div>
  );
}

// ---------- REAL GAME: Number Rush (timed math runner with track) ----------

function NumberRushGame({ sessionId }: { sessionId: string | null }) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [level, setLevel] = useState(1);
  const [distance, setDistance] = useState(0);
  const [problem, setProblem] = useState<{ a: number; b: number; op: '+' | '-' | 'x'; answer: number } | null>(null);
  const [answerInput, setAnswerInput] = useState('');
  const [message, setMessage] = useState<string>('Type the answer and press Enter.');

  // countdown timer
  useEffect(() => {
    if (!running || timeLeft <= 0) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
      setDistance((d) => d + 3 + level); // car keeps moving forward
    }, 1000);
    return () => clearInterval(id);
  }, [running, timeLeft, level]);

  // generate new problem, difficulty based on level
  const generateProblem = () => {
    const maxBase = 10 + level * 5;
    const ops: Array<'+' | '-' | 'x'> =
      level < 3 ? ['+', '-'] : level < 5 ? ['+', '-', 'x'] : ['+', '-', 'x'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a = Math.floor(Math.random() * maxBase) + 1;
    let b = Math.floor(Math.random() * maxBase) + 1;
    if (op === '-' && b > a) {
      [a, b] = [b, a];
    }
    if (op === 'x') {
      a = Math.floor(Math.random() * (6 + level)) + 2;
      b = Math.floor(Math.random() * (6 + level)) + 2;
    }
    const answer = op === '+'
      ? a + b
      : op === '-'
      ? a - b
      : a * b;
    setProblem({ a, b, op, answer });
  };

  useEffect(() => {
    generateProblem();
  }, [level]);

  const submitAnswer = () => {
    if (!problem || !running || timeLeft <= 0) return;
    const num = Number(answerInput.trim());
    if (Number.isNaN(num)) return;
    if (num === problem.answer) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      const gained = 10 + newStreak * 2;
      setScore((s) => s + gained);
      setMessage(`Perfect! +${gained} (streak x${newStreak})`);
      setTimeLeft((t) => Math.min(t + 3, 90));
      setDistance((d) => d + 10 + level * 2);
      setAnswerInput('');
      if (score + gained >= level * 80) {
        setLevel((l) => l + 1);
      }
      generateProblem();
    } else {
      setMessage('Oops, that slows you down. Streak reset.');
      setStreak(0);
      setAnswerInput('');
      setDistance((d) => Math.max(0, d - 5));
      generateProblem();
    }
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      submitAnswer();
    }
  };

  const timeProgress = `${(timeLeft / 60) * 100}%`;
  const carOffset = `${Math.min(90, distance % 120)}%`;

  return (
    <div className="bg-slate-950/80 border border-blue-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2
              className="text-2xl md:text-3xl font-black text-white"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Number Rush – Neon Highway
            </h2>
            {sessionId && (
              <p className="text-xs text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Session: {sessionId}
              </p>
            )}
          </div>
        </div>
        <div className="text-right">
          <p
            className="text-sm font-bold text-emerald-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Score: {score}
          </p>
          <p
            className="text-xs text-gray-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Level {level} • Streak x{streak}
          </p>
        </div>
      </div>

      {/* Time bar */}
      <div className="mb-3">
        <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-2 bg-gradient-to-r from-green-400 via-yellow-300 to-red-500 transition-all"
            style={{ width: timeProgress }}
          />
        </div>
        <p
          className="mt-1 text-xs text-gray-300"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          Time left: {timeLeft}s • Distance: {distance}m
        </p>
      </div>

      {/* Neon track with moving car */}
      <div className="relative mb-5 h-16 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-blue-500/40 overflow-hidden">
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),transparent_70%)]" />
        <div
          className="absolute bottom-2 w-16 h-8 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 shadow-lg shadow-cyan-500/50 flex items-center justify-center text-[10px] font-bold text-slate-950 transition-all"
          style={{ left: carOffset, fontFamily: 'Rajdhani, sans-serif' }}
        >
          RUSH
        </div>
      </div>

      {problem && (
        <div className="mb-4">
          <p
            className="text-xl md:text-2xl font-black text-white mb-3"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            {problem.a} {problem.op} {problem.b} = ?
          </p>
          <div className="flex gap-3 items-center">
            <input
              type="number"
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={!running}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-blue-400/40 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="button"
              onClick={submitAnswer}
              disabled={!running}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 text-white font-bold text-sm hover:shadow-lg hover:shadow-blue-500/40 disabled:opacity-50"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Submit
            </button>
          </div>
        </div>
      )}

      <p
        className="text-sm text-gray-200"
        style={{ fontFamily: 'Rajdhani, sans-serif' }}
      >
        {timeLeft > 0 ? message : 'Time up! Refresh the page or go back to start a new run.'}
      </p>
    </div>
  );
}

// ---------- REAL GAME: Color Chaos (fast color target clicking) ----------

const COLOR_POOL = ['cyan', 'purple', 'pink', 'emerald'] as const;
type ColorName = (typeof COLOR_POOL)[number];

function randomColor(): ColorName {
  return COLOR_POOL[Math.floor(Math.random() * COLOR_POOL.length)];
}

function ColorChaosGame({ sessionId }: { sessionId: string | null }) {
  const [tiles, setTiles] = useState<ColorName[]>(() =>
    Array.from({ length: 24 }, () => randomColor()),
  );
  const [target, setTarget] = useState<ColorName>('cyan');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [running, setRunning] = useState(true);
  const [hits, setHits] = useState(0);

  useEffect(() => {
    if (!running || timeLeft <= 0) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, timeLeft]);

  const changeTarget = () => {
    const otherColors = COLOR_POOL.filter((c) => c !== target);
    setTarget(otherColors[Math.floor(Math.random() * otherColors.length)]);
  };

  const handleTileClick = (idx: number) => {
    if (!running) return;
    const color = tiles[idx];
    if (color === target) {
      setScore((s) => s + 5);
      setHits((h) => {
        const next = h + 1;
        if (next % 5 === 0) {
          changeTarget();
        }
        return next;
      });
      setTiles((prev) => {
        const next = [...prev];
        next[idx] = randomColor();
        return next;
      });
    } else {
      setScore((s) => Math.max(0, s - 2));
    }
  };

  const colorClass = (c: ColorName) => {
    switch (c) {
      case 'cyan':
        return 'from-cyan-400 to-blue-500';
      case 'purple':
        return 'from-purple-500 to-indigo-500';
      case 'pink':
        return 'from-pink-500 to-rose-500';
      case 'emerald':
        return 'from-emerald-400 to-lime-400';
    }
  };

  const targetLabel: Record<ColorName, string> = {
    cyan: 'CYAN',
    purple: 'PURPLE',
    pink: 'PINK',
    emerald: 'EMERALD GREEN',
  };

  return (
    <div className="bg-slate-950/80 border border-pink-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Palette className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2
              className="text-2xl md:text-3xl font-black text-white"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Color Chaos – Target Rush
            </h2>
            {sessionId && (
              <p className="text-xs text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Session: {sessionId}
              </p>
            )}
          </div>
        </div>
        <div className="text-right">
          <p
            className="text-sm font-bold text-emerald-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Score: {score}
          </p>
          <p
            className="text-xs text-gray-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Time: {timeLeft}s
          </p>
        </div>
      </div>

      <p
        className="text-sm text-gray-200 mb-3"
        style={{ fontFamily: 'Rajdhani, sans-serif' }}
      >
        Tap tiles that match the target color. Wrong taps cost points. Target changes every 5 hits.
      </p>

      <div className="mb-4 flex items-center gap-3">
        <span
          className="text-xs text-gray-300"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          Target:
        </span>
        <div className={`px-4 py-1 rounded-full bg-gradient-to-r ${colorClass(target)} text-xs font-bold text-white`}>
          {targetLabel[target]}
        </div>
      </div>

      <div className="grid grid-cols-6 gap-3">
        {tiles.map((c, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleTileClick(idx)}
            className={`aspect-square rounded-2xl border-2 border-slate-800 bg-gradient-to-br ${colorClass(
              c,
            )} hover:scale-105 transition-transform`}
          />
        ))}
      </div>

      {!running && (
        <p
          className="mt-4 text-sm text-emerald-300"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          Time up! Final score: {score}. Refresh to play again.
        </p>
      )}
    </div>
  );
}

// ---------- REAL GAME: Memory Maze (card matching with levels & timer) ----------

type MemoryCard = {
  id: number;
  icon: string;
  matched: boolean;
};

const MEMORY_ICONS = ['♻️', '🌱', '🌎', '🚗', '🚆', '🪴', '☀️', '💧', '🌈', '⭐'] as const;

function buildDeck(pairCount: number): MemoryCard[] {
  const base = MEMORY_ICONS.slice(0, pairCount);
  const doubled = [...base, ...base];
  const shuffled = doubled
    .map((icon) => ({ icon, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((item, idx) => ({ id: idx, icon: item.icon, matched: false }));
  return shuffled;
}

function MemoryMazeGame({ sessionId }: { sessionId: string | null }) {
  const [level, setLevel] = useState(1);
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildDeck(4));
  const [firstIdx, setFirstIdx] = useState<number | null>(null);
  const [secondIdx, setSecondIdx] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timeLeft, finished]);

  const resetLevel = (nextLevel: number) => {
    const pairs = Math.min(4 + nextLevel, MEMORY_ICONS.length);
    setDeck(buildDeck(pairs));
    setFirstIdx(null);
    setSecondIdx(null);
    setLocked(false);
  };

  const handleCardClick = (idx: number) => {
    if (locked || finished) return;
    if (deck[idx].matched) return;
    if (firstIdx === idx) return;

    if (firstIdx === null) {
      setFirstIdx(idx);
      return;
    }

    setSecondIdx(idx);
    setLocked(true);

    const first = deck[firstIdx];
    const second = deck[idx];

    if (first.icon === second.icon) {
      const updated = deck.map((card, i) =>
        i === firstIdx || i === idx ? { ...card, matched: true } : card,
      );
      setDeck(updated);
      setScore((s) => s + 20);
      setTimeout(() => {
        setFirstIdx(null);
        setSecondIdx(null);
        setLocked(false);
        const allMatched = updated.every((c) => c.matched);
        if (allMatched) {
          const nextLevel = level + 1;
          setLevel(nextLevel);
          setTimeLeft((t) => Math.min(t + 20, 180));
          resetLevel(nextLevel);
        }
      }, 400);
    } else {
      setScore((s) => Math.max(0, s - 5));
      setTimeout(() => {
        setFirstIdx(null);
        setSecondIdx(null);
        setLocked(false);
      }, 600);
    }
  };

  const gridCols =
    deck.length <= 8 ? 'grid-cols-4' : deck.length <= 16 ? 'grid-cols-4' : 'grid-cols-5';

  const progress = `${(timeLeft / 90) * 100}%`;

  return (
    <div className="bg-slate-950/80 border border-cyan-400/50 rounded-3xl p-6 md:p-8 shadow-[0_25px_80px_rgba(34,211,238,0.4)]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shadow-lg shadow-cyan-500/60">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2
              className="text-2xl md:text-3xl font-black text-white"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Memory Maze – Card Match
            </h2>
            {sessionId && (
              <p className="text-xs text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Session: {sessionId}
              </p>
            )}
          </div>
        </div>
        <div className="text-right">
          <p
            className="text-sm font-bold text-emerald-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Score: {score}
          </p>
          <p
            className="text-xs text-gray-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Level {level} • Time {timeLeft}s
          </p>
        </div>
      </div>

      <p
        className="text-sm text-gray-200 mb-3"
        style={{ fontFamily: 'Rajdhani, sans-serif' }}
      >
        Flip cards to find matching pairs. Clear the board to level up before time runs out.
      </p>

      <div className="mb-4 h-2 w-full rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-2 bg-gradient-to-r from-emerald-400 via-yellow-300 to-red-500 transition-all"
          style={{ width: progress }}
        />
      </div>

      <div className={`grid ${gridCols} gap-3 mb-4`}>
        {deck.map((card, idx) => {
          const isFlipped = card.matched || idx === firstIdx || idx === secondIdx;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(idx)}
              disabled={card.matched || locked || finished}
              className={`relative aspect-square rounded-2xl border-2 transition-transform transform-gpu ${
                isFlipped
                  ? 'border-cyan-400 bg-slate-900'
                  : 'border-slate-700 bg-slate-900/60 hover:border-cyan-400/60'
              } ${card.matched ? 'scale-95 opacity-80' : 'hover:-translate-y-0.5'}`}
            >
              <span
                className={`absolute inset-0 flex items-center justify-center text-2xl md:text-3xl transition-opacity ${
                  isFlipped ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {card.icon}
              </span>
              {!isFlipped && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950">
                  <div className="absolute inset-0 rounded-2xl border border-cyan-500/40" />
                  <div className="absolute inset-1 rounded-2xl bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.35),transparent_55%)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-[10px] md:text-xs font-black tracking-[0.25em] text-cyan-300"
                      style={{ fontFamily: 'Orbitron, sans-serif' }}
                    >
                      CARDS
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {finished && (
        <div className="flex items-center gap-3 mt-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-slate-950" />
          </div>
          <p
            className="text-sm text-emerald-300"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Time&rsquo;s up! Final score: {score}. Refresh to start a new run.
          </p>
        </div>
      )}
    </div>
  );
}

// ---------- SIMPLE QUIZ GAME (fallback for remaining titles) ----------

const quizQuestionsByGame: Record<string, Question[]> = {
  'number-rush': [
    {
      prompt: '12 + 15 = ?',
      choices: ['25', '26', '27', '28'],
      answer: '27',
    },
    {
      prompt: '45 ÷ 5 = ?',
      choices: ['7', '8', '9', '10'],
      answer: '9',
    },
  ],
};

function QuizGame({ gameId, sessionId }: { gameId: string; sessionId: string | null }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const questions: Question[] = useMemo(() => {
    if (quizQuestionsByGame[gameId]) return quizQuestionsByGame[gameId];
    return [
      {
        prompt: 'Playing eco-themed games can help you:',
        choices: [
          'Understand environmental issues better',
          'Practice quick decision-making',
          'Improve pattern recognition',
          'All of the above',
        ],
        answer: 'All of the above',
      },
    ];
  }, [gameId]);

  const current = questions[currentIndex];

  useEffect(() => {
    setCurrentIndex(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
  }, [gameId, sessionId]);

  const handleChoice = (choice: string) => {
    if (finished) return;
    setSelected(choice);
    if (choice === current.answer) {
      setScore((prev) => prev + 10);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="bg-slate-950/80 border border-cyan-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <p
          className="text-sm text-gray-300"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          Question {currentIndex + 1} of {questions.length}
        </p>
        <p
          className="text-sm font-bold text-emerald-300"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          Score: {score}
        </p>
      </div>

      <div className="mb-6">
        <p
          className="text-lg text-white mb-4"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          {current.prompt}
        </p>
        <div className="space-y-3">
          {current.choices.map((choice) => {
            const isSelected = selected === choice;
            const isCorrect = finished || selected ? choice === current.answer : false;
            return (
              <button
                key={choice}
                type="button"
                onClick={() => handleChoice(choice)}
                disabled={finished}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                  isSelected
                    ? 'border-cyan-400 bg-cyan-500/20'
                    : 'border-slate-700 bg-slate-900/60 hover:border-cyan-400/60 hover:bg-slate-900'
                } ${
                  isCorrect && selected
                    ? 'border-emerald-400 bg-emerald-500/20'
                    : ''
                }`}
                style={{ fontFamily: 'Rajdhani, sans-serif', color: '#E5E7EB' }}
              >
                {choice}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        {!finished ? (
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 text-sm font-bold text-white hover:shadow-lg hover:shadow-cyan-500/40"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            {currentIndex + 1 === questions.length ? 'Finish' : 'Next'}
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-slate-950" />
            </div>
            <p
              className="text-sm text-emerald-300"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Challenge complete! Final score: {score}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Wrapper selecting correct game ----------

export default function PlayGame() {
  const { gameId } = useParams();
  const query = useQuery();
  const sessionId = query.get('sessionId');

  const titleMap: Record<string, string> = {
    'memory-maze': 'Memory Maze',
    'number-rush': 'Number Rush',
    'world-explorer': 'World Explorer',
    'word-warrior': 'Word Warrior',
    'logic-legends': 'Logic Legends',
    'rhythm-reactor': 'Rhythm Reactor',
    'color-chaos': 'Color Chaos',
  };

  const iconMap: Record<string, React.ComponentType<any>> = {
    'memory-maze': Brain,
    'number-rush': Calculator,
    'world-explorer': Globe,
    'word-warrior': BookOpen,
    'logic-legends': Puzzle,
    'rhythm-reactor': Music2,
    'color-chaos': Palette,
  };

  const activeId = gameId || 'logic-legends';
  const title = titleMap[activeId] || 'Game';
  const Icon = iconMap[activeId] || Brain;

  const isLogicLegends = activeId === 'logic-legends';
  const isNumberRush = activeId === 'number-rush';
  const isColorChaos = activeId === 'color-chaos';
  const isMemoryMaze = activeId === 'memory-maze';
  const isRhythmReactor = activeId === 'rhythm-reactor';
  const isWordWarrior = activeId === 'word-warrior';
  const isWorldExplorer = activeId === 'world-explorer';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <Link
          to="/games"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-cyan-400 mb-6 text-sm font-bold"
          style={{ fontFamily: 'Rajdhani, sans-serif' }}
        >
          <ArrowLeft className="w-4 h-4" />
          BACK TO GAMES
        </Link>

        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1
              className="text-2xl md:text-3xl font-black text-white"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              {title} – {isLogicLegends ? 'Memory Grid' : 'Quick Challenge'}
            </h1>
            {sessionId && (
              <p
                className="text-xs text-cyan-300"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Session: {sessionId}
              </p>
            )}
          </div>
        </div>

        {isLogicLegends ? (
          <LogicLegendsGame sessionId={sessionId} />
        ) : isNumberRush ? (
          <NumberRushGame sessionId={sessionId} />
        ) : isColorChaos ? (
          <ColorChaosGame sessionId={sessionId} />
        ) : isMemoryMaze ? (
          <MemoryMazeGame sessionId={sessionId} />
        ) : isRhythmReactor ? (
          <RhythmReactorGameSimple sessionId={sessionId} />
        ) : isWordWarrior ? (
          <WordWarriorGameSimple sessionId={sessionId} />
        ) : isWorldExplorer ? (
          <WorldExplorerGame sessionId={sessionId} />
        ) : (
          <QuizGame gameId={activeId} sessionId={sessionId} />
        )}
      </div>
    </div>
  );
}

