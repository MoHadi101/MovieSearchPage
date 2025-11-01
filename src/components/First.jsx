


function Haadi(){
const btn2 = ()=>{
    alert('die zweite click')
}

const name ='Meto';
let Name ='Mohammed Al Hadi'
let isNameShowing= false;
// let MeinSchatz = "Mein Schatz";
// <h2>Hallo {isNameShowing ? Name : MeinSchatz}</h2>
return(
<> 
<h1>Hallo {name} wie geht es dir?</h1>
<h2>Hallo {isNameShowing ? Name : 'MeinSchatz'}</h2>

<button type="submit" onClick={btn2}>Click me Too</button>


</>




 )}
 export const Person = (props) => {
    return(
        <>
        <h1>Name: {props.name}</h1>
        <h2>Nachname: {props.nachname}</h2>
        <h3> Alter: {props.alter}</h3>
        </>
    )
 }
export default Haadi 