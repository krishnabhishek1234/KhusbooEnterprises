import {Routes,Route} from 'react-router-dom'
import Home from "./pages/Home"
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Cart from './pages/Cart'
import ForgetPassword from './pages/forgetPassword'

function App() {
  return (
    <div >
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/cart' element={<Cart/>}></Route>
        <Route path='/forgetPassword' element={<ForgetPassword/>}></Route>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
