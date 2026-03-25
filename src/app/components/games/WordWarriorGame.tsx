import { useState, useEffect, useCallback } from 'react';
import { BookOpen, Lightbulb, CheckCircle, XCircle, Trophy, Clock, Volume2, VolumeX, Zap, Brain, Target } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface WordChallenge {
  id: number;
  difficulty: string;
  category: string;
  definition: string;
  options: string[];
  hints: string[];
  correctAnswer?: string;
}

interface AnswerResult {
  correct: boolean;
  score: number;
  correctAnswer: string;
  definition: string;
  message: string;
}

export function WordWarriorGame({ sessionId }: { sessionId: string | null }) {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState<WordChallenge[]>([]);
  const [currentChallenge, setCurrentChallenge] = useState<WordChallenge | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [gameSessionId, setGameSessionId] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [startTime, setStartTime] = useState<number>(0);
  
  // Enhanced interactive states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [visualEffects, setVisualEffects] = useState(true);
  const [hoveredOption, setHoveredOption] = useState<number | null>(null);
  const [shakeEffect, setShakeEffect] = useState(false);
  const [celebrationEffect, setCelebrationEffect] = useState(false);
  const [letterReveal, setLetterReveal] = useState<string[]>([]);
  const [progressFill, setProgressFill] = useState(0);
  const [wordParticles, setWordParticles] = useState<Array<{id: number, letter: string, x: number, y: number}>>([]);

  // Interactive effects functions
  const playSound = useCallback((frequency: number, duration: number, type: 'correct' | 'wrong' | 'hint' | 'complete' = 'correct') => {
    if (!soundEnabled) return;
    
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch (type) {
      case 'correct':
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        break;
      case 'wrong':
        oscillator.frequency.value = 200;
        oscillator.type = 'sawtooth';
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        break;
      case 'hint':
        oscillator.frequency.value = 600;
        oscillator.type = 'triangle';
        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
        break;
      case 'complete':
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.4, audioContext.currentTime);
        break;
    }
    
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
  }, [soundEnabled]);

  const createWordParticles = useCallback((word: string) => {
    if (!visualEffects) return;
    
    const particles = word.split('').map((letter, index) => ({
      id: Date.now() + index,
      letter,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight
    }));
    
    setWordParticles(particles);
    
    setTimeout(() => {
      setWordParticles([]);
    }, 2000);
  }, [visualEffects]);

  const triggerCelebration = useCallback(() => {
    if (!visualEffects) return;
    
    setCelebrationEffect(true);
    setTimeout(() => setCelebrationEffect(false), 1000);
  }, [visualEffects]);

  const triggerShake = useCallback(() => {
    if (!visualEffects) return;
    
    setShakeEffect(true);
    setTimeout(() => setShakeEffect(false), 500);
  }, [visualEffects]);

  // Load challenges from backend
  useEffect(() => {
    fetchChallenges();
  }, [difficulty]);

  const fetchChallenges = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/word-warrior/challenges?difficulty=${difficulty}`);
      const data = await response.json();
      setChallenges(data);
    } catch (error) {
      console.error('Failed to fetch challenges:', error);
    }
  };

  // Create game session
  useEffect(() => {
    if (user && !gameSessionId) {
      createGameSession();
    }
  }, [user]);

  const createGameSession = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gameType: 'word-warrior',
          userId: user?.id || 'guest',
          difficulty
        })
      });
      const data = await response.json();
      setGameSessionId(data.sessionId);
    } catch (error) {
      console.error('Failed to create session:', error);
    }
  };

  // Timer
  useEffect(() => {
    if (isTimerActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isTimerActive) {
      handleSubmitAnswer();
    }
  }, [isTimerActive, timeLeft]);

  const startChallenge = (challenge: WordChallenge) => {
    setCurrentChallenge(challenge);
    setSelectedAnswer('');
    setResult(null);
    setShowHint(false);
    setHintIndex(0);
    setTimeLeft(30);
    setIsTimerActive(true);
    setStartTime(Date.now());
    setLetterReveal([]);
    setProgressFill(0);
  };

  const handleHint = () => {
    if (currentChallenge && hintIndex < currentChallenge.hints.length) {
      setShowHint(true);
      setHintIndex(prev => prev + 1);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!currentChallenge || !gameSessionId || !selectedAnswer.trim()) return;

    setIsTimerActive(false);
    setLoading(true);

    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    const hintsUsed = hintIndex;

    try {
      const response = await fetch('http://localhost:4000/api/word-warrior/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: gameSessionId,
          challengeId: currentChallenge.id,
          userAnswer: selectedAnswer.trim(),
          timeTaken,
          hintsUsed
        })
      });
      const answerResult: AnswerResult = await response.json();
      setResult(answerResult);
      setScore(prev => prev + answerResult.score);

      if (answerResult.correct) {
        setStreak(prev => {
          const newStreak = prev + 1;
          setMaxStreak(max => Math.max(max, newStreak));
          return newStreak;
        });
        
        // Celebration effects
        createWordParticles(answerResult.correctAnswer);
        triggerCelebration();
        playSound(600, 0.3, 'correct');
      } else {
        setStreak(0);
        triggerShake();
        playSound(200, 0.3, 'wrong');
      }

      setQuestionsAnswered(prev => prev + 1);

      // Update session score
      await fetch(`http://localhost:4000/api/sessions/${gameSessionId}/score`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score: score + answerResult.score,
          data: { 
            lastChallenge: currentChallenge.id, 
            correct: answerResult.correct,
            streak: answerResult.correct ? streak + 1 : 0
          }
        })
      });
    } catch (error) {
      console.error('Failed to submit answer:', error);
    }
    setLoading(false);
  };

  const nextChallenge = () => {
    const remainingChallenges = challenges.filter(c => c.id !== currentChallenge?.id);
    if (remainingChallenges.length > 0) {
      const nextChallenge = remainingChallenges[Math.floor(Math.random() * remainingChallenges.length)];
      startChallenge(nextChallenge);
    }
  };

  const resetGame = () => {
    setCurrentChallenge(null);
    setSelectedAnswer('');
    setResult(null);
    setScore(0);
    setStreak(0);
    setQuestionsAnswered(0);
    setIsTimerActive(false);
    setTimeLeft(30);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'from-green-400 to-emerald-500';
      case 'medium': return 'from-yellow-400 to-orange-500';
      case 'hard': return 'from-red-400 to-pink-500';
      default: return 'from-blue-400 to-purple-500';
    }
  };

  return (
    <div className="bg-slate-950/80 border border-pink-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
      {/* Interactive Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg transition-all ${soundEnabled ? 'bg-green-400/20 text-green-400' : 'bg-red-400/20 text-red-400'}`}
                title="Toggle Sound"
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setVisualEffects(!visualEffects)}
                className={`p-2 rounded-lg transition-all ${visualEffects ? 'bg-purple-400/20 text-purple-400' : 'bg-gray-400/20 text-gray-400'}`}
                title="Toggle Visual Effects"
              >
                <Zap className="w-5 h-5" />
              </button>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-emerald-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Score: {score}
              </p>
              <p className="text-xs text-gray-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Streak: {streak}x • Max: {maxStreak}x
              </p>
            </div>
          </div>

          {/* Streak Indicator */}
          {streak > 0 && (
            <div className="mb-4 text-center">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all ${
                streak >= 10 ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-110' :
                streak >= 5 ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white scale-105' :
                'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
              }`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                <Brain className="w-4 h-4" />
                STREAK x{streak}
              </div>
            </div>
          )}

      {/* Difficulty Selector */}
      <div className="mb-6 flex gap-2">
        {(['easy', 'medium', 'hard'] as const).map(level => (
          <button
            key={level}
            onClick={() => {
              setDifficulty(level);
              resetGame();
            }}
            className={`px-4 py-2 rounded-full font-semibold transition-all ${
              difficulty === level
                ? 'bg-gradient-to-r text-white ' + getDifficultyColor(level)
                : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
            }`}
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      {/* Challenge Selection */}
      {!currentChallenge && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Choose a Challenge
          </h3>
          <div className="grid gap-3">
            {challenges.map(challenge => (
              <button
                key={challenge.id}
                onClick={() => startChallenge(challenge)}
                className="p-4 bg-slate-800 border border-pink-400/30 rounded-xl hover:border-pink-400/60 transition-all text-left"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold capitalize">{challenge.category}</h4>
                    <p className="text-sm text-gray-400 capitalize">{challenge.difficulty} • {challenge.options.length} options</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getDifficultyColor(challenge.difficulty)}`}>
                    {challenge.difficulty}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Challenge Interface */}
      {currentChallenge && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white capitalize" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {currentChallenge.category} Challenge
            </h3>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm">
                <Clock className="w-4 h-4 text-yellow-400" />
                <span className={`font-bold ${timeLeft <= 10 ? 'text-red-400' : 'text-yellow-400'}`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  {timeLeft}s
                </span>
              </div>
              <button
                onClick={resetGame}
                className="px-3 py-1 bg-slate-700 text-white rounded-full text-sm font-bold hover:bg-slate-600"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Reset
              </button>
            </div>
          </div>

          {/* Definition */}
          <div className="mb-6 p-4 bg-slate-800/50 border border-pink-400/20 rounded-xl">
            <p className="text-gray-200 leading-relaxed" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {currentChallenge.definition}
            </p>
          </div>

          {/* Hint */}
          {showHint && currentChallenge.hints.length > 0 && hintIndex > 0 && (
            <div className="mb-4 p-3 bg-yellow-400/10 border border-yellow-400/30 rounded-xl">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-400 mt-1" />
                <p className="text-sm text-yellow-200" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Hint: {currentChallenge.hints[hintIndex - 1]}
                </p>
              </div>
            </div>
          )}

          {/* Answer Options */}
          {!result && (
            <div className="space-y-3 mb-4">
              {currentChallenge.options.map(option => (
                <button
                  key={option}
                  onClick={() => setSelectedAnswer(option)}
                  disabled={!isTimerActive}
                  className={`w-full p-3 rounded-xl border text-left transition-all ${
                    selectedAnswer === option
                      ? 'border-pink-400 bg-pink-400/20'
                      : 'border-slate-700 bg-slate-900/60 hover:border-pink-400/60 hover:bg-slate-900'
                  } ${!isTimerActive ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <span className="text-gray-200" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {option}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          {!result && (
            <div className="flex gap-3">
              <button
                onClick={handleHint}
                disabled={!isTimerActive || hintIndex >= currentChallenge.hints.length}
                className="flex-1 px-4 py-2 bg-yellow-400 text-slate-950 rounded-full font-bold hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <Lightbulb className="w-4 h-4 inline mr-2" />
                Hint ({currentChallenge.hints.length - hintIndex} left)
              </button>
              <button
                onClick={handleSubmitAnswer}
                disabled={!selectedAnswer || !isTimerActive}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-pink-400 to-red-500 text-white rounded-full font-bold hover:shadow-lg hover:shadow-pink-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Submit Answer
              </button>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className={`p-4 border rounded-xl ${
              result.correct 
                ? 'bg-green-400/10 border-green-400/30' 
                : 'bg-red-400/10 border-red-400/30'
            }`}>
              <div className="flex items-start gap-3">
                {result.correct ? (
                  <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400 mt-1" />
                )}
                <div className="flex-1">
                  <p className={`font-bold mb-2 ${result.correct ? 'text-green-300' : 'text-red-300'}`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {result.message}
                  </p>
                  <p className="text-sm text-gray-300 mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    Correct answer: <span className="font-bold text-white">{result.correctAnswer}</span>
                  </p>
                  <p className="text-sm text-gray-400 mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {result.definition}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-emerald-300 font-bold">
                      Points: +{result.score}
                    </p>
                    <button
                      onClick={nextChallenge}
                      className="px-4 py-2 bg-gradient-to-r from-pink-400 to-red-500 text-white rounded-full font-bold hover:shadow-lg hover:shadow-pink-500/40"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      Next Challenge
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      {questionsAnswered > 0 && (
        <div className="text-center text-sm text-gray-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          Questions answered: {questionsAnswered} • Average score: {Math.round(score / questionsAnswered)}
        </div>
      )}
    </div>
  );
}
