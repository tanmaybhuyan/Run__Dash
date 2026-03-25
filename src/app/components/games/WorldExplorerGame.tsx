import { useState, useEffect, useCallback } from 'react';
import { Globe, MapPin, Compass, CheckCircle, XCircle, Trophy, Clock, Navigation, Volume2, VolumeX, Zap, Plane, Ship, Mountain } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface WorldLocation {
  id: number;
  name: string;
  country: string;
  continent: string;
  coordinates: { lat: number; lng: number };
  funFact: string;
  difficulty: string;
  landmarks: string[];
  questions: Array<{
    question: string;
    options: string[];
    correct: number;
  }>;
}

interface ExploreResult {
  correct: boolean;
  score: number;
  correctAnswer: number;
  explanation: string;
  message: string;
}

interface SessionComplete {
  score: number;
  locationsVisited: number;
  questionsCorrect: number;
  accuracy: number;
  message: string;
}

export function WorldExplorerGame({ sessionId }: { sessionId: string | null }) {
  const { user } = useAuth();
  const [locations, setLocations] = useState<WorldLocation[]>([]);
  const [currentLocation, setCurrentLocation] = useState<WorldLocation | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [visitedLocations, setVisitedLocations] = useState<number[]>([]);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [result, setResult] = useState<ExploreResult | null>(null);
  const [sessionComplete, setSessionComplete] = useState<SessionComplete | null>(null);
  const [loading, setLoading] = useState(false);
  const [gameSessionId, setGameSessionId] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [showMap, setShowMap] = useState(false);
  
  // Enhanced interactive states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [visualEffects, setVisualEffects] = useState(true);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredLocation, setHoveredLocation] = useState<number | null>(null);
  const [travelAnimation, setTravelAnimation] = useState(false);
  const [compassRotation, setCompassRotation] = useState(0);
  const [discoveredFacts, setDiscoveredFacts] = useState<string[]>([]);
  const [achievementPopup, setAchievementPopup] = useState<string | null>(null);
  const [screenShake, setScreenShake] = useState(false);

  // Interactive effects functions
  const playSound = useCallback((frequency: number, duration: number, type: 'explore' | 'correct' | 'wrong' | 'complete' = 'explore') => {
    if (!soundEnabled) return;
    
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch (type) {
      case 'explore':
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        break;
      case 'correct':
        oscillator.frequency.value = 600;
        oscillator.type = 'triangle';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        break;
      case 'wrong':
        oscillator.frequency.value = 150;
        oscillator.type = 'square';
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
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

  const triggerTravelAnimation = useCallback(() => {
    if (!visualEffects) return;
    
    setTravelAnimation(true);
    playSound(400, 1, 'explore');
    setTimeout(() => setTravelAnimation(false), 2000);
  }, [visualEffects, playSound]);

  const triggerShake = useCallback(() => {
    if (!visualEffects) return;
    
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 500);
  }, [visualEffects]);

  const showAchievement = useCallback((achievement: string) => {
    setAchievementPopup(achievement);
    playSound(800, 0.5, 'complete');
    setTimeout(() => setAchievementPopup(null), 3000);
  }, [playSound]);

  const updateCompass = useCallback((targetLat: number, targetLng: number) => {
    if (!currentLocation) return;
    
    const currentLat = currentLocation.coordinates.lat;
    const currentLng = currentLocation.coordinates.lng;
    
    const angle = Math.atan2(targetLng - currentLng, targetLat - currentLat) * (180 / Math.PI);
    setCompassRotation(angle);
  }, [currentLocation]);

  // Map interaction handlers
  const handleMapMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - mapPan.x, y: e.clientY - mapPan.y });
  };

  const handleMapMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    setMapPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMapMouseUp = () => {
    setIsDragging(false);
  };

  const handleMapWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setMapZoom(prev => Math.max(0.5, Math.min(3, prev * delta)));
  };

  // Load locations from backend
  useEffect(() => {
    fetchLocations();
  }, [difficulty]);

  const fetchLocations = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/world-explorer/locations?difficulty=${difficulty}`);
      const data = await response.json();
      setLocations(data);
    } catch (error) {
      console.error('Failed to fetch locations:', error);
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
          gameType: 'world-explorer',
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

  const exploreLocation = (location: WorldLocation) => {
    setCurrentLocation(location);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setResult(null);
    setTimeLeft(45);
    setIsTimerActive(true);
    setShowMap(false);
    setCompassRotation(0);
    
    if (!visitedLocations.includes(location.id)) {
      setVisitedLocations(prev => [...prev, location.id]);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!currentLocation || !gameSessionId || selectedAnswer === null) return;

    setIsTimerActive(false);
    setLoading(true);

    try {
      const response = await fetch('http://localhost:4000/api/world-explorer/explore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: gameSessionId,
          locationId: currentLocation.id,
          questionIndex: currentQuestionIndex,
          userAnswer: selectedAnswer
        })
      });
      const exploreResult: ExploreResult = await response.json();
      setResult(exploreResult);
      setScore(prev => prev + exploreResult.score);

      if (exploreResult.correct) {
        setCorrectAnswers(prev => prev + 1);
        playSound(600, 0.3, 'correct');
        triggerTravelAnimation();
        
        // Show achievement for milestones
        if (correctAnswers + 1 === 5) {
          showAchievement('Explorer - 5 Questions Correct!');
        } else if (correctAnswers + 1 === 10) {
          showAchievement('Geography Expert - 10 Questions Correct!');
        }
      } else {
        playSound(200, 0.3, 'wrong');
        triggerShake();
      }

      setTotalQuestions(prev => prev + 1);

      // Update session score
      await fetch(`http://localhost:4000/api/sessions/${gameSessionId}/score`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score: score + exploreResult.score,
          data: { 
            lastLocation: currentLocation.id, 
            correct: exploreResult.correct,
            questionsAnswered: totalQuestions + 1
          }
        })
      });
    } catch (error) {
      console.error('Failed to submit answer:', error);
    }
    setLoading(false);
  };

  const nextQuestion = () => {
    if (currentLocation && currentQuestionIndex < currentLocation.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setResult(null);
      setTimeLeft(45);
      setIsTimerActive(true);
    } else {
      // Move to next location or complete session
      const remainingLocations = locations.filter(l => !visitedLocations.includes(l.id));
      if (remainingLocations.length > 0) {
        const nextLocation = remainingLocations[Math.floor(Math.random() * remainingLocations.length)];
        exploreLocation(nextLocation);
      } else {
        completeSession();
      }
    }
  };

  const completeSession = async () => {
    if (!gameSessionId) return;

    setLoading(true);
    try {
      const timeBonus = Math.max(0, timeLeft * 10);
      const response = await fetch('http://localhost:4000/api/world-explorer/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: gameSessionId,
          locationsVisited: visitedLocations.length,
          questionsCorrect: correctAnswers,
          timeBonus
        })
      });
      const completeData: SessionComplete = await response.json();
      setSessionComplete(completeData);
      setScore(prev => prev + completeData.score);

      // End session
      await fetch(`http://localhost:4000/api/sessions/${gameSessionId}/end`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Failed to complete session:', error);
    }
    setLoading(false);
  };

  const resetGame = () => {
    setCurrentLocation(null);
    setSelectedAnswer(null);
    setResult(null);
    setSessionComplete(null);
    setScore(0);
    setVisitedLocations([]);
    setCorrectAnswers(0);
    setTotalQuestions(0);
    setIsTimerActive(false);
    setTimeLeft(45);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'from-green-400 to-emerald-500';
      case 'medium': return 'from-yellow-400 to-orange-500';
      case 'hard': return 'from-red-400 to-pink-500';
      default: return 'from-blue-400 to-purple-500';
    }
  };

  const getContinentColor = (continent: string) => {
    switch (continent) {
      case 'Asia': return 'bg-red-400';
      case 'Africa': return 'bg-yellow-400';
      case 'Europe': return 'bg-blue-400';
      case 'North America': return 'bg-green-400';
      case 'South America': return 'bg-purple-400';
      case 'Oceania': return 'bg-pink-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="bg-slate-950/80 border border-purple-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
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
                onClick={() => setShowMap(!showMap)}
                className={`p-2 rounded-lg transition-all ${showMap ? 'bg-blue-400/20 text-blue-400' : 'bg-gray-400/20 text-gray-400'}`}
                title="Toggle Map"
              >
                <Compass className="w-5 h-5" />
              </button>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-emerald-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Score: {score}
              </p>
              <p className="text-xs text-gray-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {visitedLocations.length} locations • {correctAnswers}/{totalQuestions} correct
              </p>
            </div>
          </div>

          {/* Achievement Popup */}
          {achievementPopup && (
            <div className="mb-4 p-4 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 border border-yellow-400/30 rounded-xl animate-pulse">
              <div className="flex items-center gap-3">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <div>
                  <p className="text-yellow-300 font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {achievementPopup}
                  </p>
                </div>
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

      {/* Session Complete */}
      {sessionComplete && (
        <div className="mb-6 p-6 bg-gradient-to-r from-purple-400/10 to-pink-400/10 border border-purple-400/30 rounded-xl">
          <div className="text-center">
            <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Exploration Complete!
            </h3>
            <p className="text-lg text-purple-300 mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {sessionComplete.message}
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{sessionComplete.score}</p>
                <p className="text-sm text-gray-400">Total Score</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{sessionComplete.accuracy}%</p>
                <p className="text-sm text-gray-400">Accuracy</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{sessionComplete.locationsVisited}</p>
                <p className="text-sm text-gray-400">Locations</p>
              </div>
            </div>
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-full font-bold hover:shadow-lg hover:shadow-purple-500/40"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Start New Expedition
            </button>
          </div>
        </div>
      )}

      {/* Location Selection */}
      {!currentLocation && !sessionComplete && (
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Choose Your Destination
          </h3>
          <div className="grid gap-4">
            {locations.map(location => (
              <button
                key={location.id}
                onClick={() => exploreLocation(location)}
                disabled={visitedLocations.includes(location.id)}
                className={`p-4 border rounded-xl transition-all text-left ${
                  visitedLocations.includes(location.id)
                    ? 'bg-slate-800/50 border-green-400/30 opacity-60'
                    : 'bg-slate-800 border-purple-400/30 hover:border-purple-400/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getContinentColor(location.continent)}`} />
                    <div>
                      <h4 className="text-white font-bold flex items-center gap-2">
                        {location.name}
                        {visitedLocations.includes(location.id) && (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        )}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {location.country} • {location.continent} • {location.questions.length} questions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getDifficultyColor(location.difficulty)}`}>
                      {location.difficulty}
                    </div>
                    <MapPin className="w-5 h-5 text-purple-400" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Location Exploration */}
      {currentLocation && !sessionComplete && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                <MapPin className="w-5 h-5 text-purple-400" />
                {currentLocation.name}
              </h3>
              <p className="text-sm text-gray-400">
                {currentLocation.country} • {currentLocation.continent} • Question {currentQuestionIndex + 1}/{currentLocation.questions.length}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm">
                <Clock className="w-4 h-4 text-yellow-400" />
                <span className={`font-bold ${timeLeft <= 10 ? 'text-red-400' : 'text-yellow-400'}`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  {timeLeft}s
                </span>
              </div>
              <button
                onClick={() => setShowMap(!showMap)}
                className="px-3 py-1 bg-purple-400 text-white rounded-full text-sm font-bold hover:bg-purple-300"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <Compass className="w-4 h-4 inline mr-1" />
                Map
              </button>
            </div>
          </div>

          {/* Map View */}
          {showMap && (
            <div className="mb-4 p-4 bg-slate-800/50 border border-purple-400/20 rounded-xl">
              <div className="text-center">
                <Navigation className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-sm text-gray-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Coordinates: {currentLocation.coordinates.lat.toFixed(4)}°, {currentLocation.coordinates.lng.toFixed(4)}°
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Landmarks: {currentLocation.landmarks.join(', ')}
                </p>
              </div>
            </div>
          )}

          {/* Question */}
          <div className="mb-4 p-4 bg-slate-800/50 border border-purple-400/20 rounded-xl">
            <p className="text-white font-medium mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {currentLocation.questions[currentQuestionIndex].question}
            </p>
            <div className="space-y-3">
              {currentLocation.questions[currentQuestionIndex].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedAnswer(index)}
                  disabled={!isTimerActive}
                  className={`w-full p-3 rounded-xl border text-left transition-all ${
                    selectedAnswer === index
                      ? 'border-purple-400 bg-purple-400/20'
                      : 'border-slate-700 bg-slate-900/60 hover:border-purple-400/60 hover:bg-slate-900'
                  } ${!isTimerActive ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <span className="text-gray-200" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {option}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          {!result && (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null || !isTimerActive}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-full font-bold hover:shadow-lg hover:shadow-purple-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Submit Answer
            </button>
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
                    Correct answer: <span className="font-bold text-white">{currentLocation.questions[currentQuestionIndex].options[result.correctAnswer]}</span>
                  </p>
                  <p className="text-sm text-gray-400 mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    🌍 {result.explanation}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-emerald-300 font-bold">
                      Points: +{result.score}
                    </p>
                    <button
                      onClick={nextQuestion}
                      className="px-4 py-2 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-full font-bold hover:shadow-lg hover:shadow-purple-500/40"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      {currentQuestionIndex < currentLocation.questions.length - 1 ? 'Next Question' : 'Next Location'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
