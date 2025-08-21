import { Route, Routes } from 'react-router-dom'
import './App.css'
import TouchPage from './page/touch-page'
import PlaceChoice from './page/placeChoice-page'
import Layout from './page/Layout'

function App() {
  return(
    <>
    <div className='desktop-container'>
      <Routes>
        <Route index element={<TouchPage/>}/>
        <Route path='/' element={<Layout/>}>
          <Route path='/manuChoice' element={<PlaceChoice/>}/>
        </Route>
      </Routes>
    </div>
    </>
  )
}

export default App
