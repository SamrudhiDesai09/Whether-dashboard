import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import reportWebVitals from './reportWebVitals';
import { initializeApp } from 'firebase/app';
import firebaseConfig from './services/firebase';

const root = ReactDOM.createRoot(document.getElementById("root"));

// Initialize Firebase
initializeApp(firebaseConfig);

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

reportWebVitals();
