import { useEffect,useState } from "react";

export default function AdminDashboard(){
    const [restaurants,setRestaurants]=useState([]);
    const [form,setForm]=useState ({
        restaurant_name: "",
        restaurant_type: "",
        address: "",
        parking: false,
        image: ""
    });
    useEffect (()=> {
        const data= JSON.parse(localStorage.getItem("restaurants")) || [];
        setRestaurants(data);
    },[]);

    function handleAdd(){
        const newRestaurant={
            restaurant_id:Date.now(),
            ...form
        };
    


    

        const updated=[...restaurants,newRestaurant];

        localStorage.setItem("restaurants",JSON.stringify(updated));
        setRestaurants(updated);
        alert("Restaurant added");
    }

    return (
        <>
        
        <button onClick={handleAdd}>Add</button>

        

            

            {restaurants.map(r=> (
                <div key={r.restaurant_id}>
                    {r.restaurant_name}
                </div>
            ))}
            </>
        );
    }
            


