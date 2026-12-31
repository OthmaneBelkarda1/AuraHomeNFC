import { useCallback, useState } from 'react'
import Hero from './components/Hero'
import Cabinet from './components/Cabinet'
import Rooms from './components/Rooms'
import Closing from './components/Closing'
import ShareModal from './components/ShareModal'

/** NFC card as a room: pull the lamp cord, turn the cabinet, slide the doors open. */
export default function App() {
  const [shareOpen, setShareOpen] = useState(false)
  const openShare = useCallback(() => setShareOpen(true), [])
  const closeShare = useCallback(() => setShareOpen(false), [])
  return (
    <>
      <Hero onShare={openShare} />
      <main>
        <Cabinet />
        <Rooms />
      </main>
      <Closing />
      <ShareModal open={shareOpen} onClose={closeShare} />
    </>
  )
}
