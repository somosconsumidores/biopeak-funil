interface Props {
  name: string
  headline: string
  description: string
}

const APP_STORE_URL = 'https://apps.apple.com/app/biopeak/id6740271990'
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.biopeak'

export function DownloadStep({ name, headline, description }: Props) {
  return (
    <div className="w-full text-center">
      <div className="text-5xl mb-4">🏆</div>
      <h2 className="text-2xl font-bold text-white mb-3 leading-tight">
        {name ? `${name.split(' ')[0]}, ` : ''}{headline}
      </h2>
      <p className="text-white/60 text-sm mb-8 leading-relaxed">
        {description}
      </p>

      <div className="bg-white/5 rounded-2xl p-4 mb-8 border border-white/10">
        <p className="text-white/40 text-xs uppercase tracking-widest mb-3">O que você vai ter</p>
        <div className="flex flex-col gap-2 text-left">
          {[
            '📊 Dashboard de evolução em tempo real',
            '🤖 Coach de IA com análises personalizadas',
            '🗺️ Mapa GPS com métricas ao vivo',
            '🏅 Sistema de conquistas e metas',
            '😴 Análise de sono e recuperação',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm text-white/70">
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full p-4 rounded-2xl bg-white text-black font-bold transition-all hover:bg-white/90 active:scale-[0.98]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
          Baixar na App Store
        </a>

        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white font-bold transition-all hover:bg-white/15 active:scale-[0.98]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3.18 23.76c.37.2.8.22 1.2.07l12.4-7.17-2.9-2.9L3.18 23.76zm-1.1-20.3C2 3.7 2 4 2 4.35v15.3c0 .35.04.64.12.89l.06.06 8.57-8.58v-.2L2.08 3.4l-.02.06zm19.4 8.46l-2.72-1.57-3.06 3.06 3.07 3.07 2.74-1.58c.78-.45.78-1.53-.03-1.98zm-17.3 9.84l11.44-6.61-2.9-2.9-8.54 9.51z"/>
          </svg>
          Baixar no Google Play
        </a>
      </div>

      <p className="text-white/30 text-xs mt-6">
        Gratuito para baixar · Disponível para iOS e Android
      </p>
    </div>
  )
}
