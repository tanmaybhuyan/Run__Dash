import { useState, useEffect, useCallback, useRef } from 'react';
import { Music2, Play, Pause, RotateCcw, Trophy, Volume2, VolumeX, Zap, Flame, XCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface RhythmPattern {
  id: number;
  difficulty: string;
  bpm: number;
  name: string;
  pattern: number[];
  duration: number;
  scoreMultiplier: number;
}

interface PerformanceResult {
  score: number;
  accuracy: number;
  perfectHits: number;
  message: string;
}

export function RhythmReactorGame({ sessionId }: { sessionId: string | null }) {
  const { user } = useAuth();
  const [patterns, setPatterns] = useState<RhythmPattern[]>([]);
  const [currentPattern, setCurrentPattern] = useState<RhythmPattern | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [performance, setPerformance] = useState<PerformanceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [gameSessionId, setGameSessionId] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  
  // Enhanced interactive states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [visualEffects, setVisualEffects] = useState(true);
  const [hitEffects, setHitEffects] = useState<number[]>([]);
  const [perfectHits, setPerfectHits] = useState<number[]>([]);
  const [missedBeats, setMissedBeats] = useState<number[]>([]);
  const [screenShake, setScreenShake] = useState(false);
  const [particleEffects, setParticleEffects] = useState<Array<{id: number, x: number, y: number, type: string}>>([]);
  const [beatGlow, setBeatGlow] = useState<number>(-1);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Sound effects
  const playSound = useCallback((frequency: number, duration: number, type: 'hit' | 'miss' | 'perfect' = 'hit') => {
    if (!soundEnabled || !audioContextRef.current) return;
    
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type === 'perfect' ? 'sine' : type === 'miss' ? 'sawtooth' : 'square';
    
    gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration);
    
    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration);
  }, [soundEnabled]);

  // Visual effects
  const createParticleEffect = useCallback((x: number, y: number, type: 'hit' | 'miss' | 'perfect') => {
    if (!visualEffects) return;
    
    const particleId = Date.now();
    const newParticle = { id: particleId, x, y, type };
    
    setParticleEffects(prev => [...prev, newParticle]);
    
    setTimeout(() => {
      setParticleEffects(prev => prev.filter(p => p.id !== particleId));
    }, 1000);
  }, [visualEffects]);

  const triggerScreenShake = useCallback(() => {
    if (!visualEffects) return;
    
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 300);
  }, [visualEffects]);

  // Initialize audio context
  useEffect(() => {
    if (typeof window !== 'undefined' && !audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }, []);

  // Load patterns from backend
  useEffect(() => {
    fetchPatterns();
  }, [difficulty]);

  const fetchPatterns = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/rhythm-reactor/patterns?difficulty=${difficulty}`);
      const data = await response.json();
      setPatterns(data);
    } catch (error) {
      console.error('Failed to fetch patterns:', error);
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
          gameType: 'rhythm-reactor',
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

  const startPattern = (pattern: RhythmPattern) => {
    setCurrentPattern(pattern);
    setUserInput(new Array(pattern.duration).fill(0));
    setIsPlaying(true);
    setCurrentBeat(0);
    setPerformance(null);
    setHitEffects([]);
    setPerfectHits([]);
    setMissedBeats([]);
    setCombo(0);
  };

  const handleBeat = useCallback(() => {
    if (!currentPattern || !isPlaying || isPaused) return;

    const beatIndex = currentBeat;
    const shouldHit = currentPattern.pattern[beatIndex];
    
    if (shouldHit) {
      // Enhanced visual feedback for beat that should be hit
      setBeatGlow(beatIndex);
      setTimeout(() => setBeatGlow(-1), 200);
      
      // Check if user missed this beat
      if (userInput.length <= beatIndex) {
        setMissedBeats(prev => [...prev, beatIndex]);
        playSound(200, 0.2, 'miss');
        triggerScreenShake();
        setCombo(0);
        
        // Create miss effect
        const beatElement = document.getElementById(`beat-${beatIndex}`);
        if (beatElement) {
          const rect = beatElement.getBoundingClientRect();
          createParticleEffect(rect.left + rect.width/2, rect.top + rect.height/2, 'miss');
        }
      }
    }
    
    setCurrentBeat(prev => {
      const next = prev + 1;
      if (next >= currentPattern.duration) {
        setIsPlaying(false);
        return 0;
      }
      return next;
    });
  }, [currentPattern, currentBeat, isPlaying, isPaused, userInput.length, playSound, triggerScreenShake, createParticleEffect]);

  // Beat timer based on BPM
  useEffect(() => {
    if (!isPlaying || !currentPattern) return;

    const interval = 60000 / (currentPattern.bpm * 2); // 8th notes
    const timer = setInterval(handleBeat, interval);

    return () => clearInterval(timer);
  }, [isPlaying, currentPattern, handleBeat]);

  const handleUserInput = (beatIndex: number) => {
    if (!currentPattern || !isPlaying || isPaused) return;

    // Only allow hitting current or recent beats (timing window)
    if (beatIndex > currentBeat + 1 || beatIndex < currentBeat - 2) return;

    const newInput = [...userInput];
    newInput[beatIndex] = 1;
    setUserInput(newInput);

    // Check if hit was correct and on time
    const expectedHit = currentPattern.pattern[beatIndex];
    const timingWindow = Math.abs(beatIndex - currentBeat) <= 1; // Allow slight timing forgiveness
    
    if (expectedHit === 1 && timingWindow) {
      // Perfect hit
      setHitEffects(prev => [...prev, beatIndex]);
      setPerfectHits(prev => [...prev, beatIndex]);
      setCombo(prev => {
        const newCombo = prev + 1;
        setMaxCombo(max => Math.max(max, newCombo));
        
        // Special effects for combo milestones
        if (newCombo === 10) {
          playSound(800, 0.5, 'perfect');
          triggerScreenShake();
        } else if (newCombo === 25) {
          playSound(1000, 0.7, 'perfect');
          triggerScreenShake();
        } else {
          playSound(440 + (newCombo * 10), 0.1, 'hit');
        }
        
        return newCombo;
      });
      
      // Create hit effect
      const beatElement = document.getElementById(`beat-${beatIndex}`);
      if (beatElement) {
        const rect = beatElement.getBoundingClientRect();
        createParticleEffect(rect.left + rect.width/2, rect.top + rect.height/2, 'hit');
      }
    } else if (expectedHit === 0) {
      // Hit when shouldn't have
      setCombo(0);
      playSound(150, 0.3, 'miss');
      triggerScreenShake();
      
      // Create miss effect
      const beatElement = document.getElementById(`beat-${beatIndex}`);
      if (beatElement) {
        const rect = beatElement.getBoundingClientRect();
        createParticleEffect(rect.left + rect.width/2, rect.top + rect.height/2, 'miss');
      }
    } else {
      // Late hit
      setCombo(0);
      playSound(200, 0.2, 'miss');
    }
    
    // Clear effects after animation
    setTimeout(() => {
      setHitEffects(prev => prev.filter(i => i !== beatIndex));
    }, 300);
  };

  const submitPerformance = async () => {
    if (!currentPattern || !gameSessionId) return;

    setLoading(true);
    try {
      const response = await fetch('http://localhost:4000/api/rhythm-reactor/performance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: gameSessionId,
          patternId: currentPattern.id,
          userInput,
          timingAccuracy: 0.85, // Simulated timing accuracy
          combo: maxCombo
        })
      });
      const result: PerformanceResult = await response.json();
      setPerformance(result);
      setScore(prev => prev + result.score);

      // Update session score
      await fetch(`http://localhost:4000/api/sessions/${gameSessionId}/score`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score: score + result.score,
          data: { lastPattern: currentPattern.id, accuracy: result.accuracy }
        })
      });
    } catch (error) {
      console.error('Failed to submit performance:', error);
    }
    setLoading(false);
  };

  const resetGame = () => {
    setCurrentPattern(null);
    setUserInput([]);
    setIsPlaying(false);
    setCurrentBeat(0);
    setCombo(0);
    setPerformance(null);
  };

  const getBeatColor = (index: number) => {
    if (!currentPattern) return 'bg-slate-700';
    
    const isActive = index === currentBeat && isPlaying;
    const isGlowing = index === beatGlow;
    const wasHit = hitEffects.includes(index);
    const wasPerfect = perfectHits.includes(index);
    const wasMissed = missedBeats.includes(index);
    const shouldHit = currentPattern.pattern[index] === 1;
    const userHit = userInput[index] === 1;
    
    if (isGlowing) return 'bg-yellow-300 shadow-lg shadow-yellow-300/50 animate-pulse scale-110';
    if (isActive) return 'bg-yellow-400 animate-pulse scale-105';
    if (wasPerfect) return 'bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-400/50 scale-110';
    if (wasHit && shouldHit) return 'bg-green-400 shadow-md shadow-green-400/30 scale-105';
    if (wasMissed) return 'bg-red-400 shadow-md shadow-red-400/30 animate-pulse';
    if (userHit && !shouldHit) return 'bg-orange-400 shadow-md shadow-orange-400/30';
    if (!userHit && shouldHit && index < currentBeat) return 'bg-orange-400/50';
    if (shouldHit) return 'bg-cyan-400/50 hover:bg-cyan-400/70 border-2 border-cyan-400/30';
    
    return 'bg-slate-700 hover:bg-slate-600';
  };

  return (
    <div className={`bg-slate-950/80 border border-green-400/40 rounded-3xl p-6 md:p-8 shadow-2xl transition-all ${screenShake ? 'animate-pulse' : ''}`}>
      {/* Particle Effects Overlay */}
      {particleEffects.map(particle => (
        <div
          key={particle.id}
          className="fixed pointer-events-none z-50"
          style={{ left: particle.x - 20, top: particle.y - 20 }}
        >
          {particle.type === 'hit' && <Zap className="w-10 h-10 text-green-400 animate-ping" />}
          {particle.type === 'miss' && <XCircle className="w-10 h-10 text-red-400 animate-ping" />}
          {particle.type === 'perfect' && <Flame className="w-10 h-10 text-yellow-400 animate-spin" />}
        </div>
      ))}

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
            <Music2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Rhythm Reactor
            </h2>
            {sessionId && (
              <p className="text-xs text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Session: {sessionId}
              </p>
            )}
          </div>
        </div>
      </div>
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
              <button
                onClick={() => setIsPaused(!isPaused)}
                disabled={!isPlaying}
                className={`p-2 rounded-lg transition-all ${isPaused ? 'bg-yellow-400/20 text-yellow-400' : 'bg-blue-400/20 text-blue-400'} disabled:opacity-50`}
                title="Pause/Resume"
              >
                <Pause className="w-5 h-5" />
              </button>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-emerald-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Score: {score}
              </p>
              <p className="text-xs text-gray-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Combo: {combo}x • Max: {maxCombo}x
              </p>
            </div>
          </div>
      </div>

      {/* Combo Indicator */}
      {combo > 0 && (
        <div className="mb-4 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all ${
            combo >= 25 ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white scale-110' :
            combo >= 10 ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white scale-105' :
            'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
          }`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            <Flame className="w-4 h-4" />
            COMBO x{combo}
          </div>
        </div>
      )}

      {/* Difficulty Selector */}
      <div className="mb-6 flex gap-2">
        {(['easy', 'medium', 'hard'] as const).map(level => (
          <button
            key={level}
            onClick={() => setDifficulty(level)}
            className={`px-4 py-2 rounded-full font-semibold transition-all ${
              difficulty === level
                ? 'bg-green-400 text-slate-950'
                : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
            }`}
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      {/* Pattern Selection */}
      {!currentPattern && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Choose a Pattern
          </h3>
          <div className="grid gap-3">
            {patterns.map(pattern => (
              <button
                key={pattern.id}
                onClick={() => startPattern(pattern)}
                className="p-4 bg-slate-800 border border-green-400/30 rounded-xl hover:border-green-400/60 transition-all text-left"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold">{pattern.name}</h4>
                    <p className="text-sm text-gray-400">
                      {pattern.bpm} BPM • {pattern.duration} beats • {pattern.difficulty}
                    </p>
                  </div>
                  <div className="text-green-400">
                    <Play className="w-5 h-5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Rhythm Game Interface */}
      {currentPattern && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {currentPattern.name} • {currentPattern.bpm} BPM
            </h3>
            <div className="flex gap-2">
              {!isPlaying && userInput.length > 0 && (
                <button
                  onClick={submitPerformance}
                  disabled={loading}
                  className="px-4 py-2 bg-green-400 text-slate-950 rounded-full font-bold hover:bg-green-300 disabled:opacity-50"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              )}
              <button
                onClick={resetGame}
                className="px-4 py-2 bg-slate-700 text-white rounded-full font-bold hover:bg-slate-600"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Beat Grid */}
          <div className="grid grid-cols-8 gap-2 mb-6">
            {Array.from({ length: currentPattern.duration }, (_, i) => (
              <button
                key={i}
                id={`beat-${i}`}
                onClick={() => handleUserInput(i)}
                disabled={!isPlaying || isPaused}
                className={`aspect-square rounded-lg transition-all transform active:scale-95 ${getBeatColor(i)} ${
                  isPlaying && !isPaused ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'
                }`}
              />
            ))}
          </div>

          {/* Game Controls */}
          <div className="flex justify-center gap-4 mb-4">
            <button
              onClick={() => setIsPaused(!isPaused)}
              disabled={!isPlaying}
              className="px-6 py-2 bg-yellow-400 text-slate-950 rounded-full font-bold hover:bg-yellow-300 disabled:opacity-50"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          </div>

          {/* Instructions */}
          <div className="text-center mb-4">
            <p className="text-sm text-gray-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {isPlaying 
                ? 'Tap the beats when they light up! Follow the rhythm.' 
                : userInput.length > 0 
                  ? 'Pattern complete! Submit your performance.' 
                  : 'Get ready to follow the rhythm...'
              }
            </p>
          </div>

          {/* Performance Result */}
          {performance && (
            <div className="p-4 bg-green-400/10 border border-green-400/30 rounded-xl">
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-green-300 font-bold">{performance.message}</p>
                  <p className="text-sm text-gray-300">
                    Accuracy: {performance.accuracy}% • Perfect Hits: {performance.perfectHits} • Points: +{performance.score}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
