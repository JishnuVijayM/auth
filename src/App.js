import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Product from './pages/Product';
import UserForm from './pages/UserForm';
import Celender from './pages/Celender';
import Counter from './pages/Counter';
import Heading from './components/Heading';
import { useContext } from 'react';
import { CounterContext } from './context/CounterContext';


function App() {

  const {count } = useContext(CounterContext)

  return (
    <>
      <BrowserRouter>
      
        <Routes>

          <Route path='/' element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='pricing' element={<Pricing />} />

          <Route path="*" element={<>Page not found</>} />

          <Route path='item/:id' element={<Product />} />

          <Route path='create-user' element={<UserForm />} />
          <Route path=':mode/:id' element={<UserForm />} />

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
