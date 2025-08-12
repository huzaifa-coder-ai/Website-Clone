import React from 'react'
import "./Page1.css"

function Page1() {
  return (
    <>
    <div className='page1'>
        <div className="wrap">
        <div className="left-section">
            <button className='btn'>Exclusive Services</button>
            <h1>A Team Of Experts You Can Trust</h1>
            <p>Himenaeos mus porttitor pretium rutrum quisque efficitur quisque libero tristique ultricies himenaeos donec ad tincidunt magna.
</p>
            <p>Condimentum netus feugiat risus porttitor viverra, suscipit sociosqu bibendum rutrum placerat cras aliquam.</p>
            <div className="btn-section">
                <button id='start'>Get Started Now<i className="fa-solid fa-arrow-up"></i></button>
                <button id='view'>View Our Services <i className="fa-solid fa-arrow-up"></i></button>
            </div>
        </div>
        <div className="right-section">
            
            <img id='chart-img' src="https://startersites.io/blocksy/investboost/wp-content/uploads/2025/03/chart-image.webp" alt="" />
        </div>
        
        </div>
        <div className="brands">
            <h4>Trusted By Top Brands</h4>
            <h4><i class="fa-solid fa-chart-simple"></i>goldline</h4>
            <h4><i class="fa-solid fa-bolt"></i>BoltShift</h4>
            <h4><i class="fa-solid fa-chart-gantt"></i>ASGARDIA</h4>
            <h4><i class="fa-solid fa-circle-half-stroke"></i>Contrast</h4>
        </div>
    </div>
    </>
  )
}

export default Page1