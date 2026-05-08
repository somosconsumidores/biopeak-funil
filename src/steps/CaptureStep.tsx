import { useState } from 'react'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

interface Props {
  onSuccess: () => void
}

export function CaptureStep({ onSuccess }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState('')
  const [error, setError] = useState<string | null>(null)

  function formatPhone(raw: string): string {
    const digits = raw.replace(/\D/g, '')
    if (!digits) throw new Error('Por favor, insira um celular válido.')
    if (raw.includes('+')) return `+${digits}`
    return digits.length <= 11 ? `+55${digits}` : `+${digits}`
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      setError('Preencha todos os campos.')
      return
    }
    if (password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.')
      return
    }

    setLoading(true)
    setLoadingMsg('Criando sua conta...')

    try {
      const formattedPhone = formatPhone(phone)

      // 1. Criar usuário via Edge Function
      const createRes = await fetch(`${SUPABASE_URL}/functions/v1/create-user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
          name: name.trim(),
          phone: formattedPhone,
          data: {
            display_name: name.trim(),
            phone: formattedPhone,
            utm_source: new URLSearchParams(window.location.search).get('utm_source') || 'direct',
          },
          metadata: {
            display_name: name.trim(),
            phone: formattedPhone,
          },
        }),
      })

      const createData = await createRes.json()
      const errMsg = (createData.error || createData.message || '').toLowerCase()
      const alreadyExists =
        !createRes.ok &&
        (errMsg.includes('already registered') ||
          errMsg.includes('already been registered') ||
          errMsg.includes('user_already_exists'))

      if (!createRes.ok && !alreadyExists) {
        throw new Error(createData.error || createData.message || 'Erro ao criar conta.')
      }

      // 2. Login para obter sessão
      setLoadingMsg('Autenticando...')

      const authRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({ email: email.trim(), password }),
      })

      const authData = await authRes.json()

      if (!authRes.ok) {
        throw new Error(
          authData.error_description || authData.error || 'Erro ao autenticar.'
        )
      }

      onSuccess()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro inesperado.')
    } finally {
      setLoading(false)
      setLoadingMsg('')
    }
  }

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-white mb-1">Crie sua conta grátis</h2>
      <p className="text-white/50 text-sm mb-8">
        Seus dados ficam salvos. Ao baixar o app, é só fazer login.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-green-400 transition-colors"
        />
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-green-400 transition-colors"
        />
        <input
          type="tel"
          placeholder="Celular (ex: 11 99999-9999)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-green-400 transition-colors"
        />
        <input
          type="password"
          placeholder="Senha (mínimo 6 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-green-400 transition-colors"
        />

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full p-4 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 text-black font-bold text-base disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:shadow-green-400/25 active:scale-[0.98]"
        >
          {loading ? loadingMsg : 'Criar conta e ver o app →'}
        </button>

        <p className="text-white/30 text-xs text-center">
          Sem spam. Sem cartão. 100% grátis.
        </p>
      </form>
    </div>
  )
}
