import './App.css'
import Card from "./Card.tsx";
import {useEffect, useState} from "react";

const BASE = "https://swapi.info/api/"

type Person = {
    "name": string
    "height": bigint
    "mass": bigint
    "hair_color": string
    "skin_color": string
    "eye_color": string
    "birth_year": string
    "gender": string
    "homeworld": string
    "films": string
}

type Vehicle = {
    name: string,
    model: string,
    passengers: string,
    url: string,
}

function App() {

    const [vehicles, setVehicles] = useState<Vehicle[]>([]);

    const fetchDataFromSwapi = async () => {

        try{
            const data: Response = await fetch(`${BASE}people/1`)
            const jsonData: Person = await data.json()
            console.log(jsonData)
        }catch(error){
            if(error instanceof Error){
                console.log(error.message)
            }else{
                console.log("Unknown error")
            }
        }
    }

    const getAllVehicles = () => {
        fetch(`${BASE}vehicles`)
            .then(data => data.json())
            .then (jsonData => setVehicles(jsonData))
            .catch(error => console.log(error))
    }

    useEffect(() => {
        getAllVehicles()
    }, [])



    return(
        <>
            <h1>Star Wars Rest Api</h1>
            <button onClick={fetchDataFromSwapi}>Fetch data from swapi.info</button>

            <div style={{display:"grid", gap:"12px"}}>
                {
                    vehicles.map((vehicle: Vehicle) => (
                        <Card key={vehicle.url}
                            name={vehicle.name}
                            model={vehicle.model}
                            passengers={vehicle.passengers}/>
                    ))
                }
            </div>

        </>
    )
}




export default App
