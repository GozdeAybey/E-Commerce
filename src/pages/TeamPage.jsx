import PageTitle from '../components/PageTitle'
import TeamCollage from '../components/TeamCollage'
import TeamCard from '../components/TeamCard'
import TrialCta from '../components/TrialCta'
import member1 from '../assets/team-member-1.jpg'
import member2 from '../assets/team-member-2.jpg'
import member3 from '../assets/team-member-3.jpg'
import member4 from '../assets/team-member-4.jpg'
import member5 from '../assets/team-member-5.jpg'
import member6 from '../assets/team-member-6.jpg'
import member7 from '../assets/team-member-7.jpg'
import member8 from '../assets/team-member-8.jpg'
import member9 from '../assets/team-member-9.jpg'

// Ekip listesi: isim, görev ve fotoğraf buradan değiştirilir.
// Gökhan'ın LinkedIn fotoğrafı ve ekip arkadaşlarının isimleri/fotoğrafları eklenince sadece bu dizi güncellenir.
const team = [
  { name: 'Gökhan Özdemir', profession: 'Project Manager', image: member4 },
  { name: 'Gözde Aybey', profession: 'Full Stack Developer', image: member1 },
  { name: 'Team Member 3', profession: 'Full Stack Developer', image: member2 },
  { name: 'Team Member 4', profession: 'Full Stack Developer', image: member3 },
  { name: 'Team Member 5', profession: 'Full Stack Developer', image: member5 },
  { name: 'Team Member 6', profession: 'Full Stack Developer', image: member6 },
  { name: 'Team Member 7', profession: 'Full Stack Developer', image: member7 },
  { name: 'Team Member 8', profession: 'Full Stack Developer', image: member8 },
  { name: 'Team Member 9', profession: 'Full Stack Developer', image: member9 },
]

export default function TeamPage() {
  return (
    <div className="flex flex-col">
      <PageTitle label="What we do" title="Innovation tailored for you" current="Team" />
      <TeamCollage />

      <section className="flex flex-col items-center gap-[60px] pb-[80px] pt-[80px] lg:gap-[85px] lg:pb-[40px] lg:pt-[110px]">
        <h2 className="max-w-[220px] text-center text-h2 text-dark lg:max-w-none">Meet Our Team</h2>
        <div className="flex w-[80%] max-w-[1035px] flex-col items-center gap-[80px] lg:w-[72%] lg:flex-row lg:flex-wrap lg:items-start lg:justify-between lg:gap-x-[30px] lg:gap-y-[130px]">
          {team.map(({ name, ...member }) => (
            <TeamCard
              key={name}
              name={name}
              {...member}
              className="w-full max-w-[329px] lg:max-w-none lg:basis-[calc(33.333%-20px)]"
            />
          ))}
        </div>
      </section>

      <TrialCta />
    </div>
  )
}
