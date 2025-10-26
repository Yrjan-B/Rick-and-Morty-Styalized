import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage';
import imageNav from './assets/reactLogo.svg'
import LocationsPage from './pages/LocationsPage';

function App() {

  return (
    <BrowserRouter>
      <div className='min-h-screen'>

        <nav className='flex justify-between w-screen h-15 items-center'>
          <div className='m-5 animate-spin [animation-duration:3s]'>
            <img src={imageNav} />
          </div>

          <div className='space-x-3 '>
            <Link to={"/"} className=' text-white hover:bg-white hover:text-black rounded-xl font-bold p-2'> Home </Link>
            <Link to={"/locations"} className='  text-white hover:bg-white hover:text-black rounded-xl font-bold p-2'>Locations</Link>
            <Link to={"/aboutUs"} className=' text-white hover:bg-white hover:text-black rounded-xl font-bold p-2 mr-10'> About us </Link>
          </div>

        </nav>

        <Routes>

          <Route path='/'
            element={
              <HomePage></HomePage>
            }
          ></Route>

          <Route path='/locations'
            element={
              <LocationsPage></LocationsPage>
            }
          ></Route>


        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App
