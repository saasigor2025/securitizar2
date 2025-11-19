import { CheckCircle2 } from 'lucide-react'

export function Invitation() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-neutral-900">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent" />
      
      <div className="relative max-w-6xl mx-auto space-y-16">
        {/* Main Heading */}
        <div className="text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
            <span className="text-white">AFINAL, O BÁSICO BEM FEITO</span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-orange-300">
              JÁ É MAIS QUE PERFEITO.
            </span>
          </h2>
        </div>

        {/* Invitation Box */}
        <div className="bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center leading-tight text-balance">
            <span className="text-orange-500">Eu quero te convidar a transformar seus protocolos e alcançar</span>
            <br />
            <span className="text-white">mais faturamento e previsibilidade nos resultados clínicos.</span>
          </h3>

          {/* Features List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
            <div className="flex items-start gap-4 bg-neutral-900/50 p-6 rounded-xl border border-neutral-700/50 shadow-lg">
              <CheckCircle2 className="w-7 h-7 text-orange-500 flex-shrink-0 mt-1" />
              <p className="text-lg sm:text-xl text-neutral-200 font-medium">
                A quantidade certa de implantes;
              </p>
            </div>

            <div className="flex items-start gap-4 bg-neutral-900/50 p-6 rounded-xl border border-neutral-700/50 shadow-lg">
              <CheckCircle2 className="w-7 h-7 text-orange-500 flex-shrink-0 mt-1" />
              <p className="text-lg sm:text-xl text-neutral-200 font-medium">
                A inclinação correta
              </p>
            </div>

            <div className="flex items-start gap-4 bg-neutral-900/50 p-6 rounded-xl border border-neutral-700/50 shadow-lg">
              <CheckCircle2 className="w-7 h-7 text-orange-500 flex-shrink-0 mt-1" />
              <p className="text-lg sm:text-xl text-neutral-200 font-medium">
                A seleção dos componentes e da prótese acrílica PF3;
              </p>
            </div>

            <div className="flex items-start gap-4 bg-neutral-900/50 p-6 rounded-xl border border-neutral-700/50 shadow-lg">
              <CheckCircle2 className="w-7 h-7 text-orange-500 flex-shrink-0 mt-1" />
              <p className="text-lg sm:text-xl text-neutral-200 font-medium">
                Nunca mais depender de enxertos ósseos;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
