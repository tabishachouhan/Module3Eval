import { createContext,useState } from "react";
import { useNavigate } from "react-router-dom";


export const AuthContext = createContext();

export function AuthProvider ({ children}) {const [user,setUser]=useState(null);

    const navigate=useNavigate();
    function login (email,password)
 {
    if (email ==="admin@gmail.com" && password ==="admin1234") {
        setUser({role: "admin"});
        navigate ("/admin/dashboard");

    } else if (email ==="customer@gmail.com" && password==="customer1234") {
        setUser({ role: "cuatomer"});
        navigate("/customers/dashboard");
        
    } else { alert ("Invalid credentials");}
 }   
function logout(){
    setUser(null);
    navigate("/");
}
return (
    <AuthContext.Provider value={{user,login,logout}}>
        {children}
    </AuthContext.Provider>
    
);
}