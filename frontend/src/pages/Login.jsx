import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './login.css';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from "../JS/actions/auth.action";
import { useNavigate } from "react-router-dom"; // Hook imported here

function Login() {
  const [userToConnect, setUserToConnect] = useState({
    email: "", password: ""
  });
  
  const dispatch = useDispatch();

  // 👑 FIXED: Changed 'Navigate()' to 'useNavigate()'
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUserToConnect({ ...userToConnect, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({
      email: userToConnect.email.trim(), 
      password: userToConnect.password.trim()
    }, navigate));
  };

  return (
    <div className='formLogin'>
      <Form onSubmit={handleSubmit}>
        <h2 className='m-3'>Login Page</h2>
        
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Control 
            type="email" 
            placeholder="Enter email"
            name="email" 
            value={userToConnect.email} 
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Control 
            type="password" 
            placeholder="Password" 
            name="password" 
            value={userToConnect.password}
            onChange={handleChange}
          />
        </Form.Group>

        <div className="mb-3">
          <Form.Text className="text-muted">
            If you don't have an account please register first <a href="/register">register</a>
          </Form.Text>
        </div>

        <Button 
          variant="primary" 
          type="submit" 
          disabled={!userToConnect.email.trim() || !userToConnect.password.trim()}
        >
          Submit
        </Button>
      </Form>
    </div>
  );
}

export default Login;