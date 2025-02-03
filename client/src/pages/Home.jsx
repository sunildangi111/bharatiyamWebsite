import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const { isAuthenticated } = useSelector((state) => state.userAuth);
  const user = useSelector((state) => state.userAuth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

    

    return (
        <div>
            Welcome to Bharatiyam Website
        </div>
    )
}

export default Home
