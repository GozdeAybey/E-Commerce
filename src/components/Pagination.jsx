// Sayfalama: First | 1 2 3 | Next (aktif sayfa mavi)
export default function Pagination({ page, totalPages, onChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const cell = 'flex h-[72px] items-center justify-center border-l border-stroke text-h6'

  return (
    <nav aria-label="Pagination" className="flex">
      <ul className="flex overflow-hidden rounded-md border border-stroke shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
        <li className="flex border-l-0">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => onChange(1)}
            className={`${cell} border-l-0 bg-[#F3F3F3] px-[26px] text-disabled`}
          >
            First
          </button>
        </li>
        {pages.map((p) => (
          <li key={p} className="flex">
            <button
              type="button"
              aria-current={p === page ? 'page' : undefined}
              onClick={() => onChange(p)}
              className={`${cell} w-[47px] ${p === page ? 'bg-primary text-white' : 'bg-white text-primary'}`}
            >
              {p}
            </button>
          </li>
        ))}
        <li className="flex">
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => onChange(Math.min(page + 1, totalPages))}
            className={`${cell} bg-white px-[26px] text-primary`}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  )
}
