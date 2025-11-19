import { Button } from '@/components/ui/button'
import { BookOpen, Brain, Cpu, Gift, PlayCircle, Scissors, Users, Wrench, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Scissors,
    text: 'Ancoragem em osso remanescente na região anterior;'
  },
  {
    icon: Users,
    text: 'Mandíbulas;'
  },
  {
    icon: Wrench,
    text: 'Fase protética;'
  },
  {
    icon: Brain,
    text: 'Planejamento reverso na prática;'
  },
  {
    icon: Cpu,
    text: 'Treinamento prototipagem hands-on;'
  },
  {
    icon: BookOpen,
    text: 'Planejamento reverso na prática'
  },
  {
    icon: PlayCircle,
    text: 'Cirurgias gravadas + dicas exclusivas;'
  },
  {
    icon: Sparkles,
    text: 'Crie sua prototipagem com o Blue Sky Plan.'
  }
]

export function WhatYouGet() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
      </div>
      
      <div className="relative max-w-6xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="bg-orange-500/10 p-4 rounded-2xl border border-orange-500/20">
              <Gift className="w-10 h-10 sm:w-12 sm:h-12 text-orange-500" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white px-2">
            O que você vai receber?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent rounded-xl blur-lg group-hover:blur-xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
              <div className="relative bg-gradient-to-br from-neutral-800/90 to-neutral-900/90 border border-neutral-700/50 rounded-xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:scale-105 hover:border-orange-500/50 h-full">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="bg-orange-500/10 p-3 sm:p-4 rounded-xl border border-orange-500/20 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 transition-all duration-300">
                    <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500" />
                  </div>
                  <p className="text-neutral-200 text-sm sm:text-base leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bonus Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent rounded-3xl blur-2xl" />
          <div className="relative bg-gradient-to-br from-orange-900/30 via-neutral-800/50 to-neutral-900/50 backdrop-blur-sm border-2 border-orange-500/50 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl">
            <div className="flex flex-col items-center gap-4 mb-6 sm:mb-8">
              <div className="bg-orange-500/20 p-4 rounded-2xl border border-orange-500/30">
                <Gift className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-orange-500 text-center px-2">
                + BÔNUS EXCLUSIVO: PROTOTIPAGEM DE MAXILA
              </h3>
            </div>

            <div className="space-y-4 sm:space-y-6 max-w-4xl mx-auto">
              <p className="text-neutral-200 text-base sm:text-lg lg:text-xl leading-relaxed text-center px-2">
                Esse bônus sozinho já poderia ser vendido como um curso à parte, mas aqui ele está incluído para você sair do básico já com um diferencial que a maioria dos dentistas não domina.
              </p>
              
              <p className="text-neutral-200 text-base sm:text-lg lg:text-xl leading-relaxed text-center px-2">
                Com a prototipagem de maxila/mandíbula, você planeja e simula cada detalhe antes da cirurgia, reduzindo erros, retrabalhos e já sabendo exatamente o que fazer na hora da execução.
              </p>
              
              <div className="bg-neutral-900/50 rounded-xl p-4 sm:p-6 border border-orange-500/30">
                <p className="text-orange-500 text-lg sm:text-xl lg:text-2xl font-bold text-center">
                  - Consultas | - Desconforto | + resultados rápidos.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-6 sm:pt-8">
          <Button 
            asChild
            size="lg"
            className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-10 lg:px-12 py-5 sm:py-6 lg:py-8 text-sm sm:text-base lg:text-lg font-bold rounded-xl shadow-2xl shadow-orange-500/50 transition-all duration-300 hover:scale-105 border-2 border-orange-400/50"
          >
            <a href="https://pay.hotmart.com/P102467770N?off=pkdlj2jw&hotfeature=51" target="_blank" rel="noopener noreferrer" className="whitespace-normal sm:whitespace-nowrap text-center leading-tight">
              QUERO REALIZAR IMPLANTES PREVISÍVEIS
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
