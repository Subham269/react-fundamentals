import { useState,useEffect } from 'react'
import Call from './Card'
import Joke from './joke'
import Todo from './todo'
import Color from './colo'
function App()
{
  
  const [showPw,setHide] = useState(true)
  const [liked,isLiked] = useState(false)
  const [nom, nomLike] = useState(10)
  const [isVisible,setisVisible] = useState(true)
  const name="Subham"
  const [count, setCount]= useState(0)
  useEffect(()=> {
    document.title=`You have clicked ${count} times`
  }, [count])
  return (
    <div>
      <h1>Hello {name}</h1>
      <h2>Count : {count}</h2>
      <button onClick={()=> setCount(count+1)}>Add</button>
      <p>I am learning React</p>
      <button onClick={()=> setisVisible(!isVisible)}>{!isVisible?"Show":"Hide"}</button>
      { isVisible && <p>You can see me!</p>}
      <button onClick={() => {
        isLiked(!liked)
        nomLike(liked? nom - 1:nom +1)}
      }>{liked?"❤️ "+nom:"🤍 "+nom}</button>
      <p>
        <input type={showPw?"text":"password"}placeholder="Enter password"></input>
        <button onClick={()=> setHide(!showPw)}>{showPw?"Hide Password":"Show Password"}</button>
      </p>

      <Call name="Subham Saha" role="Front end developer"/>
      <Call name="John Doe" role="Frontend Developer" />
      <Call name="Jane Smith" role="Backend Developer" />
      <Joke/>
      <Todo/>
      <Color/>
    </div>
  )
}

export default App