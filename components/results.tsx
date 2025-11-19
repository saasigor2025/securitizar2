'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Award, Clock, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const images = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_04_alan-O0OcGRuvaKZhKa7tdojcfye1ASKdkW.webp',
    alt: 'Transformação dental - Antes e Depois'
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_03_alan-vnBx2W5BeJZrpPlq6p5xQwWLMET2hl.webp',
    alt: 'Implantes dentais - Antes e Depois'
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_02_alan-3Yb7ME55NUPqKce2Ssg7U5asrza83z.webp',
    alt: 'Resultado de implante - Antes e Depois'
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/img_01_alan-kaSPrdOosrPefmhT6RkAbXR3DONGSJ.webp',
    alt: 'Caso clínico - Antes e Depois'
  }
]

export function Results() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
  }

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-950 to-neutral-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-gradient-to-tl from-blue-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>
      
      <div className="relative max-w-6xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center space-y-4 sm:space-y-6 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            <span className="block text-orange-500 mb-2">A técnicas que estão aqui foram construídas</span>
            <span className="block text-white mb-2">ao longo de 25 anos de experiência,</span>
            <span className="block text-orange-500">em mais de 15.000 implantes realizados…</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-neutral-800">
            <div className="relative aspect-[4/3] sm:aspect-video bg-neutral-900">
              <Image
                src={images[currentIndex].src || "/placeholder.svg"}
                alt={images[currentIndex].alt}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            onClick={goToPrevious}
            variant="outline"
            size="icon"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-neutral-800/95 hover:bg-neutral-700 border-neutral-600 hover:border-orange-500/50 text-white rounded-full w-10 h-10 sm:w-12 sm:h-12 shadow-xl hover:shadow-orange-500/20 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
          <Button
            onClick={goToNext}
            variant="outline"
            size="icon"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-neutral-800/95 hover:bg-neutral-700 border-neutral-600 hover:border-orange-500/50 text-white rounded-full w-10 h-10 sm:w-12 sm:h-12 shadow-xl hover:shadow-orange-500/20 transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-orange-500 w-8 sm:w-12'
                    : 'bg-neutral-600 hover:bg-neutral-500 w-2'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 px-2">
          <div className="bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 backdrop-blur-sm border border-neutral-700/50 rounded-xl p-4 sm:p-6 text-center space-y-2 hover:border-orange-500/50 transition-all duration-300">
            <Award className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 mx-auto" />
            <p className="text-2xl sm:text-3xl font-bold text-white">25 anos</p>
            <p className="text-sm sm:text-base text-neutral-400">de experiência</p>
          </div>
          <div className="bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 backdrop-blur-sm border border-neutral-700/50 rounded-xl p-4 sm:p-6 text-center space-y-2 hover:border-orange-500/50 transition-all duration-300">
            <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 mx-auto" />
            <p className="text-2xl sm:text-3xl font-bold text-white">+15.000</p>
            <p className="text-sm sm:text-base text-neutral-400">implantes realizados</p>
          </div>
          <div className="bg-gradient-to-br from-neutral-800/80 to-neutral-900/80 backdrop-blur-sm border border-neutral-700/50 rounded-xl p-4 sm:p-6 text-center space-y-2 hover:border-orange-500/50 transition-all duration-300">
            <Clock className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500 mx-auto" />
            <p className="text-2xl sm:text-3xl font-bold text-white">90%</p>
            <p className="text-sm sm:text-base text-neutral-400">sem enxertos ósseos</p>
          </div>
        </div>

        {/* Text Content */}
        <div className="text-center space-y-6 sm:space-y-8 max-w-4xl mx-auto px-2">
          <p className="text-lg sm:text-xl lg:text-2xl text-neutral-200 leading-relaxed">
            Cada caso que você vê acima carrega um ponto em comum:
          </p>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent rounded-2xl blur-xl" />
            <div className="relative bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 backdrop-blur-sm border border-neutral-700/50 rounded-2xl p-6 sm:p-8 space-y-4">
              <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-orange-500 leading-tight">
                Resultados satisfatórios sem a necessidade de longos tratamentos,
              </p>
              <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-orange-500 leading-tight">
                sem meses de espera, sem retrabalhos dolorosos.
              </p>
              <p className="text-lg sm:text-xl lg:text-2xl text-neutral-300 leading-relaxed pt-4">
                Apenas com os procedimentos corretos, aplicados com técnicas de alta qualidade e precisão.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
