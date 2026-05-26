import './App.css'
import { UserContextProvider } from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {
  
  return (
    <UserContextProvider>
      <h1>React Context API Project by Hitesh Choudhary</h1>
      <h3>Bare minimum login form</h3>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
