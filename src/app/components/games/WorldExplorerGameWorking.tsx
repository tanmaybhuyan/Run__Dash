import { useState, useEffect } from 'react';
import { Globe, MapPin, Compass, CheckCircle, Trophy } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Location {
  id: number;
  name: string;
  country: string;
  continent: string;
  funFact: string;
  difficulty: string;
  questions: Array<{
    question: string;
    options: string[];
    correct: number;
  }>;
}

const locations: Location[] = [
  {
    id: 1,
    name: 'Amazon Rainforest',
    country: 'Brazil',
    continent: 'South America',
    funFact: 'The Amazon produces 20% of the world\'s oxygen.',
    difficulty: 'easy',
    questions: [
      {
        question: 'Which continent is the Amazon Rainforest primarily located in?',
        options: ['Africa', 'South America', 'Asia', 'North America'],
        correct: 1
      },
      {
        question: 'What percentage of the world\'s oxygen does the Amazon produce?',
        options: ['10%', '15%', '20%', '25%'],
        correct: 2
      }
    ]
  },
  {
    id: 2,
    name: 'Great Barrier Reef',
    country: 'Australia',
    continent: 'Oceania',
    funFact: 'It\'s the world\'s largest coral reef system.',
    difficulty: 'easy',
    questions: [
      {
        question: 'Where is the Great Barrier Reef located?',
        options: ['Hawaii', 'Australia', 'Florida', 'Caribbean'],
        correct: 1
      },
      {
        question: 'What type of ecosystem is the Great Barrier Reef?',
        options: ['Forest', 'Desert', 'Coral Reef', 'Grassland'],
        correct: 2
      }
    ]
  },
  {
    id: 3,
    name: 'Mount Everest',
    country: 'Nepal/China',
    continent: 'Asia',
    funFact: 'Mount Everest grows about 4mm per year.',
    difficulty: 'medium',
    questions: [
      {
        question: 'Which two countries share Mount Everest?',
        options: ['India/Pakistan', 'Nepal/China', 'China/Bhutan', 'Nepal/India'],
        correct: 1
      },
      {
        question: 'How much does Mount Everest grow annually?',
        options: ['1mm', '2mm', '4mm', '8mm'],
        correct: 2
      }
    ]
  }
];

export function WorldExplorerGame({ sessionId }: { sessionId: string | null }) {
  const { user } = useAuth();
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [visitedLocations, setVisitedLocations] = useState<number[]>([]);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);

  useEffect(() => {
    startNewLocation();
  }, []);

  const startNewLocation = () => {
    const unvisitedLocations = locations.filter(loc => !visitedLocations.includes(loc.id));
    if (unvisitedLocations.length === 0) {
      setGameComplete(true);
      return;
    }
    
    const randomLocation = unvisitedLocations[Math.floor(Math.random() * unvisitedLocations.length)];
    setCurrentLocation(randomLocation);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null || !currentLocation) return;

    const correct = selectedAnswer === currentLocation.questions[currentQuestionIndex].correct;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setScore(prev => prev + 10);
      setCorrectAnswers(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex < currentLocation.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setVisitedLocations(prev => [...prev, currentLocation.id]);
        startNewLocation();
      }
    }, 2000);
  };

  const resetGame = () => {
    setCurrentLocation(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setVisitedLocations([]);
    setCorrectAnswers(0);
    setShowResult(false);
    setGameComplete(false);
    startNewLocation();
  };

  if (gameComplete) {
    return (
      <div className="bg-slate-950/80 border border-purple-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
        <div className="text-center">
          <Trophy className="w-16 h-16 mx-auto text-yellow-400 mb-4" />
          <h2 className="text-3xl font-black text-white mb-4">Exploration Complete!</h2>
          <div className="bg-slate-800/50 rounded-xl p-6 mb-6">
            <p className="text-xl text-emerald-300 mb-2">Final Score: {score}</p>
            <p className="text-lg text-blue-300 mb-2">Locations Visited: {visitedLocations.length}</p>
            <p className="text-lg text-purple-300 mb-2">Correct Answers: {correctAnswers}</p>
            <p className="text-lg text-yellow-300">
              Accuracy: {Math.round((correctAnswers / (visitedLocations.length * 2)) * 100)}%
            </p>
          </div>
          <button
            onClick={resetGame}
            className="px-8 py-3 bg-purple-400 text-slate-950 rounded-full font-bold hover:bg-purple-300"
          >
            Explore Again
          </button>
        </div>
      </div>
    );
  }

  if (!currentLocation) {
    return (
      <div className="bg-slate-950/80 border border-purple-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-white">Loading locations...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = currentLocation.questions[currentQuestionIndex];

  return (
    <div className="bg-slate-950/80 border border-purple-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Globe className="w-8 h-8 text-purple-400" />
            <h2 className="text-2xl font-black text-white">World Explorer</h2>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-emerald-300">Score: {score}</p>
            <p className="text-sm text-gray-300">Visited: {visitedLocations.length}/{locations.length}</p>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-blue-400" />
            <h3 className="text-xl font-bold text-white">{currentLocation.name}</h3>
          </div>
          <p className="text-gray-300 mb-2">{currentLocation.country} • {currentLocation.continent}</p>
          <p className="text-sm text-blue-300 italic">{currentLocation.funFact}</p>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="w-5 h-5 text-purple-400" />
            <h4 className="text-lg font-bold text-white">
              Question {currentQuestionIndex + 1} of {currentLocation.questions.length}
            </h4>
          </div>

          <p className="text-lg text-gray-200 mb-6">{currentQuestion.question}</p>

          <div className="grid grid-cols-1 gap-3 mb-6">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !showResult && setSelectedAnswer(index)}
                disabled={showResult}
                className={`p-4 rounded-lg text-left transition-all ${
                  showResult
                    ? index === currentQuestion.correct
                      ? 'bg-green-400/20 border-2 border-green-400 text-green-300'
                      : index === selectedAnswer
                      ? 'bg-red-400/20 border-2 border-red-400 text-red-300'
                      : 'bg-slate-700/50 text-gray-400'
                    : selectedAnswer === index
                    ? 'bg-purple-400/20 border-2 border-purple-400 text-purple-300'
                    : 'bg-slate-700/50 border-2 border-slate-600 text-gray-300 hover:bg-slate-700 hover:border-purple-400/50'
                }`}
              >
                <span className="font-semibold">{String.fromCharCode(65 + index)}.</span> {option}
              </button>
            ))}
          </div>

          {showResult && (
            <div className={`p-4 rounded-lg mb-4 ${
              isCorrect ? 'bg-green-400/10 border border-green-400/30' : 'bg-red-400/10 border border-red-400/30'
            }`}>
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-red-400"></div>
                )}
                <p className={`font-bold ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </p>
              </div>
              {!isCorrect && (
                <p className="text-sm text-gray-300 mt-1">
                  Correct answer: {String.fromCharCode(65 + currentQuestion.correct)}. {currentQuestion.options[currentQuestion.correct]}
                </p>
              )}
            </div>
          )}

          {!showResult && (
            <button
              onClick={handleAnswerSubmit}
              disabled={selectedAnswer === null}
              className="w-full py-3 bg-purple-400 text-slate-950 rounded-full font-bold hover:bg-purple-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
