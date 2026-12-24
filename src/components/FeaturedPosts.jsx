import PostCard from './PostCard'
import BlogCard from './BlogCard'
import post1 from '../assets/post-1.jpg'
import post2 from '../assets/post-2.jpg'
import blog1 from '../assets/blog-1.jpg'
import blog2 from '../assets/blog-2.jpg'

export default function FeaturedPosts() {
  return (
    <section className="flex flex-col items-center gap-[70px] py-20 lg:gap-[90px] lg:pb-[100px]">
      <div className="flex flex-col items-center gap-2.5 text-center">
        <h6 className="text-h6 text-primary">Practice Advice</h6>
        <h2 className="text-h2 text-dark">Featured Posts</h2>
      </div>

      {/* Desktop kartları */}
      <div className="hidden w-[90%] max-w-[1050px] justify-between gap-10 lg:flex">
        <PostCard image={post1} />
        <PostCard image={post2} />
      </div>

      {/* Mobil kartları */}
      <div className="flex w-[80%] flex-col gap-8 lg:hidden">
        <BlogCard image={blog1} />
        <BlogCard image={blog2} />
      </div>
    </section>
  )
}
