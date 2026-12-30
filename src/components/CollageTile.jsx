// Collage içindeki tek görsel: desktop ve mobil için ayrı kırpılmış görsel
export default function CollageTile({ desktop, mobile, className = '' }) {
  return (
    <picture className={`flex ${className}`}>
      <source media="(min-width: 1024px)" srcSet={desktop} />
      <img src={mobile} alt="" className="flex size-full object-cover" />
    </picture>
  )
}
