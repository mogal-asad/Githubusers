import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import GithubUsers from './GithubUsers.jsx';
import { GithubProvider } from "./GithubContext";
import reportWebVitals from './reportWebVitals';
import App from './App.jsx';
import { BrowserRouter } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
     <GithubProvider>
      <App/>
    </GithubProvider>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
