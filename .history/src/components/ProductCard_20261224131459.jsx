import { Link } from 'react-router-dom'

// Bestseller listesindeki ürün kartı (tekrar eden bileşen)
export default function ProductCard({ image, title, department, oldPrice, price, className = '' }) {
  return (
    <article className={`flex flex-col ${className}`}>
      <Link to="/shop" className="flex w-full">
        <img
          src={image}
          alt={title}
          className="flex aspect-[294/360] w-full object-cover lg:aspect-[183/238]"
        />
      </Link>
      <div className="flex flex-col items-center gap-3.5 px-2 pb-[35px] pt-[25px] text-center">
        <h5 className="text-h5 text-dark">{title}</h5>
        <h6 className="text-h6 whitespace-nowrap text-muted">{department}</h6>
        <p className="flex items-center gap-[5px] text-h5">
          <span className="text-disabled">{oldPrice}</span>
          <span className="text-secondary">{price}</span>
        </p>
      </div>
    </article>
  )
}
