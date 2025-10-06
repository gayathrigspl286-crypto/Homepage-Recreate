import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaPhone, FaLocationDot, FaEnvelope, FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import "./Home.css";

//  Slider Images
import img1 from "../images/image/slide-1.png";
import img2 from "../images/image/slide-2.png";
import img3 from "../images/image/slide-3.png";
import img4 from "../images/image/slide-4.png";

//  About Section Image
import aboutImg from "../images/image/about-image.png";

//  Circle & Other Images
import circle from "../images/image/circle 1sh.png";
import choose from "../images/image/home.webp";
import footer from "../images/image/digitalMarketing.webp";
import isoLogo from "../images/image/iso-1.webp";
import bgImg from "../images/image/digitalMarketing.webp";

//  Sponsors
import sponsor1 from "../images/image/1.webp";
import sponsor2 from "../images/image/2.webp";
import sponsor3 from "../images/image/3.webp";
import sponsor4 from "../images/image/4.webp";
import sponsor5 from "../images/image/5.png";
import sponsor6 from "../images/image/6.webp";

//  Define Hexagon Component FIRST
const HexagonSVG = ({ stroke = "#4072a0", id }) => (
  <svg
    id={`hexagon-${id}`}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    width={70}
    height={100}
    fill="none"
    stroke={stroke}
    strokeWidth={12}
    strokeLinecap="round"
  >
    <path
      d="
        M100 10
        L185 55
        A10 10 0 0 1 190 65
        L190 135
        A10 10 0 0 1 185 145
        L100 190
        L15 145
        A10 10 0 0 1 10 135
        L10 65
        A10 10 0 0 1 15 55
        Z
      "
    />
  </svg>
);

//  Features Data (AFTER HexagonSVG is defined)
const leftItems = [
  { id: 1, title: "Customer Satisfaction", icon: "😊", svg: <HexagonSVG id={1}  stroke="#fb6f74"/> },
  { id: 2, title: "Quality", icon: "🏅", svg: <HexagonSVG id={2} stroke="#4072a0" /> },
  { id: 3, title: "Cost Saving", icon: "💲", svg: <HexagonSVG id={3} stroke="#fb6f74" /> },
  { id: 4, title: "Relationship", icon: "🤝", svg: <HexagonSVG id={4} stroke="#4072a0" /> },
  { id: 5, title: "Support", icon: "😊", svg: <HexagonSVG id={5}  stroke="#fb6f74" /> },
  { id: 6, title: "Continuity", icon: "🔁", svg: <HexagonSVG id={6} stroke="#4072a0"/> },
];

const rightItems = [
  { id: 1, title: "Adaptable", icon: "🔌", svg: <HexagonSVG id={7} stroke="#fb6f74"  /> },
  { id: 2, title: "Data Security", icon: "🔒", svg: <HexagonSVG id={8} stroke="#4072a0" /> },
  { id: 3, title: "Time Management", icon: "⏱️", svg: <HexagonSVG id={9}  stroke="#fb6f74"/> },
  { id: 4, title: "Sharp Solutions", icon: "😊", svg: <HexagonSVG id={10} stroke="#4072a0"/> },
  { id: 5, title: "Fast Delivery", icon: "🚚", svg: <HexagonSVG id={11}  stroke="#fb6f74"/> },
  { id: 6, title: "Collaborative", icon: "👥", svg: <HexagonSVG id={12} stroke="#4072a0"/> },
];

export default function Home() {
  // Custom Arrows
  const PrevArrow = ({ onClick }) => (
    <button className="slick-prev custom-arrow" onClick={onClick}>
      <FaChevronLeft />
    </button>
  );

  const NextArrow = ({ onClick }) => (
    <button className="slick-next custom-arrow" onClick={onClick}>
      <FaChevronRight />
    </button>
  );

  // Main Image Slider
  const mainSlider = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  // Sponsor Logo Carousel
  const sponsorSettings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1800,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="home-container">

      {/*  Slider */}
      <div className="main-slider">
        <Slider {...mainSlider}>
          {[img1, img2, img3, img4].map((img, index) => (
            <div key={index} className="firstpart">
              <img src={img} alt={`Slide ${index + 1}`} />
              <div className="slide-content">
                <h5>{["Best Choice For Your Business", "Product and Web Development", "Engineering Services", "Infra and Cloud Services"][index]}</h5>
                <p>{["Make Wise Decisions, Build a Better Future: Boost Your Achievement Now!", "Building Tomorrow, Today", "Customized Engineering Solutions for Your Success", "Developing Infrastructure Solutions for Your Future Digital World"][index]}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/*  About Section */}
      <div className="container about-section">
        <div className="row">
          <div className="col-sm-6 col-md-6 col-12 left">
            <img src={aboutImg} className="img-fluid" alt="About" />
          </div>
          <div className="col-sm-6 col-md-6 col-12 right">
            <div className="about-text">
              <h2>We Provide the Best Quality</h2>
              <h2>Services Ever</h2>
              <p>
                Welcome to Graspear Solutions, your gateway to a global ecosystem of innovation and strategic partnerships. We take pride in our associations with industry leaders and technological giants, 
                offering an unparalleled level of expertise for your digital transformation journey.
              </p>
              <p>At Graspear Solutions, we believe in the power of collaboration. Through strategic alliances with technology innovators such as NVIDIA Inception, AWS Startup, Autodesk Technology Impact Program, IBM, Google Partner Network, Oracle Cloud, and Dassault Systemes, we position ourselves at the forefront of cutting-edge solutions. These collaborations empower us to deliver transformative technologies, 
                ensuring that our clients benefit from the latest advancements in the digital landscape.</p>
              <a href="/aboutus" className="custom-btn">Read More</a>
            </div>
          </div>
        </div>
      </div>

      {/*  Why Choose Us */}
      <div className="choose_part">
        <h2>WHY TO CHOOSE US</h2>
        {/* <img src={choose} alt="Why Choose" /> */}

        <div className="features-split-wrapper">
          <div className="features-split">
            {/* Left column */}
            <div className="column left">
              {leftItems.map(item => (
                <div key={item.id} className="row">
                  <div className="rounded-box">
                    <span className="title">{item.title}</span>
                    <span className="icon">{item.icon}</span>
                  </div>
                  <div className="svg-right">{item.svg}</div> {/* SVG on the right */}
                </div>
              ))}
            </div>

            {/* Right column */}
            <div className="column right">
              {rightItems.map(item => (
                <div key={item.id} className="row">
                  <div className="svg-left">{item.svg}</div>
                  <div className="rounded-box-1">
                    <span className="icon">{item.icon}</span>
                    <span className="title">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 CTA Section */}
      <div className="fixed-bg" style={{ backgroundImage: `url(${bgImg})` }}>
        <div className="cta-section" style={{ backgroundColor: "#082b46ef" }}>
          <div className="cta-container">
            <div className="cta-left">
              <h3 className="cta-heading">Any Ideas In Your Mind?</h3>
              <h3 className="cta-heading">Let's Find Your Best Solution Together: Reach Out Today</h3>
            </div>
            <div className="cta-right">
              <a href="/contactus" className="custom-btn-1">Talk to Us</a>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 Sponsor Logos */}
      <div className="sponsor-section">
        <h2>Our Accreditations</h2>
        <Slider {...sponsorSettings}>
          {[sponsor1, sponsor2, sponsor3, sponsor4, sponsor5, sponsor6].map((logo, i) => (
            <div key={i}>
              <img src={logo} alt={`Sponsor ${i + 1}`} />
            </div>
          ))}
        </Slider>
      </div>

      {/* 🔹 Footer */}
      <div className="footer_part">
        <div className="footer-overlay">
          <div className="footer-wrapper">
            <div className="container-1">
              <footer className="footer">
                <div className="footer-row">
                  {/* Contact Us */}
                  <div className="footer-col">
                    <h5 className="footer-title" id="contact">Contact Us</h5>
                    <ul className="footer-list">
                      <li><a href="tel:+918610112364" className="footer-link"><FaPhone /> +91 8610112364</a></li>
                      <li><a href="https://www.google.com/maps/place/GRASPEAR+SOLUTIONS+PVT+LTD" className="footer-link" target="_blank" rel="noopener noreferrer"><FaLocationDot /> 8-7/8 Vaigai Nadhi Street,<br /><span className="footer-indent">Mahathma Gandhi Nagar, Madurai,</span><br /><span className="footer-indent">TN 625014 INDIA</span></a></li>
                      <li><a href="mailto:info@graspear.com" className="footer-link"><FaEnvelope /> info@graspear.com</a></li>
                    </ul>
                  </div>

                  {/* Certified */}
                  <div className="footer-col center">
                    <h5 className="footer-title">Certified</h5>
                    <a href="#" className="footer-cert">
                      <img src={isoLogo} alt="ISO Certification" />
                    </a>
                  </div>

                  {/* Section */}
                  <div className="footer-col">
                    <h5 className="footer-title">Section</h5>
                    <ul className="footer-list">
                      <li><a href="/" className="footer-link">Home</a></li>
                      <li><a href="/aboutus" className="footer-link">About</a></li>
                      <li><a href="/contactus" className="footer-link">Contact</a></li>
                    </ul>
                  </div>
                </div>
                <div className="footer-bottom">
                  <p>© 2025 Graspear Solutions Pvt. Ltd. All rights reserved.</p>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
