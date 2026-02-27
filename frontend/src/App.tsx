import React from 'react';
import logo from './logo.svg';
import './App.css';
import HeaderComponent from './Components/Header/HeaderComponent';
import HomepageComponent from './Components/Homepage/HomepageComponent';

function App() {
  return (
    <div className="App">
      <HeaderComponent/>
      <HomepageComponent/>
    </div>
  );
}

export default App;
