import {useState, useEffect} from "react"
import './Home.css'
const Home = () => {
    return(
        <div>
            <div className="home-text-container">
                <h1 className="home-heading">DISCOVER OUR PRODUCTS</h1>
                <p className="home-para">Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.</p>
            </div>
            <hr />
            <div className="filter-container">
                <p className="filter">FILTER</p>
                <p> | </p>
                <select className="filter-dropdown">
                    <option className="option">RECOMMENDED</option>
                    <option className="option">NEWEST FIRST</option>
                    <option className="option">POPULAR</option>
                    <option className="option">PRICE : HIGH TO LOW</option>
                    <option className="option">PRICE : LOW TO HIGH</option>
                </select>
            </div>
            <hr />
        </div>
    )
}

export default Home