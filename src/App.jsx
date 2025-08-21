import { Route, Routes } from 'react-router-dom'
import './App.css'
import TouchPage from './page/touch-page'

function App() {
  return(
    <>
    <div className='desktop-container'>
      <Routes>
        <Route index element={<TouchPage/>}/>
      </Routes>
    </div>
    </>
  )
}

export default App
