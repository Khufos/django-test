import React, { useState } from 'react'
import axios from "axios";

export default function Register() {

    // 🔤 Dicionário de tradução
  const traducaoErros = {
    "user with this email already exists.": "Esse email já existe",
      "This field may not be blank.": "Este campo não pode ficar em branco.",
    "This field is required.": "Este campo é obrigatório.",
    "A user with that username already exists.": "Já existe um usuário com este nome.",
    "Enter a valid email address.": "Digite um endereço de e-mail válido.",
    "Passwords do not match.": "As senhas não coincidem.",
    "Password too short.": "A senha é muito curta.",
    "Invalid password.": "Senha inválida."
  };
  const traduzirErro = (mensagem) => {
    return traducaoErros[mensagem] || mensagem; // retorna tradução ou original
  };
  const [sucessoMensagem , setSucessoMensagem] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password1: "",
    password2: ""
  })
  // função que lida com mudanças
const handleChange =(e) =>{
  setFormData({
    ...formData,
    [e.target.name]:e.target.value
  })
}

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = await axios.post("http://localhost:8000/api/register/", formData);
      console.log(response.data);
      setSucessoMensagem("Foi cadastrado com Sucesso:")
    } catch (error) {
      console.log("Erro ao registrar:", error.response?.data || error.message);
      if(error.response && error.response.data){
        Object.keys(error.response.data).forEach(Field=>{
          const errorMessagens = error.response.data[Field]
          if(errorMessagens && errorMessagens.length > 0){
            setError(traduzirErro(errorMessagens[0]))
          }
        })
      }
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
          {error && <p style={{ color: "red" }}>{error}</p>}
      {sucessoMensagem && <p style={{ color: "green" }}>{sucessoMensagem}</p>}

      <h2>Register</h2>
          <form onSubmit={handleSubmit}>
          <label>Username:</label><br></br>
          <input type='text' name="username" value={formData.username} onChange={handleChange}></input><br></br>
          <label>Email:</label><br></br>
          <input type="email" name="email" value={formData.email} onChange={handleChange}  autoComplete="new-email"></input><br></br>
          <label>Password:</label><br></br>
             <input type="password" name="password1"  value={formData.password1} onChange={handleChange}  autoComplete="new-password"></input><br></br>
             <label>Password repita:</label><br></br>
             <input type="password" name="password2"  value={formData.password2} onChange={handleChange}  autoComplete="new-password"></input><br></br>
            <button type="submit" disabled={isLoading}>
  {isLoading ? "Enviando..." : "Registrar"}
</button>
          </form>   
    </div>
  )
}
