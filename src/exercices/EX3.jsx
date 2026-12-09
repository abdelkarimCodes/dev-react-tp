import React,{ Component } from "react"
import { useState } from "react"

function Compteur(props){
    let [c,setc] = useState(props.c)
    return <>
    <p>Nombre de clics: {c}</p>
    <button onClick={()=>setc(c+1)}>incrémenter</button>
    </>
}

function MessageButton(props){
    let [m,setm] = useState(props.m)
    return <>
    <p>{m}</p>
    <button onClick={() => setm(m==='hello'?'salam':'hello')}>changer message</button>
    </>
}

let EX3 = (props) => {
    return <ul>
        <li><Compteur c={props.c}/></li>
        <li><MessageButton m={props.m}/></li>
    </ul>
}


export {EX3}