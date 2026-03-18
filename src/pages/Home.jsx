import { useEffect, useState } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import { CardNave } from "../components/CardNave.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	const [starships, setStarships] = useState([])

	useEffect(()=>{
		console.log('el comopnente home esta listo')
		fetch('https://swapi.dev/api/starships')
		.then( (respone)=> respone.json())
		// .then( (data)=> console.log(data.results) )
		.then( (data)=> setStarships(data.results) )

	}, [])

	return (
		<div className="text-center mt-5">
			<h1>Hello Rigo!!</h1>

			<div className="row flex-row flex-nowrap">
				{starships.map( (ship)=> <CardNave key={ship.url}  uid={ship.url.replace('https://swapi.dev/api/starships/','')} name={ship.name} manufacturer={ship.manufacturer} model={ship.model}/>  )}
			</div>
			


		</div>
	);
}; 