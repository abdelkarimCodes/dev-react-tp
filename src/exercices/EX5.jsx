import { useEffect, useState } from "react";

function Users(){
    let [users, setUsers] = useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => setUsers(data));
    },[])

    return <div style={{display: "flex",flexWrap:"wrap", gap:"10px"}}>
            {users.map((user)=>(
                <div key={user.id} style={{border:"1px solid black", padding:"10px", width:"250px"}}>
                    <p>Name: {user.name}</p>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>
                    <p>Adresse: {user.address.street},{user.address.city}</p>
                </div>
            ))}
        </div>
    
}

function Inscription() {
    let [nom, setNom] = useState("");
    let [residence, setResidence] = useState("");
    let [email, setEmail] = useState("");
    let [age, setAge] = useState("");
    let [langue, setLangue] = useState("");
    let [profession, setProfession] = useState("Etudiant");
    let [T, setT] = useState([]);

    let handleEnvoyer = () => {
    let nouvelEtudiant = { nom, residence, email, age, langue, profession };
    setT([...T, nouvelEtudiant]);
  };

  return <div>
      <h2>Formulaire</h2>
      Nom: <input value={nom} onChange={(e) => setNom(e.target.value)} /><br/>
      Résidence: <input value={residence} onChange={(e) => setResidence(e.target.value)} /><br/>
      Email: <input value={email} onChange={(e) => setEmail(e.target.value)} /><br/>
      Age: <input type="number" value={age} onChange={(e) => setAge(e.target.value)} /><br/>

      Langue Parlée:
      <input type="radio" name="lang" onChange={() => setLangue("FR")} /> FR
      <input type="radio" name="lang" onChange={() => setLangue("AR")} /> AR
      <input type="radio" name="lang" onChange={() => setLangue("ENG")} /> ENG
      <br/>

      Profession:
      <select value={profession} onChange={(e) => setProfession(e.target.value)}>
        <option>Etudiant</option>
        <option>Professeur</option>
        <option>Autre</option>
      </select>
      <br/>

      <button onClick={handleEnvoyer}>Envoyer</button>
      <button>Interrompre</button>

      <h3>Récapitulatif:</h3>
      <ul>
        {T.map((etudiant, index) => (
          <li key={index}>
            {etudiant.nom} - {etudiant.email} - {etudiant.age} ans - {etudiant.langue} - {etudiant.profession}
          </li>
        ))}
      </ul>
    </div>
}

let EX5 = {Users, Inscription}
export default EX5