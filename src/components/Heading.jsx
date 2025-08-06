import React from 'react'
import './Heading.css'

function Heading(props) {


    return (
        <>
            {/* <h1 className='main'>{props.label ? props.label : "Demo"}</h1> */}
            <h1 style={{color : props.color}}>{props.count}.{props.label || "Demo"}</h1>

        </>
    )
}

export default Heading