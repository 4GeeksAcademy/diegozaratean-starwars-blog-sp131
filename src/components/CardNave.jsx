import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const CardNave = (props) => {
        const { store, dispatch } = useGlobalReducer()
    
    console.log('AQUI')
    return(
    <div className="card" style={{ width: "18rem" }}>
        <img src={rigoImageUrl} className="card-img-top" alt="..." />
        <div className="card-body">
            <h5 className="card-title"> {props.name} </h5>
            <p >manufacturer: {props.manufacturer}</p>
            <p >model: {props.model}</p>
            <button onClick={()=>{dispatch({
                type: "toggle_nave",
                payload: props.name
            })}}>Tioggle nave</button>
            <Link to={"/nave/"+props.uid} className="btn btn-primary">Ver nave {props.uid}</Link>
        </div>
    </div>
);
}
    
    