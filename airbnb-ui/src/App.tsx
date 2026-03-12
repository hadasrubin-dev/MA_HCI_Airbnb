import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AirbnbHome } from './components/AirbnbHome'
import { RoomProfile } from './components/RoomProfile'
import { AIAssistantProvider } from './context/AIAssistantContext'
import { AIAssistantBubble } from './components/AIAssistantBubble'

function AppInner() {
  return (
    <BrowserRouter>
      <>
        <Routes>
          <Route path="/" element={<AirbnbHome />} />
          <Route path="/rooms/:id" element={<RoomProfile />} />
        </Routes>
        <AIAssistantBubble />
      </>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AIAssistantProvider>
      <AppInner />
    </AIAssistantProvider>
  )
}

export default App
