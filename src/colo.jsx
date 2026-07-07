import {useState} from 'react'

function Color()
{
    const [color,setColor]=useState("white");
    const [value,setValue]=useState('')
    return (
        <>
            <div style={{backgroundColor: color, minHeight:"100vh"}}>
                <input type="text" placeholder="Enter color name or Hex Code"
                onChange={event=>{setValue(event.target.value)
                }}
                />
                <button onClick={()=> setColor(value)}>Change!</button>
                <p>Current color: {color}</p>
            </div>
        </>
    )
}

export default Color