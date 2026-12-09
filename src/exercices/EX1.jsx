import React, { Component } from "react"

let x = <h1>hello {new Date().toDateString()}</h1>
let y = <h2>somme={10 + 20}</h2>
let d = <div>{x} {y} <h3>{"salam"}</h3></div>

let A = (props) => <h1>salut {props.nom} {props.age} </h1>

let Liste = (props) => {
    let T = ["Oujda", "Casa", "Rabat"]
    return (
        <ul style={{ color: props.color }}>
            {T.map((v, i) => <li key={i}>{v}</li>)}
        </ul>)
}
let EX1 = { d, A, Liste }
export default EX1