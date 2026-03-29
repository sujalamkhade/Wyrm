import { createContext,useState, useEffect } from "react";

export const AuthContext = createContext();   //this creates a channel to share data(Empty pipeline no data yet)

export function AuthProvider({children}){    //a component that provide data to all childrens
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    //loads token from the local storage on app start 
    useEffect(() => {
  const storedToken = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");

   console.log("FROM STORAGE:", storedToken);

  if (storedToken) setToken(storedToken);

  if (storedUser) {
    try {
      setUser(JSON.parse(storedUser));
    } catch{
      console.error("Invalid user in localStorage:", storedUser);
      localStorage.removeItem("user"); // cleanup bad data
      setUser(null);
    }
  }
  setLoading(false);
}, []);

    //login
    function login(newToken, userData){
    console.log("LOGIN FUNCTION CALLED");
    console.log("TOKEN:", newToken);
    console.log("USER:", userData);

    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(userData));

    console.log("STORED TOKEN:", localStorage.getItem("token"));

    setToken(newToken);
    setUser(userData);
}

    //logout
    function logout(){
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    }

    return(
        //value is what you are sharing globally "Anyone inside me can access token, login, logout"
        <AuthContext.Provider value={{user, token, login, logout, loading}}>
            {children}
        </AuthContext.Provider>
    );
}


// Final Mental Model
// AuthProvider = source of truth
// useAuth = access point
// token = state
// setToken = trigger