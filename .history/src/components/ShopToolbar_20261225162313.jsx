import { useState } from 'react'
import { ChevronDown, LayoutGrid, ListChecks } from 'lucide-react'

const sortOptions = ['Popularity', 'Price: Low to High', 'Price: High to Low', 'Newest']

// Sonuç sayısı, görünüm seçimi (grid/list), sıralama ve filtre butonu
export default function ShopToolbar({ total }) {
  const [view, setView] = useState('grid')

  const viewButton = (name, Icon, label) => (
    <button
      type="button"
      aria-label={label}
      aria-pressed={view === name}
      onClick={() => setView(name)}
      className={`flex size-[46px] items-center justify-center rounded-[5px] border border-stroke ${
        view === name ? 'text-dark' : 'text-muted'
      }`}
    >
      <Icon size={18} />
    </button>
  )

  return (
    <section className="flex justify-center py-[25px]">
      <div className="flex w-[90%] max-w-[1050px] flex-col items-center gap-[25px] lg:flex-row lg:justify-between lg:gap-6">
        <p className="text-h6 text-muted">Showing all {total} results</p>

        <div className="flex items-center gap-[15px]">
          <span className="pr-1 text-h6 text-muted">Views:</span>
          {viewButton('grid', LayoutGrid, 'Grid view')}
          {viewButton('list', ListChecks, 'List view')}
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-[15px]"
        >
          <div className="relative flex">
            <select
              aria-label="Sort products"
              className="h-[50px] w-[141px] appearance-none rounded-[5px] border border-stroke bg-light-gray pl-[18px] pr-10 text-paragraph text-muted outline-none focus:border-primary"
            >
              {sortOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
            />
          </div>
          <button
            type="submit"
            className="flex h-[50px] w-[94px] items-center justify-center rounded-[5px] bg-primary text-btn text-white hover:opacity-90"
          >
            Filter
          </button>
        </form>
      </div>
    </section>
  )
}
