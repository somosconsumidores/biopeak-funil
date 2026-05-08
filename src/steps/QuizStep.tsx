import type { QuizQuestion } from '../lib/quiz'

interface Props {
  question: QuizQuestion
  selected: string | null
  onSelect: (value: string) => void
}

export function QuizStep({ question, selected, onSelect }: Props) {
  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-white mb-2 leading-tight">
        {question.question}
      </h2>
      {question.subtitle && (
        <p className="text-white/50 text-sm mb-8">{question.subtitle}</p>
      )}
      <div className="grid grid-cols-1 gap-3">
        {question.options.map((opt) => {
          const active = selected === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => onSelect(opt.value)}
              className={`flex items-center gap-4 w-full p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer
                ${active
                  ? 'border-green-400 bg-green-400/10 shadow-lg shadow-green-400/10'
                  : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
                }`}
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span className={`font-medium ${active ? 'text-green-300' : 'text-white'}`}>
                {opt.label}
              </span>
              {active && (
                <span className="ml-auto text-green-400 text-lg">✓</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
