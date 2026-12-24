import EditorCard from './EditorCard'
import editor1 from '../assets/editor-1.jpg'
import editor2 from '../assets/editor-2.jpg'
import editor3 from '../assets/editor-3.jpg'
import editorM1 from '../assets/editor-m-1.jpg'
import editorM2 from '../assets/editor-m-2.jpg'
import editorM3 from '../assets/editor-m-3.jpg'

const cards = [
  { image: editor1, mobileImage: editorM1 },
  { image: editor2, mobileImage: editorM2 },
  { image: editor3, mobileImage: editorM3 },
]

export default function EditorPicks() {
  const [first, ...rest] = cards
  const common = { title: 'Top Product Of the Week', buttonText: 'Explore Items', to: '/shop' }

  return (
    <section className="flex justify-center pb-20 lg:pb-[100px]">
      <div className="flex w-[83%] max-w-[1184px] flex-col gap-[15px] lg:w-[82%] lg:flex-row">
        <EditorCard {...common} {...first} large className="lg:w-[51.6%] lg:flex-none" />
        <div className="flex flex-col gap-[15px] lg:flex-1 lg:gap-[22px]">
          {rest.map((card, i) => (
            <EditorCard
              key={i}
              {...common}
              {...card}
              className={i === 0 ? 'lg:h-[289px]' : 'lg:flex-1'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
