import React,{ Component, useState } from "react"

let A = React.createElement("h1", {}, "titre")

class Voiture extends Component{
    render() {
        return <p>paragraphe</p>
    }
}

function Afficher(){
    return <textarea>message</textarea> 
}

let Ajouter = () => <button>click</button>

let T = ["Oujda","Casa","Rabat"]
let li = T.map((v,i) => React.createElement("li",{},v))
let ul = React.createElement("ul",{},li)

function Eleve(props){
    return(
        <>
            <p>votre note est {props.note}</p>
            {(props.note<18)?"not good":"good"}
        </>
    )
}

function ListeMod({T}){
    let [L,setL] = useState(T)
    return <>
    {L.map((v,i)=><p key={i}>{v}</p>)}
    <button onClick={()=>setL(L.map((v,i)=> {
    if (v < 2) return v + ' not prime';
    for (i = 2; i < v; i++){
        if (v % i == 0) return v+' not prime';
    }
    return v+' prime';
    }))}>is it prime?</button>
    </>
}

let exemples = {A, Voiture, Afficher, Ajouter, ul, Eleve, ListeMod}
export default exemples