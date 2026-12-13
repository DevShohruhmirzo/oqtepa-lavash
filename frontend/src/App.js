import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Banner from './components/banner/Banner';
import Footer from './components/footer/Footer';
import Home from './router/home/Home';
import Cart from './router/cart/Cart';
import Heart from './router/heart/Heart';
import SingleRoute from './router/singleRoute/SingleRoute';
import About from './router/about/About';
import Branch from './router/branch/Branch';
import Kontakt from './router/kontakt/Kontakt';
import Select from './router/select/Select';
import Profile from './router/profile/Profile';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/heart' element={<Heart/>} />
        <Route path='/singleRoute' element={<SingleRoute/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/branch' element={<Branch/>} />
        <Route path='/kontakt' element={<Kontakt/>} />
        <Route path='/select' element={<Select/>} />
        <Route path='/profile' element={<Profile/>} />
      </Routes>

      <Footer/>
    </div>
  );
}

export default App;
