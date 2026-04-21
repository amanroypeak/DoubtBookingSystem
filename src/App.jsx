import './App.css'
import { Outlet } from 'react-router-dom'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import { TeacherContextProvider } from './Components/Contexts/Context'
import { Teachers } from './assets/Use'
function App() {
  
  return (
    <>
    <TeacherContextProvider value={{ Teachers }}>
     <Header/>
     <Outlet/>
     <Footer/>
     </TeacherContextProvider>
    </>
  )
}

export default App
