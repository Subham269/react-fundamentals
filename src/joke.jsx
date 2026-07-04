import {useState,useEffect } from 'react'

function Joke()
{
    const [joke,setJoke] = useState(null);
    function fetchJoke()
    {
        fetch('https://official-joke-api.appspot.com/random_joke')
        .then(response => response.json())
        .then(data => setJoke(data))
        .catch(err => console.log(err))
    }
    useEffect(()=> {
        fetchJoke()
    },[])    
    return (
        <div>
            <h1>Random Joke</h1>
             {joke ? (
                <div>
                    <p>{joke.setup}</p>
                    <p>{joke.punchline}</p>
                </div>
            ) :(<div>
                <p>Loading...</p>
                </div>
                )
            }
            <button onClick={()=>fetchJoke()}>New Joke!</button>
        </div>
    )
}

export default Joke