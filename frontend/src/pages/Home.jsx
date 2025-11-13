import React from "react";
import Header from "../components/Header";
import Company from "../components/company";
import TopProduct from "../components/TopProduct";
import Banner from "../components/Banner";

const Home = () => {
    return(
        <div>
            <Header/>
            <Company/>
            <TopProduct/>
            <Banner/>
        </div>
    )
}

export default Home