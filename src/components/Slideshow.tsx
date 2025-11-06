import React from "react";
import {Button, Carousel} from "antd";
import firstImg from "../assets/1.jpg";
import secondImg from "../assets/2.jpg";
import thirdImg from "../assets/3.jpg";
import fourImg from "../assets/4.jpg";

const Slideshow: React.FC = () => {
    const slides = [
        {
            image: firstImg,
            title: "Innovative Solutions",
            subtitle: "We create modern web platforms",
        },
        {
            image: secondImg,
            title: "Fast & Reliable",
            subtitle: "Performance you can trust",
        },
        {
            image: thirdImg,
            title: "Expert Team",
            subtitle: "Professional development team",
        },
        {
            image: fourImg,
            title: "Grow Your Business",
            subtitle: "Scale your platform with us",
        },
    ];

    return (
        <div style={{width: "100%"}}>
            <Carousel autoplay autoplaySpeed={4000} dots>
                {slides.map((slide, index) => (
                    <div key={index}>
                        <div
                            style={{
                                height: "400px",
                                width: "100%",
                                backgroundImage: `url(${slide.image})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                            }}
                        >
                            <div
                                style={{
                                    backgroundColor: "rgba(0,0,0,0.4)",
                                    padding: "20px 40px",
                                    borderRadius: "10px",
                                    color: "#fff",
                                    maxWidth: "600px",
                                }}
                            >
                                <h2 style={{fontSize: "32px", marginBottom: "10px"}}>
                                    {slide.title}
                                </h2>
                                <p style={{fontSize: "18px", marginBottom: "20px"}}>
                                    {slide.subtitle}
                                </p>
                                <Button type="primary" size="large">
                                    Get Started
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default Slideshow;
