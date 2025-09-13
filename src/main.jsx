    import React from 'react';
    import ReactDOM from 'react-dom/client';
    import App from './App.jsx';
    import Testimonials from './components/Testimonials.jsx';
    import MyTeam from './components/MyTeam.jsx';
    import FAQ from './components/FAQ';
    import CallToAction from './components/CallToAction.jsx';
    import Footer from './components/Footer.jsx';
    import './index.css';
    

    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <Testimonials />
        <MyTeam />
        <FAQ />
        <CallToAction />
        <Footer />
      </React.StrictMode>,
    );
    
