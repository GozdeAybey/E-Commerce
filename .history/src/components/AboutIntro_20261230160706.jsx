export default function AboutIntro() {
  return (
    <section className="flex justify-center py-[50px] lg:py-[55px]">
      <div className="flex w-[92%] max-w-[1152px] flex-col items-center gap-[60px] lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div className="flex flex-col items-center gap-[25px] text-center lg:w-[400px] lg:flex-none lg:items-start lg:text-left">
          <h6 className="text-paragraph text-danger">Problems trying</h6>
          <h3 className="max-w-[300px] text-h3 text-dark lg:max-w-none">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
          </h3>
        </div>
        <p className="max-w-[310px] text-paragraph text-muted lg:max-w-[530px] lg:pt-[43px]">
          Problems trying to resolve the conflict between the two major realms of Classical
          physics: Newtonian mechanics
        </p>
      </div>
    </section>
  )
}