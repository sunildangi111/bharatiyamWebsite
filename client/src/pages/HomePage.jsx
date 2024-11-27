import React from "react";
import data from "../data/data.json";
import UserList from "../components/UserList";
import poster from "../assets/images/poster.webp";
const HomePage = () => {
    const { title, description } = data.homePage;

    return (
        <>
            <img src={poster} style={{ width: "100%", height: "auto" }} alt="Poster" />

            <div>
                Hello World
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            <div>
                <UserList />
            </div>
        </>

    );
};

export default HomePage;
