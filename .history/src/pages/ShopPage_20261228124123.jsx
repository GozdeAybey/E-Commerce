import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import BrandLogos from '../components/BrandLogos'
import CategoryCard from '../components/CategoryCard'
import Pagination from '../components/Pagination'
import ProductCard from '../components/ProductCard'
import ShopToolbar from '../components/ShopToolbar'
import category1 from '../assets/shop-category-1.jpg'
import category2 from '../assets/shop-category-2.jpg'
import category3 from '../assets/shop-category-3.jpg'
import category4 from '../assets/shop-category-4.jpg'
import category5 from '../assets/shop-category-5.jpg'
import productImage from '../assets/shop-product.jpg'

const categories = [category1, category2, category3, category4, category5].map((image, i) => ({
  id: i + 1,
  image,
  title: 'Cloths',
  itemCount: 5,
}))

const colors = ['bg-primary', 'bg-secondary', 'bg-alert', 'bg-dark']

// Tüm ürünler için aynı görsel kullanılıyor (asset)
const products = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  image: productImage,
  title: 'Graphic Design',
  department: 'English Department',
  oldPrice: '$16.48',
  price: '$6.48',
  colors,
}))

export default function ShopPage() {
  const [page, setPage] = useState(2)

  return (
    <div className="flex flex-col">
      {/* Başlık, breadcrumb ve kategoriler */}
      <section className="flex justify-center bg-light-gray">
        <div className="flex w-[90%] max-w-[1090px] flex-col gap-[60px] pb-[37px] pt-[49px] lg:gap-[30px] lg:pb-[47px] lg:pt-[30px]">
          <div className="flex flex-col items-center gap-[65px] lg:flex-row lg:justify-between lg:gap-4">
            <h3 className="text-h3 text-dark">Shop</h3>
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
                  Shop
                </li>
              </ol>
            </nav>
          </div>

          <ul className="flex flex-col items-center gap-[15px] lg:flex-row lg:items-stretch lg:gap-4">
            {categories.map(({ id, ...category }) => (
              <li key={id} className="flex w-full justify-center lg:flex-1">
                <CategoryCard {...category} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ShopToolbar total={products.length} />

      {/* Ürün listesi: desktop'ta 4'lü, mobilde tek sütun (ilk 4 ürün) */}
      <section className="flex justify-center pt-[70px] lg:pt-[72px]">
        <div className="flex w-[90%] max-w-[1050px] flex-wrap justify-center gap-x-8 gap-y-[55px]">
          {products.map(({ id, ...product }) => (
            <ProductCard
              key={id}
              {...product}
              imageClassName="aspect-[328/427] lg:aspect-[239/300]"
              className={`w-full max-w-[328px] lg:max-w-none lg:basis-[calc(25%-24px)] ${
                id > 4 ? 'hidden lg:flex' : 'flex'
              }`}
            />
          ))}
        </div>
      </section>

      <section className="flex justify-center pb-[48px] pt-[30px] lg:pt-[25px]">
        <Pagination page={page} totalPages={3} onChange={setPage} />
      </section>

      <BrandLogos compact />
    </div>
  )
}
