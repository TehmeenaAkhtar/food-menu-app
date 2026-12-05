
import './App.css';
import Header from './components/Header';
import { useState } from 'react';
import { GoDash } from "react-icons/go";
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import SearchResult from './components/SearchResult/SearchResult';
import LoginSignup from './components/LoginSignup';
import foodData from './foodData';

function App() {
  const [filteredData, setFilteredData] = useState("");

  const searchFood = (e) => {
    setFilteredData(e.target.value.toLowerCase());
  };

  const filterOut = foodData.filter((food) =>
    food.name.toLowerCase().includes(filteredData)
  );

  return (
    <div>
      <Header />

      <input
        className="inp"
        onChange={searchFood}
        value={filteredData}
        placeholder=" Search Food.."
      />

      <div id="OurPizzasFlavours-section">
        <div className="sec">
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
          <h1 className='head'>Our Pizzas Flavours</h1>
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
        </div>
      </div>
      <SearchResult data={filterOut.slice(0, 6)} />

      <div id="SpecificDeals-section">
        <div className="sec">
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
          <h1 className='head'>Specific Deals</h1>
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
        </div>
      </div>
      <SearchResult data={filterOut.slice(6, 12)} />

      <div id="Combo-section">
        <div className="sec">
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
          <h1 className='head'>Combo</h1>
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
        </div>
      </div>
      <SearchResult data={filterOut.slice(12, 17)} />

      <div id="Appetizers-section">
        <div className="sec">
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
          <h1 className='head'>Appetizer</h1>
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
        </div>
      </div>
      <SearchResult data={filterOut.slice(17, 21)} />

      <div id="Beverages-section">
        <div className="sec">
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
          <h1 className='head'>Beverages</h1>
          <GoDash style={{ fontSize: "190px", width: "57px", marginTop: "90px" }} />
        </div>
      </div>
      <SearchResult data={filterOut.slice(21, 22)} />

      <footer>
        <h1 className='heading'>
          <BiSolidPhoneCall style={{ width: "45px", height: "44px", paddingTop: "50px", paddingRight: "10px" }} />
          Contact Us:
        </h1>
        <p>03358712963</p>
        <div className='icons'>
          <FaFacebook style={{ width: "45px", height: "44px", paddingRight: "20px" }} />
          <FaInstagramSquare style={{ width: "45px", height: "44px" }} />
        </div>
      </footer>

      <LoginSignup />
    </div>
  );
}

export default App;
