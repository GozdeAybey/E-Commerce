import { Link } from 'react-router-dom'

// Bestseller listesindeki ürün kartı (tekrar eden bileşen)
export default function ProductCard({
  image,
  title,
  department,
  oldPrice,
  price,
  colors,
  imageClassName = 'aspect-[294/360] lg:aspect-[183/238]',
  className = '',
}) {
  return (
    <article className={`flex flex-col ${className}`}>
      <Link to={`/product/${id}`} className="flex w-full">
        <img
          src={image}
          alt={title}
          className={`flex w-full object-cover ${imageClassName}`}
        />
      </Link>
      <div className="flex flex-col items-center gap-3.5 px-2 pb-[35px] pt-[25px] text-center">
        <h5 className="text-h5 text-dark">          
        <Link to={`/product/${id}`} className="hover:text-primary">
                  {title}
        </Link></h5>
        <h6 className="text-h6 whitespace-nowrap text-muted">{department}</h6>
        <p className="flex items-center gap-[5px] text-h5">
          <span className="text-disabled">{oldPrice}</span>
          <span className="text-secondary">{price}</span>
        </p>
        {colors && (
          <ul className="flex items-center gap-[5px]">
            {colors.map((color) => (
              <li key={color} className={`flex size-4 rounded-full ${color}`} />
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
