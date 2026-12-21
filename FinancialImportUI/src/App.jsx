import './App.css'
import { Button } from '@mui/material'
import Navbar from './components/Navbar'

function App() {

  return (
    <>
      <Navbar />

      <h1>Financial Import Hub</h1>

      <Button variant="contained">
        Upload Financial File
      </Button>

      
    </>
  )
}

export default App
