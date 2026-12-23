import { Outlet } from 'react-router'
import './App.css'
import Header from './Header.jsx'
import SideBar from './SideBar.jsx'

function App() {
  return (
    <>
      <Header />
      <SideBar />
      <Outlet />
    </>
  )
}

export default App
