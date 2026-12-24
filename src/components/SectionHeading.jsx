// Ortalanmış bölüm başlığı: üst başlık + ana başlık + açıklama (Bestseller, Services için)
export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="flex flex-col items-center gap-2.5 text-center">
      <h4 className="text-h4 text-muted">{eyebrow}</h4>
      <h3 className="max-w-[260px] text-h3 uppercase text-dark lg:max-w-none">{title}</h3>
      <p className="max-w-[230px] text-paragraph text-muted lg:max-w-none">{description}</p>
    </div>
  )
}
