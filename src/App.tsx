import MiniStore from './components/MiniStore/MiniStore'
import carritoLogo from './assets/107831.png'
import './components/MiniStore/MiniStore.css'
import Epstein from './components/Epstein/Epstein'
import './components/Epstein/Epstein.css'
import epstein from './assets/4546.avif'

function App() {

  return (
    <>
      <img src={carritoLogo} alt="Carrito de compras" className="carrito-logo" />
      <MiniStore />
      <Epstein />
    </>
  )
}

export default App
