import React from "react";
import "./Page3.css";

function Page3() {
  return (
    <div className="page3">
      <div className="heading">
        <h1>
          Successful Solutions <br /> That Speak For Themselves
        </h1>
        <button>
          View All <i class="fa-solid fa-arrow-up"></i>
        </button>
      </div>
      <div className="col-container">
        <div className="detail">
          <div className="first">
            <h1>12%</h1>
            <p>Annual Return</p>
          </div>
          <p>
            Curae fusce sapien adipiscing pulvinar platea posuere interdum
            lorem. Iaculis nascetur fusce ad lectus maecenas cursus. Hac elit
            accumsan sit aliquam scelerisque. <br />
            <span>
              Learn More <i class="fa-solid fa-arrow-up"></i>
            </span>
          </p>
          <h5>Oct 7,2024</h5>
        </div>
        <div className="detail">
          <div className="first">
            <h1>$3,200</h1>
            <p>Monthly Income</p>
          </div>
          <p>
            Natoque iaculis cursus augue urna est commodo aptent morbi. Tortor
            porttitor quis ornare tortor sed rutrum molestie libero primis
            quisque rhoncus suscipit. <br />
            <span>
              Learn More <i class="fa-solid fa-arrow-up"></i>
            </span>
          </p>
          <h5>Sep 20,2024</h5>
        </div>
        <div className="detail">
          <div className="first">
            <h1>2%</h1>
            <p>Annual Commission</p>
          </div>
          <p>
            Eros mus nibh purus ornare blandit platea magna imperdiet. Eleifend
            euismod dui elit; metus faucibus elit. Accumsan nascetur nunc felis
            hendrerit facilisi tellus. <br />
            <span>
              Learn More <i class="fa-solid fa-arrow-up"></i>
            </span>
          </p>
          <h5>Aug 15,2024</h5>
        </div>
      </div>
      <div className="img-section">
        <div className="images">
          <div className="boxes">
            {/* <img src="https://startersites.io/blocksy/investboost/wp-content/uploads/2025/03/home-section-6-column-1-background.webp" alt="" /> */}
            <div className="in-row">
              <p>Feature</p>
              <i class="fa-solid fa-arrow-up"></i>
            </div>

            <h2>Exclusive Investment Strategies</h2>
          </div>
          <div className="boxes">
            <div className="in-row">
              <p>Analysis</p>
              <i class="fa-solid fa-arrow-up"></i>
            </div>

            <h2>Exclusive Market Analysis</h2>
          </div>
        </div>

        <div className="card">
          <i id="graph" class="fa-solid fa-chart-line"></i>
          <h3>
            To begin investing, simply register on our website and complete the
            verification process.
          </h3>
          <p>
            Natoque iaculis cursus augue urna est commodo aptent morbi tortor
            porttitor quis ornare tortor sed rutrum molestie libero primis.
          </p>
          <button>
            Start Now <i id="arr" class="fa-solid fa-arrow-up"></i>
          </button>
        </div>
      </div>

      <div className="more-info">
        <div className="section">
          <h2>Professionalisim</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit, seddo
            eiusmod tempor incididunt ut laboret dolore magna aliqua sociosqu.
          </p>
          <span>
            Learn More <i class="fa-solid fa-arrow-up"></i>
          </span>
        </div>
        <div className="section">
          <h2>Transparency</h2>
          <p>
            Pellentesque ad inceptos egestas platea tristique sodales
            pellentesque eget porta venenatis maximus laoreet aptent.
          </p>
          <span>
            Learn More <i class="fa-solid fa-arrow-up"></i>
          </span>
        </div>
        <div className="section">
          <h2>Security</h2>
          <p>
            Pellentesque lectus convallis sociosqu torquent ad ante cursus augue
            urna est commodo aptent morbi quis ornare pellentesque.
          </p>
          <span>
            Learn More <i class="fa-solid fa-arrow-up"></i>
          </span>
        </div>
      </div>
<div className="color">
      <div className="sub-box">
        <div className="left-box">
          <h1>It's Time To Support Zero Pollution, With Renewable Resources</h1>
          <div className="certified">
            <p>
              <i class="fa-solid fa-certificate"></i>Wurae fusce adipiscing
            </p>
            <p>
              <i class="fa-solid fa-certificate"></i>Natoque iaculis augue
            </p>
          </div>
        </div>
        <div className="right-box">
            <p>Exclusive and hot investment strategies delivered straight to your inbox.
</p>
<input type="text" placeholder="Your email" />

<button>Subscibe</button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Page3;
