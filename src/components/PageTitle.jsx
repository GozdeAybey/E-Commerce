import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

// İç sayfa başlığı: üst etiket + büyük başlık + breadcrumb (Home > sayfa adı)
export default function PageTitle({ label, title, current }) {
  return (
    <section className="flex justify-center">
      <div className="flex w-[90%] max-w-[1050px] flex-col items-center gap-[30px] px-2 pb-[50px] pt-[75px] text-center lg:gap-[35px] lg:pb-[60px] lg:pt-[75px]">
        <h5 className="text-h5 uppercase text-muted">{label}</h5>
        <h1 className="max-w-[330px] text-h2 text-dark lg:max-w-none lg:text-h1">{title}</h1>
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-[15px] text-h6">
            <li className="flex">
              <Link to="/" className="text-dark hover:text-primary">
                Home
              </Link>
            </li>
            <li className="flex text-disabled">
              <ChevronRight size={16} />
            </li>
            <li className="flex text-muted" aria-current="page">
              {current}
            </li>
          </ol>
        </nav>
      </div>
    </section>
  )
}
