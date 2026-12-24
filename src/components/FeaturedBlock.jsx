import weLove1 from '../assets/welove-1.jpg'
import weLove2 from '../assets/welove-2.jpg'

const paragraph =
  'Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics'

// "We love what we do" bölümü: görseller + metin
export default function FeaturedBlock() {
  return (
    <section className="flex justify-center py-20 lg:py-[80px]">
      <div className="flex w-full max-w-[1050px] flex-col-reverse items-center gap-[60px] lg:w-[84%] lg:flex-row lg:justify-center lg:gap-[90px]">
        <div className="flex w-[90%] gap-3 lg:w-auto lg:gap-4">
          <img src={weLove1} alt="" className="flex aspect-[217/498] w-[42%] object-cover lg:w-[217px]" />
          <img src={weLove2} alt="" className="flex aspect-[280/498] w-[54%] object-cover lg:w-[280px]" />
        </div>

        <div className="flex w-[68%] flex-col gap-[30px] lg:w-[430px] lg:flex-none">
          <h5 className="text-h5 text-primary">Featured Products</h5>
          <h2 className="max-w-[240px] text-h2 text-dark lg:max-w-none">We love what we do</h2>
          <p className="max-w-[350px] text-paragraph text-muted">{paragraph}</p>
          <p className="max-w-[350px] text-paragraph text-muted">{paragraph}</p>
        </div>
      </div>
    </section>
  )
}
