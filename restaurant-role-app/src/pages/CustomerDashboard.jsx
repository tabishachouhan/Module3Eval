import { useEffect,useState } from "react";

export default function CustomerDashboard() {
    const [restaurants,setRestaurants]=useState([]);

    useEffect(()=> {

        setRestaurants(JSON.parse(localStorage.getItem("restaurants"))||[]);
    },[]);

    return restaurants.map (r=> (
        <div key={r.restaurant_id}>
            {r.restaurant_name}
        </div>
    ));
}