interface CardProps {
    name: string,
    model: string,
    passengers: string,
}

const Card = ({name,model,passengers}: CardProps) => {
    return(
        <div style={{border:"1px solid black", padding:"10px", borderRadius:"10px",margin:"10px"}}>
            <h3>Star Wars Vehicles</h3>
            <h4>Name: {name}</h4>
            <h5>Model: {model}</h5>
            <h6>Passengers: {passengers}</h6>
        </div>
    )
}


export default Card