import { ShieldCheck } from 'lucide-react'

export function Guarantee() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent rounded-3xl blur-2xl" />
          <div className="relative bg-gradient-to-br from-neutral-800 to-neutral-900 border-2 border-green-500/50 rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="text-center space-y-8">
              <div className="flex justify-center">
                <div className="bg-green-500/10 p-6 rounded-full">
                  <ShieldCheck className="w-16 h-16 sm:w-20 sm:h-20 text-green-500" />
                </div>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-500">
                GARANTIA INCONTESTÁVEL DE 7 DIAS
              </h2>
              
              <p className="text-xl sm:text-2xl text-neutral-200 leading-relaxed max-w-2xl mx-auto text-balance">
                Acesse, assista e, se não for o que você esperava, <span className="text-green-500 font-bold">tenha 100% do seu dinheiro de volta.</span> Basta chamar o meu suporte!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
