import TeamCard from './TeamCard'
import team1 from '../assets/about-team-1.jpg'
import team2 from '../assets/about-team-2.jpg'
import team3 from '../assets/about-team-3.jpg'

const team = [team1, team2, team3].map((image, i) => ({
  id: i + 1,
  image,
  name: 'Username',
  profession: 'Profession',
}))

export default function TeamSection() {
  return (
    <section className="flex flex-col items-center gap-[45px] pb-[100px] pt-[60px] lg:gap-[110px] lg:pb-[140px] lg:pt-[110px]">
      <div className="flex flex-col items-center gap-2.5 text-center">
        <h2 className="max-w-[220px] text-h2 text-dark lg:max-w-none">Meet Our Team</h2>
        <p className="max-w-[260px] text-paragraph text-muted lg:max-w-[470px]">
          Problems trying to resolve the conflict between the two major realms of Classical
          physics: Newtonian mechanics
        </p>
      </div>

      <div className="flex w-[80%] max-w-[1035px] flex-col items-center gap-[70px] lg:w-[72%] lg:flex-row lg:items-start lg:justify-between lg:gap-[30px]">
        {team.map(({ id, ...member }) => (
          <TeamCard key={id} {...member} className="w-full max-w-[329px] lg:max-w-none lg:flex-1" />
        ))}
      </div>
    </section>
  )
}
