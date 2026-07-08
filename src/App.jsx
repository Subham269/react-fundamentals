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
      <nav>
        <Link to="/home">Home</Link>
        <Link to="/Cardpage">Cards</Link>
        <Link to="/joke">Joke!</Link>
        <Link to="/todo">Todo</Link>
        <Link to="/colo">Color</Link>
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