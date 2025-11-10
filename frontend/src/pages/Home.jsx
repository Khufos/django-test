import React , {useEffect, useState }from 'react';
import axios from 'axios';
export default function Home() {
  const [username,setUsername] = useState("");
  const [Islogin, setIslogin] = useState(false);
 useEffect(() =>{
  const checkLoggedInUser = async () => { 
    try{
      const token = localStorage.getItem("accessToken")
      if(token){
          const config = {
            headers:{"Authorization":`Bearer ${token}`},
          };
          const response = await axios.get('http://127.0.0.1:8000/api/user/', config);
          setIslogin(true);
          setUsername(response.data.username);
        
      }else{
        setIslogin(false);
        setUsername("");
      }
      
     }catch(error) {
       setIslogin(false);
        setUsername("")
        console.log("Error ao verificar usuario logado ", error);
     }
  };
  checkLoggedInUser();
 },[])
 const handleLogout = async () =>{
    try {
      const refreshToken = localStorage.getItem("refreshToken");
       const accessToken = localStorage.getItem("accessToken");
      console.log(refreshToken);
     
      if(refreshToken && accessToken){
        const config = {
              headers:{
                "Authorization":`Bearer ${accessToken}`
              }
        }
        
        await axios.post("http://127.0.0.1:8000/api/logout/", {"refresh": refreshToken},config )
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        setIslogin(false);
        setUsername("");
      }
    }catch(error){
      console.log(error);
    }
 }

  return (
    <div>
      {Islogin ? 
     ( <h2>Olá , {username} voce logou kkkk</h2> ): (<p>Por favor voce precisa logar</p> )}
        <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
