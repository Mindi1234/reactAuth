import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductsList from './components/ProductsList'
import { fetchProducts } from './service/products'
import { login } from './service/auth'
import { logout } from './service/auth'
import { register } from './service/auth'

function App() {

  const handleRegister = async () => {
    const res = await register("newuser", "newpass@");
    console.log("Register result:", res);
};

  return (
    <>
    {/* <ProductsList></ProductsList> */}
    <button onClick={fetchProducts}>get products</button>
    <button onClick={async () => {
    const res = await login("mimi", "123@");
    console.log("Login result:", res);
}}>
  Login
</button>
    <button onClick={handleRegister}>Register</button>
    <button onClick={logout}>Logout</button>
    </>
  )
}

export default App
