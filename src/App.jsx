import { useState, Suspense, lazy } from "react"
import LoginForm from "./LoginForm"
// import User from "./User"
const Post = lazy(() => import("./User"))


function App() {
const [show,setShow] = useState(false)

  return (
    <>
    <button onClick={() => setShow(!show)}>show user</button>
    {show && (
      <Suspense fallback={<p>Loading POSt.......</p>}>
        <Post />
      </Suspense>
    )}
     
      <LoginForm />
    </>
  )
}

export default App
