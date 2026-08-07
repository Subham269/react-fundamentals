import {useState} from 'react'

function Color()
{
    const [color,setColor]=useState("white");
    const [value,setValue]=useState('')
    return (
        <>
            <div style={{backgroundColor: color, minHeight:"100vh"}} >
                <input className="border border-gray-300 rounded-lg px-4 w-96 text-center py-2 mr-10" type="text" placeholder="Enter color name or Hex Code"
                onChange={event=>{setValue(event.target.value)
                }}
                />
                <button className="ml-1 border px-4 py-2 border-gray-300 text-center rounded-lg shadow-md w-24" onClick={()=> setColor(value)}>Change!</button>
                <p>Current color: {color}</p>
            </div>
        </>
    )
}

export default Color