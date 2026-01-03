import { useContext,useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useActionData } from "react-router-dom";

export default function Login() {
    const {Login} = useContext(AuthContext);
    const [email,setEmail]=useState("");
    const[password,setPassword]=useState("");


    function handleSubmit(e) {
        e.preventDefault();
        login (email,password);

    }
    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="Email" value={email} onChange={e=> setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e=> setPassword(e.target.value)} />
            <button type="sumit">Login</button>
        </form>
    );
}