import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import {Registro} from './components/Registro/Registro.jsx'


import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Registro/>

  </StrictMode>,
)
