import { Button } from '@/components/ui/button'
import { AlertTriangle, XCircle, CheckCircle, Target } from 'lucide-react'

export function Introduction() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-neutral-900">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(251,146,60,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-500/5 to-transparent rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-5xl mx-auto">
        <div className="text-center space-y-8 sm:space-y-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight px-2">
            <span className="block text-orange-500 mb-2">Aprenda o</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300 mb-2">
              alicerce da implantodontia
            </span>
            <span className="block text-white mb-2">e realize tratamentos com mais</span>
            <span className="block text-orange-500">precisão e qualidade.</span>
          </h2>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 backdrop-blur-md border border-neutral-700/50 rounded-2xl p-6 sm:p-8 lg:p-12 shadow-2xl space-y-4 sm:space-y-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="flex-shrink-0 w-full sm:w-auto flex justify-center sm:block">
                  <div className="bg-orange-500/10 p-3 sm:p-4 rounded-xl border border-orange-500/20">
                    <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500" />
                  </div>
                </div>
                <div className="text-left space-y-4 sm:space-y-6 w-full">
                  <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                    Eu preciso ser sincero com você e isso pode soar desconfortável:
                  </p>
                  
                  <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                    Este não é mais um curso cheio de atalhos ou promessas vazias.
                  </p>
                  
                  <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                    Este é o <span className="text-orange-500 font-bold">protocolo essencial da implantodontia</span> para você conduzir seus tratamentos com mais <span className="text-orange-500 font-bold">precisão cirúrgica, velocidade e previsibilidade</span>, evitando enxertos ósseos em <span className="text-orange-500 font-bold">até 90% dos casos.</span>
                  </p>
                  
                  <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                    Mas se você quer avançar pulando etapas, tudo que eu disser não vai significar nada.
                  </p>
                  
                  <p className="text-neutral-200 text-base sm:text-lg leading-relaxed">
                    Se você é do grupo de profissionais que acredita que dominar zigomáticos sem conhecer a base da implantodontia vai transformar sua carreira… pode fechar essa página.
                  </p>
                  
                  <div className="flex items-start gap-3 pt-2 sm:pt-4">
                    <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-500 flex-shrink-0 mt-1" />
                    <p className="text-lg sm:text-xl font-bold text-red-400">
                      Esse protocolo não é para você.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 sm:pt-8">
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
      </div>
    </section>
  )
}
