import { Route, Routes } from 'react-router-dom'
    import { Home } from '@wallet/ui'
import { Dashboard } from '@wallet/ui'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/dashboard' element={<Dashboard></Dashboard>}/>
    </Routes>
  )
}

export default App
