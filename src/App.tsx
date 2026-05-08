import { useState } from 'react'
import { QUIZ_QUESTIONS, type QuizAnswers, buildPersonalizedResult } from './lib/quiz'
import { ProgressBar } from './components/ProgressBar'
import { QuizStep } from './steps/QuizStep'
import { CaptureStep } from './steps/CaptureStep'
import { DownloadStep } from './steps/DownloadStep'

type Phase = 'quiz' | 'capture' | 'download'

const TOTAL_STEPS = QUIZ_QUESTIONS.length + 2

function App() {
  const [phase, setPhase] = useState<Phase>('quiz')
  const [quizIndex, setQuizIndex] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [userName, setUserName] = useState('')

  const currentStep =
    phase === 'quiz'
      ? quizIndex + 1
      : phase === 'capture'
      ? QUIZ_QUESTIONS.length + 1
      : TOTAL_STEPS

  function handleOptionSelect(value: string) {
    setSelectedOption(value)
    setTimeout(() => {
      const question = QUIZ_QUESTIONS[quizIndex]
      setAnswers((prev) => ({ ...prev, [question.id]: value }))
      setSelectedOption(null)
      if (quizIndex < QUIZ_QUESTIONS.length - 1) {
        setQuizIndex((i) => i + 1)
      } else {
        setPhase('capture')
      }
    }, 350)
  }

  function handleCaptureSuccess(name: string) {
    setUserName(name)
    setPhase('download')
  }

  const result = buildPersonalizedResult(answers)

  return (
    <div className="min-h-svh flex flex-col items-center justify-start bg-[#0a0a0a] px-4 py-8">
      <div className="w-full max-w-md mb-8 flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-black font-black text-sm">
          B
        </div>
        <span className="text-white font-bold tracking-tight">BioPeak</span>
      </div>

      <div className="w-full max-w-md">
        {phase !== 'download' && (
          <ProgressBar current={currentStep} total={TOTAL_STEPS} />
        )}

        <div key={`${phase}-${quizIndex}`} className="animate-in fade-in slide-in-from-right-4 duration-300">
          {phase === 'quiz' && (
            <QuizStep
              question={QUIZ_QUESTIONS[quizIndex]}
              selected={selectedOption}
              onSelect={handleOptionSelect}
            />
          )}
          {phase === 'capture' && (
            <CaptureStep onSuccess={handleCaptureSuccess} />
          )}
          {phase === 'download' && (
            <DownloadStep
              name={userName}
              headline={result.headline}
              description={result.description}
            />
          )}
        </div>
      </div>

      {phase === 'quiz' && (
        <p className="text-white/20 text-xs mt-8 text-center">
          +12.000 atletas já usam o BioPeak
        </p>
      )}
    </div>
  )
}

export default App
