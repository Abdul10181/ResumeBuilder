
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import ResumeGeneratorPage from './pages/ResumeGeneratorPage'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'
import Header from './components/Header'
import Footer from './components/Footer'
import Form from './components/Form'

function App() {

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/resume' element={<ResumeGeneratorPage/>}/>
        <Route path='/history' element={<History/>}/>
        <Route path='/*' element={<PageNotFound/>}/>
        <Route path='/form' element={<Form/>}/>
      </Routes>
    <Footer/>
    </>
  )
}

export default App
