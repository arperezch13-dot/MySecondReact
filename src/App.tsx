import MiniStore from './components/MiniStore/MiniStore'
import carritoLogo from './assets/107831.png'
import './components/MiniStore/MiniStore.css'
import Epstein from './components/Epstein/Epstein'
import './components/Epstein/Epstein.css'
import epstein from './assets/4546.avif'

function App() {

  return (
    <>
      <Epstein tittle="‘Really a lot of amazing beauty’: emails show how model scout connected Epstein with young women" imageSrc={epstein} description="Daniel Siad, facing allegation of rape in France, appears in more than 1,000 documents in latest declassified files." isActive={true} />
      <Epstein tittle="‘Really a lot of amazing beauty’: emails show how model scout connected Epstein with young women" imageSrc={epstein} description="Daniel Siad, facing allegation of rape in France, appears in more than 1,000 documents in latest declassified files." isActive={false} />
    </>
  )
}

export default App
