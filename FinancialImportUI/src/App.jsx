import './App.css'
import { Button } from '@mui/material'
import ButtonUsage from './components/ButtonUsage'

function App() {

  return (
    <>
      <h1>Financial Import Hub</h1>

      <Button variant="contained">
        Upload Financial File
      </Button>

      <ButtonUsage />
      
    </>
  )
}

export default App
