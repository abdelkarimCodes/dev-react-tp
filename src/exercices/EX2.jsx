import React, { Component } from "react"

let HelloWorld = () => <h1>Hello World !</h1>

let Greeting = ({prenom}) => <p>Bonjour, {prenom} !</p>

let Profil = ({nom, image}) => <p>{nom} <img src={image} style={{ width: "20%" }} /></p>

let Voiture = ({marque, modéle, couleur }) => <p>Voiture: {marque} {modéle}, Couleur: {couleur}</p>

let ListeCourses = ({T}) => {
    return <>
        <h2>Liste de courses</h2>
        <ul>
            {T.map((v, i) => <li key={i}>{v.nom}</li>)}
        </ul>
    </>
}

let EX2 = { HelloWorld, Greeting, Profil, Voiture, ListeCourses }
export default EX2