import React from 'react'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import TimeSection from './components/TimeSection'
import Features from './components/Features'
import Specialedition from './components/Specialedition'
import Gallery from './components/Gallery'
import Dial from './components/Dial'
import Blog from './components/Blog'

const App = () => {
    return (
        <div className='pb-20 '>
            <Header />
            <Navbar />
            <Hero />
            <TimeSection />
            <Features />
            <Specialedition />
            <Gallery />
            <Dial  />
            <Blog />
            <Footer />

        </div>
    )
}

export default App      