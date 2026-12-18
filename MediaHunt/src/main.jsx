import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom';
import './index.css'
import store from './store.js'
import App from './App.jsx'
import { Provider } from 'react-redux'

const router = createBrowserRouter(createRoutesFromElements(
  <Route>
    <Route path='/' element={<App />} />
  </Route>
))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
