import { useState } from 'react'
import { supabase } from '../lib/supabase'

interface Props {
  onSuccess: (name: string) => void
}

export function CaptureStep({ onSuccess }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setError(null)
    setLoading(true)

    const password = crypto.randomUUID()

    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: name.trim() },
      },
    })

    if (signUpError && signUpError.message !== 'User already registered') {
      setError('Tente novamente. ' + signUpError.message)
      setLoading(false)
      return
    }

    setLoading(false)
    onSuccess(name.trim())
  }

  return (
    <div className="w-full">
      <div className="text-4xl mb-4">🎯</div>
      <h2 className="text-2xl font-bold text-white mb-2">
        Quase lá! Crie sua conta grátis.
      </h2>
      <p className="text-white/50 text-sm mb-8">
        Seus dados ficam salvos e o app já estará pronto quando você baixar.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-green-400 transition-colors"
        />
        <input
          type="email"
          placeholder="Seu melhor e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-green-400 transition-colors"
        />

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading || !name || !email}
          className="w-full p-4 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 text-black font-bold text-base disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:shadow-green-400/25 active:scale-[0.98]"
        >
          {loading ? 'Criando conta...' : 'Ver meu plano →'}
        </button>

        <p className="text-white/30 text-xs text-center">
          Sem spam. Sem cartão. 100% grátis.
        </p>
      </form>
    </div>
  )
}
