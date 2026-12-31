import { useCallback, useState } from 'react'
import Hero from './components/Hero'
import Products from './components/Products'
import Categories from './components/Categories'
import Closing from './components/Closing'
import ShareModal from './components/ShareModal'

/** NFC card in the style of aurahome.ma: the room behind sliding doors, the products, the categories, then retail or wholesale. */
export default function App() {
  const [shareOpen, setShareOpen] = useState(false)
  const openShare = useCallback(() => setShareOpen(true), [])
  const closeShare = useCallback(() => setShareOpen(false), [])
  return (
    <>
      <Hero onShare={openShare} />
      <main>
        <Products />
        <Categories />
      </main>
      <Closing />
      <ShareModal open={shareOpen} onClose={closeShare} />
    </>
  )
}
