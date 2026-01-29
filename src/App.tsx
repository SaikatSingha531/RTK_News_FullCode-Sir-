import { RouterProvider } from 'react-router-dom'
import './App.css'
import Routes from './Routes/Routes'
import ReduxProvider from './Hooks/utils/ReduxProvider'
import { Toaster } from 'sonner'

function App() {

  return (
    <>
      <ReduxProvider>
        <Toaster position='top-right' richColors closeButton/>
        <RouterProvider router={Routes} />
      </ReduxProvider>
    </>
  )
}

export default App
