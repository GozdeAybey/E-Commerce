import { Link } from 'react-router-dom'
import workImage from '../assets/about-work.jpg'

// Mavi "Work with us" bölümü: desktop'ta sağda görsel, mobilde sadece metin
export default function WorkWithUs() {
  return (
    <section className="flex flex-col bg-label-blue text-white lg:h-[636px] lg:flex-row">
      <div className="flex flex-col items-center justify-center gap-[30px] px-[12%] py-[100px] text-center lg:w-[59%] lg:flex-none lg:items-start lg:py-0 lg:pl-[13.5%] lg:pr-0 lg:text-left">
        <h5 className="text-h5 uppercase">Work With Us</h5>
        <h2 className="max-w-[260px] text-h2 lg:max-w-none">Now Let’s grow Yours</h2>
        <p className="max-w-[300px] text-paragraph lg:max-w-[435px]">
          The gradual accumulation of information about atomic and small-scale behavior during the
          first quarter of the 20th
        </p>
        <Link
          to="/contact"
          className="flex h-[52px] w-[130px] items-center justify-center rounded-[5px] border border-white text-btn hover:bg-white/10"
        >
          Button
        </Link>
      </div>

      <div className="hidden flex-1 lg:flex">
        <img src={workImage} alt="" className="flex size-full object-cover" />
      </div>
    </section>
  )
}
