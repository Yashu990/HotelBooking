import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import Home from './pages/Home'
import About from './pages/About'
import Rooms from './pages/Rooms'
import RoomDetail from './pages/RoomDetail'
import Locations from './pages/Locations'
import LocationDetail from './pages/LocationDetail'
import Community from './pages/Community'
import Services from './pages/Services'
import Partner from './pages/Partner'
import Contact from './pages/Contact'

function App() {
    return (
        <div className="min-h-screen flex flex-col font-body bg-white text-charcoal">
            <Header />
            <main className="flex-grow pt-20">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/rooms" element={<Rooms />} />
                    <Route path="/rooms/:id" element={<RoomDetail />} />
                    <Route path="/locations" element={<Locations />} />
                    <Route path="/locations/:id" element={<LocationDetail />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/partner" element={<Partner />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </main>
            <Footer />
            <FloatingCTA />
        </div>
    )
}

export default App
