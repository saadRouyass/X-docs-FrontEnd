
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { Route, Routes,BrowserRouter } from 'react-router-dom';
import SignUpPage from './components/SignUp.jsx';
import SignIn from './components/SignIn.jsx';
import Dashboard from './dashboard/dashboard.jsx';
import Interface from './chat-Interface/Interface.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<App/>}/>
      <Route path="/Sign-up" element={<SignUpPage/>}/>
      <Route path="/Sign-in" element={<SignIn/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/Interface" element={<Interface chatbot={"chatbot"}/>}/>
    </Routes>
    </BrowserRouter>

  </React.StrictMode>,
);