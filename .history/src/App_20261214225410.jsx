import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from "./layout/Header";
import PageContent from "./layout/PageContent";
import Footer from "./layout/Footer";

export default function App() {
    return (
      <div className="flex min-h-screen flex-col bg-white font-sans text-dark">
        <Header/>
        <PageContent /> 
        <Footer />
      </div>
    );
  }