import React from "react";
import './../styles/App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Products from "./Products";
import data from "../menuData"
import ProductPage from "./ProductPage";




const route = createBrowserRouter([
  {
    path: "/",
    element: <Products data={data} />
  },
  {
    path: "/items/:id",
    element: <ProductPage data={data} />
  }
])

const App = () => {
  return (
    <div>
      <RouterProvider router={route} />
    </div>
  )
}

export default App
