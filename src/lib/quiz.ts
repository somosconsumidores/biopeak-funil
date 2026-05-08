export interface QuizOption {
  value: string
  label: string
  emoji: string
}

export interface QuizQuestion {
  id: string
  question: string
  subtitle?: string
  options: QuizOption[]
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'goal',
    question: 'Qual é o seu principal objetivo?',
    subtitle: 'Escolha o que mais representa você agora.',
    options: [
      { value: 'lose_weight', label: 'Perder peso', emoji: '🔥' },
      { value: 'endurance', label: 'Ganhar resistência', emoji: '💪' },
      { value: 'performance', label: 'Melhorar performance', emoji: '🏆' },
      { value: 'active', label: 'Me manter ativo', emoji: '🚶' },
    ],
  },
  {
    id: 'frequency',
    question: 'Com que frequência você treina?',
    subtitle: 'Seja honesto — só queremos te conhecer melhor.',
    options: [
      { value: 'rarely', label: 'Raramente', emoji: '😅' },
      { value: '1_2x', label: '1–2x por semana', emoji: '🌱' },
      { value: '3_4x', label: '3–4x por semana', emoji: '⚡' },
      { value: 'daily', label: 'Todo dia', emoji: '🏅' },
    ],
  },
  {
    id: 'activity',
    question: 'Qual atividade você mais pratica?',
    options: [
      { value: 'running', label: 'Corrida', emoji: '🏃' },
      { value: 'cycling', label: 'Ciclismo', emoji: '🚴' },
      { value: 'gym', label: 'Musculação', emoji: '🏋️' },
      { value: 'walking', label: 'Caminhada', emoji: '🚶' },
    ],
  },
  {
    id: 'challenge',
    question: 'Qual é o seu maior desafio no treino?',
    subtitle: 'Isso vai nos ajudar a personalizar seu plano.',
    options: [
      { value: 'no_method', label: 'Treino sem método', emoji: '🗺️' },
      { value: 'motivation', label: 'Falta de motivação', emoji: '😴' },
      { value: 'no_tracking', label: 'Não acompanho minha evolução', emoji: '📊' },
      { value: 'fatigue', label: 'Cansaço e lesões', emoji: '🩹' },
    ],
  },
]

export type QuizAnswers = Record<string, string>

export function buildPersonalizedResult(answers: QuizAnswers): {
  headline: string
  description: string
} {
  const goal = answers['goal']
  const challenge = answers['challenge']

  const headlines: Record<string, string> = {
    lose_weight: 'Seu plano para queimar gordura está pronto!',
    endurance: 'Seu plano de resistência está pronto!',
    performance: 'Seu plano de alta performance está pronto!',
    active: 'Seu plano para se manter ativo está pronto!',
  }

  const challenges: Record<string, string> = {
    no_method: 'Com BioPeak, você terá um método de treino personalizado com IA.',
    motivation: 'BioPeak usa gamificação e metas para te manter motivado todo dia.',
    no_tracking: 'Acompanhe cada evolução com dashboards e análises em tempo real.',
    fatigue: 'Detectamos sinais de overtraining e te avisamos antes de lesionar.',
  }

  return {
    headline: headlines[goal] ?? 'Seu plano personalizado está pronto!',
    description:
      challenges[challenge] ??
      'BioPeak analisa seus dados e cria treinos inteligentes só para você.',
  }
}
