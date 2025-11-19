import { Button } from '@/components/ui/button'
import { CreditCard, DollarSign, Shield, Zap, Clock } from 'lucide-react'

export function Pricing() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-neutral-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-500/5 to-transparent rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-4xl mx-auto space-y-10 sm:space-y-12">
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-4">
            <div className="bg-orange-500/10 p-4 rounded-2xl border border-orange-500/20">
              <DollarSign className="w-10 h-10 sm:w-12 sm:h-12 text-orange-500" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white px-2">
            Qual o valor do investimento?
          </h2>
        </div>

        {/* Pricing Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent rounded-3xl blur-2xl" />
          <div className="relative bg-gradient-to-br from-neutral-800/90 to-neutral-900/90 border-2 border-orange-500/50 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl space-y-6 sm:space-y-8">
            {/* Installment Option */}
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="bg-orange-500/10 p-3 rounded-xl border border-orange-500/20">
                  <CreditCard className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500" />
                </div>
                <p className="text-neutral-300 text-lg sm:text-xl lg:text-2xl">Apenas</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white">
                  5x
                </p>
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-orange-500">
                  de R$332,13
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 sm:px-6 py-1 bg-neutral-800 text-neutral-400 text-base sm:text-lg rounded-full border border-neutral-700">ou</span>
              </div>
            </div>

            {/* Cash Option */}
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-3">
                <div className="bg-orange-500/10 p-3 rounded-xl border border-orange-500/20">
                  <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-orange-500" />
                </div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                  R$ 1500 à vista
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 sm:pt-6">
              <div className="flex items-center justify-center gap-2 bg-neutral-900/50 rounded-lg p-3 border border-neutral-700/50">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 flex-shrink-0" />
                <span className="text-neutral-300 text-xs sm:text-sm">Garantia 7 dias</span>
              </div>
              <div className="flex items-center justify-center gap-2 bg-neutral-900/50 rounded-lg p-3 border border-neutral-700/50">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 flex-shrink-0" />
                <span className="text-neutral-300 text-xs sm:text-sm">Acesso imediato</span>
              </div>
              <div className="flex items-center justify-center gap-2 bg-neutral-900/50 rounded-lg p-3 border border-neutral-700/50">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 flex-shrink-0" />
                <span className="text-neutral-300 text-xs sm:text-sm">100% online</span>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4 sm:pt-6">
              <Button 
                asChild
                size="lg"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-8 py-6 sm:py-7 lg:py-8 text-base sm:text-lg lg:text-xl font-bold rounded-xl shadow-2xl shadow-orange-500/50 transition-all duration-300 hover:scale-105 border-2 border-orange-400/50"
              >
                <a href="https://pay.hotmart.com/P102467770N?off=pkdlj2jw&hotfeature=51" target="_blank" rel="noopener noreferrer" className="whitespace-normal text-center leading-tight">
                  QUERO REALIZAR IMPLANTES PREVISÍVEIS
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
