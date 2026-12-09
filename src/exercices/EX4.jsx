import { useState, react } from "react";
function Inscription() {
    let [nom, setNom] = useState("");
    let [prenom, setPrenom] = useState("");
    let [message, setMessage] = useState("");

    return <form onSubmit={(e) => e.preventDefault()}>
        <h1>Inscription</h1>
        Nom: <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} /><br />
        Prenom: <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} /><br />
        <input type="submit" value="Afficher" onClick={(e) => setMessage(`nom:${nom} prenom:${prenom}`)} />
        <p>{message}</p>
        <input type="reset" value="Effacer" onClick={(e) => {
            setMessage("")
            setNom("")
            setPrenom("")
        }
        } />
    </form>
}

function Password() {
    let [password, setPassword] = useState("");
    let [message, setMessage] = useState("");
    return <form onSubmit={(e) => e.preventDefault()}>
        <h1>Password</h1>
        Entrer votre password: <input type="text" value={password} onChange={(e) => setPassword(e.target.value)} /><br />
        Entrer votre password: <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /><br />
        <input type="submit" value="Afficher" onClick={(e) =>{
            if (password.length <4) {
                setMessage("Password doit avoir au moins 4 caractéres");
            }else{
                setMessage("");
            }
        }} />
        <p>{message}</p>
        <input type="reset" value="Effacer" onClick={(e) => {
            setMessage("")
            setPassword("")
        }
        } />
    </form>
}

function Calculatrice() {
    let [A, setA] = useState("");
    let [B, setB] = useState("");
    let [message, setMessage] = useState("");
    let [resultat, setResultat] = useState("");

    let calcule = (op) => {
        let VA = Number(A)
        let VB = Number(B)
        let res = 0;

        if (op == "+") res = VA + VB;
        else if (op == "-") res = VA - VB;
        else if (op == "*") res = VA * VB;
        else res = VB != 0 ? VA / VB : setMessage("error");
        setResultat(`${VA} ${op} ${VB} = ${res}`);
    }   
    return <><form onSubmit={(e) => e.preventDefault()}>
        <h1>Calculatrice</h1>
        Valeur A: <input type="text" value={A} onChange={(e) => setA(e.target.value)} /><br />
        Valeur B: <input type="text" value={B} onChange={(e) => setB(e.target.value)} /><br />
        <input type="button" value="+" onClick={() => calcule("+")} />
        <input type="button" value="-" onClick={() => calcule("-")} />
        <input type="button" value="*" onClick={() => calcule("*")} />
        <input type="button" value="/" onClick={() => calcule("/")} />

        <input type="button" value="Effacer" onClick={() => {
            setA("")
            setB("")
            setMessage("")
            setResultat("")
        }
        } />

        <p> Résultat: {resUltat}</p>
        <p> {message}</p>
    </form>
    </>
}


function Equation() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [r, setR] = useState("");

  function Solver() {
    let A = parseFloat(a);
    let B = parseFloat(b);
    if (isNaN(A) || isNaN(B)) setR("Entrez a et b");
    else if (A === 0 && B === 0) setR("Infinite de solutions");
    else if (A === 0) setR("Aucune solution");
    else setR("x = " + (-B / A));
  }

  function Reset() {
    setA("");
    setB("");
    setR("");
  }

  return (
    <div>
        <h1>Equation</h1>
      <h3>{a || 0}x + {b || 0} = 0</h3>
      <label>a = </label>
      <input value={a} onChange={(e) => setA(e.target.value)} />
      <br />
      <label>b = </label>
      <input value={b} onChange={(e) => setB(e.target.value)} />
      <br />
      <button onClick={Solver}>Resoudre</button>
      <button onClick={Reset}>Reset</button>
      <div>{r}</div>
    </div>
  );
}

function Range() {
  const [dark, setDark] = useState(false);
  const [width, setWidth] = useState(49);

  return (
    <div>
    <h1>Range</h1>
      <input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} />
      Dark Mode
      <br />
      <input type="range" min="10" max="100" value={width} onChange={(e) => setWidth(e.target.value)} />
      <div>
        <p>salam alikom</p>
        <p>Width: {width}% - Dark Mode: {dark ? "activer" : "desactiver"}</p>
      </div>
    </div>
  );
}


let EX4 = {Inscription, Password, Calculatrice, Equation, Range}
export default EX4