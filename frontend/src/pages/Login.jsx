import React, { useState } from 'react'
import axios from 'axios';

export default function Login() {
    const traducaoErros = {
        "user with this email already exists.": "Esse email já existe",
        "This field may not be blank.": "Este campo não pode ficar em branco.",
        "This field is required.": "Este campo é obrigatório.",
        "A user with that username already exists.": "Já existe um usuário com este nome.",
        "Enter a valid email address.": "Digite um endereço de e-mail válido.",
        "Passwords do not match.": "As senhas não coincidem.",
        "Password too short.": "A senha é muito curta.",
        "Invalid password.": "Senha inválida.",
        "Unable to log in with provided credentials.": "Credenciais inválidas."
    };

    const [isLoading, setIsLoading] = useState(false);
    const [sucessoMensagem, setSucessoMensagem] = useState(null);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const traduzirErro = (mensagem) => {
        return traducaoErros[mensagem] || mensagem;
    };

    const handleChange = (e) => {
        // Limpa erros quando o usuário começa a digitar
        if (error) setError(null);
        if (sucessoMensagem) setSucessoMensagem(null);
        
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isLoading) return;
        
        setIsLoading(true);
        setError(null);
        setSucessoMensagem(null);

        try {
            const response = await axios.post("http://localhost:8000/api/login/", formData);
            console.log(response.data);
            setSucessoMensagem("Login realizado com sucesso!");
            localStorage.setItem("accessToken", response.data.tokens.access);
            localStorage.setItem("refreshToken",response.data.tokens.refresh);
            
            // Aqui você provavelmente vai querer salvar o token e redirecionar
            // localStorage.setItem('token', response.data.token);
            // window.location.href = '/dashboard';

        } catch (error) { 
            console.log("Erro ao fazer login", error.response?.data || error.message);
            
            if (error.response && error.response.data) {
                // Trata erros do Django REST Framework
                const errorData = error.response.data;
                
                // Se for um objeto com campos específicos
                if (typeof errorData === 'object') {
                    const firstErrorField = Object.keys(errorData)[0];
                    const firstErrorMessage = Array.isArray(errorData[firstErrorField]) 
                        ? errorData[firstErrorField][0] 
                        : errorData[firstErrorField];
                    
                    setError(traduzirErro(firstErrorMessage));
                } 
                // Se for uma string simples
                else if (typeof errorData === 'string') {
                    setError(traduzirErro(errorData));
                }
                // Erro genérico de credenciais
                else {
                    setError("Credenciais inválidas");
                }
            } else {
                setError("Erro de conexão. Tente novamente.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {sucessoMensagem && <p style={{ color: "green" }}>{sucessoMensagem}</p>}
            
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email:</label>
                <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required
                /><br />
                
                <label htmlFor="password">Password:</label>
                <input 
                    type="password" 
                    name="password" 
                    value={formData.password} 
                    onChange={handleChange} 
                    required
                /><br />
                
                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Carregando..." : "Logar"}
                </button>
            </form>
        </div>
    );
}
