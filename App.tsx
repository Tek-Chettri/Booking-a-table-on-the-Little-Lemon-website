
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingPage from './pages/BookingPage';
import ConfirmedBookingPage from './pages/ConfirmedBookingPage';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-light font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<BookingPage />} />
          <Route path="/confirmed" element={<ConfirmedBookingPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
