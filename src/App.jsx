import exemples from "./exemples.jsx"
import EX1 from "./exercices/EX1.jsx"
import EX2 from "./exercices/EX2.jsx"
import x from "./assets/hero.png"
import { EX3 } from "./exercices/EX3.jsx"
import DoomsdayCalculator from "./doomsdayAlg.jsx"
import EX4 from "./exercices/EX4.jsx"
import EX5 from "./exercices/EX5.jsx"

function App(){
  return(
    <>
        {/* {exemples.A}
        <exemples.Voiture/>
        <exemples.Afficher/>
        <exemples.Ajouter/>
        {exemples.ul}
        <exemples.Eleve note={89.9/5}/>
        <exemples.ListeMod T={[1,2,6,31]}/>

        {EX1.d}
        <EX1.A nom="khalid" age="18"/>
        <EX1.Liste color="red"/>

        <EX2.HelloWorld/>
        <EX2.Greeting prenom="Alice"/>
        <EX2.Greeting prenom="Mohamed"/>
        <EX2.Profil nom="Nom" image={x}/>
        <EX2.Voiture marque="Toyota"  modéle="Hilux" couleur="noire"/>
        <EX2.ListeCourses T = {[
          {nom: "lait"},
          {nom: "pain"},
          {nom: "oeufs"}
        ]} />

        <EX3 c={0} m='hello'/> 
        <DoomsdayCalculator/>

        <EX4.Inscription/>
        <EX4.Password/>
        <EX4.Calculatrice/>
        <EX4.Equation/>
        <EX4.Range/> */}

        <EX5.Users/>
        <EX5.Inscription/>
    </>
  )
}

export default App