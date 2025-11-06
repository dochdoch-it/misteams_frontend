import React, { useEffect } from "react";
import { Grid } from "antd";
import { Col, Row } from "antd";
import misLogo from "../assets/mis_logo.svg";
import AOS from "aos";
import discuss from "../assets/discuss.jpg";
const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);
  const RowDivider = () => (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "50vh", // Full viewport height for vertical centering
        padding: "10px", // Optional: Add some padding to avoid edge touching
        boxSizing: "border-box",
      }}
    >
      <Row style={{ height: "100%", width: "100%" }}>
        <Col
          span={16}
          xs={24}
          sm={24}
          md={16}
          data-aos="fade-right"
          style={{
            height: "100%",
            backgroundColor: "#f9f9f9",
            padding: "30px",
            borderRadius: "8px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            {/* 📝 Text Section */}
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontSize: "2rem",
                  marginBottom: "16px",
                  textAlign: "center",
                }}
              >
                About Us
              </h1>
              <Row align="middle" gutter={[24, 24]}>
                <Col
                  xs={24}
                  md={12}
                  style={{ display: "flex", justifyContent: "flex-end" }}
                >
                  <img
                    src={discuss}
                    alt="About"
                    style={{
                      width: "100%",
                      maxWidth: "400px",
                      borderRadius: "12px",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                    }}
                  />
                </Col>
                <Col
                  xs={24}
                  md={12}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center", // vertically centers text
                    textAlign: "left",
                  }}
                >
                  <p style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
                    At <strong>MIS Developers</strong>, we are a passionate team
                    of innovators, designers, and engineers dedicated to
                    building modern, responsive, and user-friendly web
                    applications. Our mission is to transform ideas into digital
                    experiences that inspire, empower, and connect people.
                  </p>
                </Col>
              </Row>
            </div>

            {/* 🖼 Image Section */}
          </div>
        </Col>

        <Col
          span={8}
          data-aos="fade-left"
          style={{
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={misLogo}
            alt="Team"
            style={{ width: "100%", borderRadius: "8px" }}
          />
        </Col>
      </Row>
    </div>
  );

  return (
    <section style={{ marginBottom: 60 }} data-aos="fade-up">
      {/* ✅ Use correct component name */}
      <RowDivider />
    </section>
  );
};

export default About;
