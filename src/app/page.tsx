import OpeningOverlay from '@/components/OpeningOverlay'
import IntroSection from '@/components/sections/IntroSection'
import PhotoGallery from '@/components/sections/PhotoGallery'
import Quote from '@/components/sections/Quote'
import TheLetter from '@/components/sections/TheLetter'
import FinalAsk from '@/components/sections/FinalAsk'

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-background overflow-x-hidden">
      <OpeningOverlay />
      <div className="flex flex-col">
        <IntroSection />
        <PhotoGallery />
        <Quote />
        <TheLetter />
        <FinalAsk />
      </div>
    </main>
  )
}
