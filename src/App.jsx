import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import AppLayout from './components/AppLayout'
import { ROUTES } from './constants/appConstants'
import HomePage from './pages/HomePage'
import React from 'react'
import DishManagerPage from './pages/DishManagerPage'
import EditDishPage from './pages/EditDishPage'

function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />}></Route>
          <Route path={ROUTES.DISH_MANAGER} element={<DishManagerPage />}></Route>
          <Route path={ROUTES.EDIT_DISH} element={<EditDishPage />}></Route>
        </Routes>
      </AppLayout>
    </BrowserRouter>
  )
}

export default App
