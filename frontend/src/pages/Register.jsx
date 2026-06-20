import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import "./login.css";
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from "../JS/actions/auth.action";
// FIX 1: Import useNavigate correctly from 'react-router-dom'
import { useNavigate } from 'react-router-dom'; 

function Register() {
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    imageProfile: "",
  });
  
  const dispatch = useDispatch();
  // FIX 2: This now correctly initializes the navigation hook
  const navigate = useNavigate(); 

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    const userToRegister = {
      name: newUser.name.trim(),
      email: newUser.email.trim(),
      password: newUser.password.trim(),
      imageProfile: newUser.imageProfile.trim()
    };
    
    // Trigger Redux action 
    dispatch(register(userToRegister, navigate));
    
    // Redirect to profile
    // navigate("/profile");

    // Reset form after dispatch
    setNewUser({ name: "", email: "", password: "", imageProfile: "" });
  };

  return (
    <div className='formLogin'>    
      <Form onSubmit={handleSubmit}>
        <h2 className='m-3'>Register Page</h2>
        
        {/* ---------------------------------Enter Name----------------------- */}
        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Control 
            type="text" 
            placeholder="Enter Name" 
            name="name" 
            value={newUser.name}
            onChange={handleChange}
            required
          />
        </Form.Group>

        {/* --------------------------------Enter Email----------------------- */}
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Control 
            type="email" 
            placeholder="Enter Email" 
            name="email" 
            value={newUser.email}
            onChange={handleChange}
            required 
          />
        </Form.Group>

        {/* --------------------------------Enter Password----------------------- */}
        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Control 
            type="password" 
            placeholder="Password" 
            name="password"
            value={newUser.password}
            onChange={handleChange}
            required
          />
        </Form.Group>

        {/* --------------------------------Image Url----------------------- */}
        <Form.Group className="mb-3" controlId="formBasicImage">
          <Form.Control 
            type="url" 
            placeholder="Image Url" 
            name='imageProfile'
            value={newUser.imageProfile}
            onChange={handleChange}
          />
        </Form.Group>

        {/* ---------------------------------Login Link------------------ */}
        <div className="mb-3">
          <Form.Text className="text-muted">
            If you already have an account, please <a href="/Login">Login</a>
          </Form.Text>
        </div>

        {/* ----------------------------------Submit-------------------- */}
        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form> 
    </div>
  );
}

export default Register;