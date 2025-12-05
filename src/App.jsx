import './App.css'
import {useEffect, useState} from "react";

export default function App() {

    const[data, setData]=useState([]);

    useEffect(()=>{
        async function fetchData(){
           const rawData =await fetch("https://rickandmortyapi.com/api/character");
           const {results}=await rawData.json();
           setData(results);
           console.log("These are the data"+results);
        }

        fetchData()
            .then(()=>console.log("Yay"))
            .catch((e)=>console.log("this error occurred:" + e))
    },[data.length])

    return (
        <>
            {
                data.map((char)=>
                    <div key={char.id}>
                        <img src={char.image} alt={char.name}/>
                        <h1>{char.name}</h1>
                        <p>{char.status}</p>
                    </div>
                )
            }
        </>
    )
}

