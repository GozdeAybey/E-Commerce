import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'
import p1 from '../assets/product-1.jpg'
import p2 from '../assets/product-2.jpg'
import p3 from '../assets/product-3.jpg'
import p4 from '../assets/product-4.jpg'
import p5 from '../assets/product-5.jpg'
import p6 from '../assets/product-6.jpg'
import p7 from '../assets/product-7.jpg'
import p8 from '../assets/product-8.jpg'
import p9 from '../assets/product-9.jpg'
import p10 from '../assets/product-10.jpg'

const images = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10]

const products = images.map((image, i) => ({
  id: i + 1,
  image,
  title: 'Graphic Design',
  department: 'English Department',
  oldPrice: '$16.48',
  price: '$6.48',
}))

export default function BestSellers() {
  return (
    <section className="flex flex-col items-center gap-[70px] pb-20 pt-10 lg:pb-[60px] lg:pt-20">
      <SectionHeading
        eyebrow="Featured Products"
        title="Bestseller Products"
        description="Problems trying to resolve the conflict between"
      />

      <div className="flex w-[90%] max-w-[1050px] flex-wrap justify-center gap-x-[30px] gap-y-5 lg:gap-y-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            // Mobilde ilk 5 ürün, desktop'ta 10 ürün (2 sıra x 5)
            className={`w-full max-w-[295px] lg:max-w-none lg:basis-[calc(20%-24px)] ${
              product.id > 5 ? 'hidden lg:flex' : 'flex'
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        className="flex h-[52px] w-[256px] items-center justify-center rounded-[5px] border border-primary text-btn uppercase text-primary hover:bg-primary hover:text-white"
      >
        Load More Products
      </button>
    </section>
  )
}
