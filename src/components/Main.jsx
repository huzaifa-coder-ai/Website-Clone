import React from 'react'
import "./Main.css"

function Main() {
  return (
    <>
    <div className="wrapper">
        <div className="left">
            <h1>Shape The Future Through Strategic Investments!</h1>
            <p>Where innovative and high-potential business opportunities await discovery, we are your partners.</p>
            <div className="plane">
                <button>Get Started <i class="fa-solid fa-arrow-up"></i></button>
            </div>
        </div>
        <div className="right">
            <div className="flex">
            <div className="right1">
            <div className="box">
                <p>Average investment</p>
                <h2>$100K</h2>
                <button><i class="fa-solid fa-chart-line"></i>25%</button>
            </div>
            <img className='pic1' src="https://startersites.io/blocksy/investboost/wp-content/uploads/2025/03/home-hero-image-1.webp" alt="" />
            </div>
            <div className="img-2-section">
                <h2>How it Works <i class="fa-solid fa-play"></i></h2>
                <img src="https://startersites.io/blocksy/investboost/wp-content/uploads/2025/03/home-hero-image-2.webp" alt="" />
            </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Main