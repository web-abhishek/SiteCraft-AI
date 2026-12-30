import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom"
import Home from "./pages/Home"
import useGetCurrentUser from "./hooks/useGetCurrentUser"
import { useSelector } from "react-redux"
import Dashboard from "./pages/Dashboard"
import Generate from "./pages/Generate"
import Editor from "./pages/Editor"

export const serverUrl="http://localhost:3000"

function App() {
  useGetCurrentUser()
  const userData = useSelector((store)=>store.user.userData);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} ></Route>
        <Route path="/dashboard" element={userData ? <Dashboard/> : <Home/> }></Route>
        <Route path="/generate" element={userData ? <Generate/> : <Home/>}></Route>
        <Route path="/editor/:id" element={userData ? <Editor/> : <Home/>} ></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
