import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection/HeroSection';
import { Particles } from "../components/ui/particles"
import Navbar from '../components/Navbar/Navbar';
import PastSponsor from '../components/PastSponsor/PastSponsor';

const Home = () => {
    const { isAuthenticated } = useSelector((state) => state.userAuth);
    const user = useSelector((state) => state.userAuth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <>
            {/* <Navbar/> */}
            <HeroSection />
            {/* <Particles /> */}
            {/* <PastSponsor/> */}
        </>
    )
}

export default Home
