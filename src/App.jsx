import {Routes, Route, Link } from 'react-router-dom'
import CardPage from './Cardpage'
import Home from './home'
import Joke from './joke'
import Todo from './todo'
import Color from './colo'
function App()
{
  return (
    <div>
      <nav className="gap-6 flex items center px-4 py-2 ">
        <Link className="text-blue-500 hover:text-blue-700 hover:underline font-medium" to="/home">Home</Link>
        <Link className="text-blue-500 hover:text-blue-700 hover:underline font-medium"to="/Cardpage">Cards</Link>
        <Link className="text-blue-500 hover:text-blue-700 hover:underline font-medium" to="/joke">Joke!</Link>
        <Link className="text-blue-500 hover:text-blue-700 hover:underline font-medium"to="/todo">Todo</Link>
        <Link className="text-blue-500 hover:text-blue-700 hover:underline font-medium" to="/colo">Color</Link>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/Cardpage" element={<CardPage/>}></Route>
        <Route path="/joke" element={<Joke/>}></Route>
        <Route path="/todo" element={<Todo/>}></Route>
        <Route path="/colo" element={<Color/>}></Route>
      </Routes>
    </div>
  )
}

export default App