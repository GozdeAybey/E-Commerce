import BrandLogos from './BrandLogos'

export default function ClientsSection() {
  return (
    <section className="flex flex-col items-center gap-[60px] bg-light-gray py-20 lg:gap-[70px]">
      <div className="flex flex-col items-center gap-[25px] text-center">
        <h2 className="max-w-[240px] text-h2 text-dark lg:max-w-none">Big Companies Are Here</h2>
        <p className="max-w-[300px] text-paragraph text-muted lg:max-w-[470px]">
          Problems trying to resolve the conflict between the two major realms of Classical
          physics: Newtonian mechanics
        </p>
      </div>
      <BrandLogos bare />
    </section>
  )
}
