import { Link } from 'react-router-dom'

// "Top Product Of the Week" kartı. Mavi kutu ve yazılar HTML; fotoğraf temizlenmiş halde.
// image: desktop görseli, mobileImage: mobil görseli, large: büyük (sol) kart
export default function EditorCard({
  image,
  mobileImage,
  title,
  buttonText,
  to,
  large = false,
  className = '',
}) {
  return (
    <article
      className={`relative flex flex-col justify-end overflow-hidden ${
        large ? 'h-[556px] lg:h-[572px]' : 'h-[398px]'
      } ${className}`}
    >
      <picture>
        <source media="(min-width: 1024px)" srcSet={image} />
        <img src={mobileImage} alt="" className="absolute inset-0 size-full object-cover" />
      </picture>

      <div
        className={`relative flex w-full flex-col items-start gap-[25px] bg-editor-overlay/77 px-10 pb-[37px] pt-[60px] ${
          large
            ? 'lg:w-[69%] lg:gap-[18px] lg:px-[65px] lg:pb-[42px] lg:pt-[62px]'
            : 'lg:w-[63%] lg:gap-[22px] lg:px-9 lg:pb-[30px] lg:pt-[42px]'
        }`}
      >
        <h3
          className={`max-w-[200px] text-h3 text-white ${
            large ? '' : 'lg:max-w-none lg:text-h4 lg:font-semibold'
          }`}
        >
          {title}
        </h3>
        <Link
          to={to}
          className="flex h-[52px] w-[198px] items-center justify-center rounded-[5px] border border-white text-btn uppercase text-white hover:bg-white/10"
        >
          {buttonText}
        </Link>
      </div>
    </article>
  )
}
