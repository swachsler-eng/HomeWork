import { Outlet } from 'react-router'
import './App.css'
import Header from './Header.jsx'
import SideBar from './SideBar.jsx'

function App() {
  return (
    <>
      <Header />
      <div className='main'>
        <SideBar />
        <div className='blog'>
          <Outlet  />
        </div>
      </div>

    </>
  )
}

export default App
