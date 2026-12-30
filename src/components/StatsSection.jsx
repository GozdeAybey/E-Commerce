const stats = [
  { value: '15K', label: 'Happy Customers' },
  { value: '150K', label: 'Monthly Visitors' },
  { value: '15', label: 'Countries Worldwide' },
  { value: '100+', label: 'Top Partners' },
]

export default function StatsSection() {
  return (
    <section className="flex justify-center py-[90px] lg:py-[95px]">
      <ul className="flex w-[90%] max-w-[1080px] flex-col items-center gap-[70px] lg:flex-row lg:justify-between lg:gap-8">
        {stats.map(({ value, label }) => (
          <li key={label} className="flex flex-col items-center gap-[10px] text-center lg:flex-1">
            <span className="text-h1 text-dark">{value}</span>
            <span className="text-h6 text-muted">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
