import { useState } from 'react';
import { BrainCircuit, CheckCircle2, Circle } from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const Quizzes = () => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState<any>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const token = useAuthStore((state) => state.token);

  const generateQuiz = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/generate-quiz', { topic, difficulty }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQuiz(res.data);
      setCurrentQ(0);
      setSelectedOpt(null);
      setScore(0);
      setFinished(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (selectedOpt === quiz.questions[currentQ].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQ < quiz.questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
      // Here you would also send the score to the backend to update XP/progress
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Quiz Generator</h1>
          <p className="text-foreground/60 mt-1">Test your knowledge with auto-generated questions</p>
        </div>
      </div>

      {!quiz && !loading && (
        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
          <div className="max-w-md mx-auto space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Topic to test</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. React hooks, Thermodynamics, World War 2"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Difficulty</label>
              <div className="grid grid-cols-3 gap-3">
                {['Easy', 'Medium', 'Hard'].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`py-2 rounded-xl border text-sm font-medium transition-all ${
                      difficulty === diff 
                        ? 'bg-primary border-primary text-primary-foreground' 
                        : 'bg-secondary border-border text-foreground/70 hover:border-primary/50'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={generateQuiz}
              disabled={!topic}
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:opacity-90 disabled:opacity-50 flex justify-center items-center gap-2"
            >
              <BrainCircuit size={20} />
              Generate Quiz
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div className="py-20 flex flex-col items-center justify-center text-primary">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
          <p className="font-medium animate-pulse">Generating your custom quiz...</p>
        </div>
      )}

      {quiz && !finished && (
        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 h-1 bg-border w-full">
            <div 
              className="h-full bg-primary transition-all duration-500" 
              style={{ width: `${((currentQ) / quiz.questions.length) * 100}%` }}
            />
          </div>
          
          <div className="flex justify-between items-center mb-8 mt-2">
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Question {currentQ + 1} of {quiz.questions.length}
            </span>
            <span className="text-sm font-medium text-foreground/50">
              {quiz.difficulty}
            </span>
          </div>

          <h2 className="text-xl font-medium mb-8">
            {quiz.questions[currentQ].question}
          </h2>

          <div className="space-y-3">
            {quiz.questions[currentQ].options.map((opt: string, idx: number) => (
              <div 
                key={idx}
                onClick={() => setSelectedOpt(idx)}
                className={`p-4 rounded-2xl border-2 flex items-center gap-4 cursor-pointer transition-all ${
                  selectedOpt === idx 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border bg-card hover:border-primary/30 hover:bg-secondary/50'
                }`}
              >
                {selectedOpt === idx ? <CheckCircle2 className="text-primary" size={20} /> : <Circle className="text-foreground/30" size={20} />}
                <span className="font-medium">{opt}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleNext}
              disabled={selectedOpt === null}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {currentQ === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        </div>
      )}

      {finished && (
        <div className="bg-card border border-border rounded-3xl p-12 shadow-sm text-center">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl font-bold text-primary">
              {Math.round((score / quiz.questions.length) * 100)}%
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Quiz Completed!</h2>
          <p className="text-foreground/60 mb-8">
            You scored {score} out of {quiz.questions.length} correctly.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setQuiz(null)}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Create New Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quizzes;
