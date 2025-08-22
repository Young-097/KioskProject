import { Route, Routes } from 'react-router-dom'
import './App.css'
import TouchPage from './page/touch-page'
import PlaceChoice from './page/placeChoice-page'
import Layout from './layout/Layout'
import MenuChoice from './page/menuChoice-page'
import TranslationLayout from './layout/TranslationLayout'
import OrderCheck from './page/orderCheck-page'

function App() {
  return(
    <>
      <div className='desktop-container'>
        <Routes>
          <Route index element={<TouchPage/>}/>
          <Route path='/' element={<Layout/>}>
            <Route path='/placeChoice' element={<PlaceChoice/>}/>
            <Route path='/' element={<TranslationLayout/>}>
              <Route path='/menuChoice' element={<MenuChoice/>}/>
              <Route path='/orderCheck' element={<OrderCheck/>}/>
            </Route>
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App
