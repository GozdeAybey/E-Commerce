import AboutHero from '../components/AboutHero'
import AboutIntro from '../components/AboutIntro'
import StatsSection from '../components/StatsSection'
import VideoSection from '../components/VideoSection'
import TeamSection from '../components/TeamSection'
import ClientsSection from '../components/ClientsSection'
import WorkWithUs from '../components/WorkWithUs'

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <AboutHero />
      <AboutIntro />
      <StatsSection />
      <VideoSection />
      <TeamSection />
      <ClientsSection />
      <WorkWithUs />
    </div>
  )
}
