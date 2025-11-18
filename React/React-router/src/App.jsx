import {Router, Routes} from 'react-router-dom'
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
export default function App() {
  return (
    <div>
      <h1>WEL COME to REACT ROUTER</h1>
      <Navbar />
      <Routes>
      <Route path="/" element ={<Home />}></Route>
      <Route path="/About" element = {<About />}></Route>
      <Route path="/Contact" element = {<Contact />}></Route>
      </Routes>
    </div>
  )
}
