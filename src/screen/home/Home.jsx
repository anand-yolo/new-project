import React from "react";
import Login from "../../components/Login/Login";
import LeftHomePage from "../../components/leftHomePage/LeftHomePage";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import ProductsServices from "../../components/home/ProductService";
import SecuritySection from "../../components/home/SecuritySection";
import SecurityExpertSection from "../../components/home/SecurityExpSection";


const Home = ()=>{
    return (
        <div className="mt-1 p-6">
            <Header/>
            <SecuritySection/>
            <ProductsServices/>
            <SecurityExpertSection/>
            <Footer/>
        </div>
    )
}

export default Home