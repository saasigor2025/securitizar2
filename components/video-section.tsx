import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'

export function VideoSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-neutral-900 to-neutral-950">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Confira o trecho de uma das aulas:
          </h3>
        </div>

        {/* Video Container */}
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-neutral-800">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/tZ5HVZlh47M"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <Button 
            asChild
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 sm:px-12 py-6 sm:py-8 text-base sm:text-lg font-bold rounded-xl shadow-2xl shadow-orange-500/50 transition-all duration-300 hover:scale-105 border-2 border-orange-400/50"
          >
            <a href="https://pay.hotmart.com/P102467770N?off=pkdlj2jw&hotfeature=51" target="_blank" rel="noopener noreferrer">
              QUERO REALIZAR IMPLANTES PREVISÍVEIS
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
