import Image from 'next/image'

export function About() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-neutral-900">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-orange-500 mb-8">
            Mas, quem sou eu para dizer tudo isso?
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent rounded-3xl blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-neutral-800">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_1776_%281%29_%281%29-uVHBsWnuMv9PAEE5M9Cl4xWVwtUUlZ.webp"
                alt="Dr. Alan Jabbur"
                width={600}
                height={800}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <div className="bg-neutral-800/50 backdrop-blur-sm border border-neutral-700 rounded-2xl p-8 shadow-xl space-y-6">
              <p className="text-neutral-200 text-lg leading-relaxed">
                Sou dentista com mais de 25 anos de experiência, especialista em implantodontia, ortodontia e mestre em próteses.
              </p>
              
              <p className="text-neutral-200 text-lg leading-relaxed">
                E assim como muitos da minha profissão, transformar o meu atendimento foi uma necessidade.
              </p>
              
              <p className="text-neutral-200 text-lg leading-relaxed">
                Há 16 anos moro no interior do Espírito Santo e, no início, desenvolver bons tratamentos era muito importante para construir minha reputação como dentista.
              </p>
              
              <p className="text-neutral-200 text-lg leading-relaxed">
                Mas, eu ficava amarrado com pacientes cansados de passar por 6, 7, 8 consultas emocionalmente desconfortáveis para eles devido à perda óssea, enxertos e posicionamento de implantes pouco precisos.
              </p>
              
              <p className="text-neutral-200 text-lg leading-relaxed">
                Então, resolvi voltar para o básico da implantodontia e estudar técnica por técnica, para entregar o melhor resultado em qualquer novo caso.
              </p>
              
              <p className="text-neutral-200 text-lg leading-relaxed">
                Sabe aquela frase que você só precisa "fazer o arroz com feijão bem feito"? Realmente é verdade.
              </p>
              
              <p className="text-neutral-200 text-lg leading-relaxed">
                Após encarar a raiz do problema, transformei os meus atendimentos e hoje, minhas consultas são mais rápidas, meus casos menos invasivos, e minhas operações feitas com o máximo de conforto.
              </p>
              
              <p className="text-neutral-200 text-lg leading-relaxed">
                Com isso, eu aumentei minha carteira de clientes e o meu faturamento. Também ajudei mais de 500 dentistas a alcançarem o mesmo.
              </p>
              
              <p className="text-orange-500 text-xl font-bold leading-relaxed pt-4">
                Agora, também quero te levar a voltar para a sua essência como implantodontista e te ensinar todas as minhas técnicas através do "ALL ON FOUR" com aulas dinâmicas, objetivas, que vão elevar o seu nível no mercado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
