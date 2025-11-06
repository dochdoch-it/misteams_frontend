//English Version
import React, { useEffect } from "react";
import { Row, Col, Card, Typography, Button, Space, Carousel } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Home.css";

// ===================== Image Imports =====================
import heroImg1 from "../assets/1.jpg";
import heroImg2 from "../assets/2.jpg";
import heroImg3 from "../assets/3.jpg";
import solutionProd from "../assets/product.png";
import solutionInv from "../assets/inventory.png";
import solutionHrm from "../assets/hrm.png";
import serviceConsult from "../assets/consult.png";
import serviceImpl from "../assets/implement.png";
import serviceTrain from "../assets/training.png";
import serviceSupport from "../assets/support.png";

const { Title, Text, Paragraph } = Typography;

const Home: React.FC = () => {
  // ===================== Animation Setup =====================
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      anchorPlacement: "top-bottom",
    });
  }, []);

  // ===================== Data =====================
  const slides = [
    {
      img: heroImg1,
      title: "Empower Your Business Digitally",
      desc: "Transform your workflow with our intelligent management solutions.",
      button: "Explore Solutions",
    },
    {
      img: heroImg2,
      title: "Innovative Systems, Smart Growth",
      desc: "Boost efficiency, productivity, and profitability with our tech-driven tools.",
      button: "Learn More",
    },
    {
      img: heroImg3,
      title: "Your Partner in Digital Transformation",
      desc: "Join hundreds of businesses modernizing operations with MIS TEAMS.",
      button: "Get Started",
    },
  ];

  const solutions = [
    {
      title: "Production Management System",
      description:
        "Increase production line efficiency, track raw materials, and monitor product quality. Ideal for factories and enterprises.",
      price: "$299.99",
      img: solutionProd,
    },
    {
      title: "Inventory Management System",
      description:
        "Manage stock, track all incoming and outgoing goods movements, and generate reports quickly.",
      price: "$199.99",
      img: solutionInv,
    },
    {
      title: "Human Resource Management (HRM) System",
      description:
        "Manage employee information, payroll, leave requests, and performance reviews.",
      price: "$249.99",
      img: solutionHrm,
    },
  ];

  const services = [
    {
      title: "Consultation",
      description:
        "We provide advice on designing management systems that meet the needs of your business.",
      img: serviceConsult,
    },
    {
      title: "System Implementation",
      description:
        "Our team of experts will install and configure your management system efficiently.",
      img: serviceImpl,
    },
    {
      title: "Training",
      description:
        "We offer training courses to ensure your team can use the system proficiently.",
      img: serviceTrain,
    },
    {
      title: "Support & Maintenance",
      description:
        "Providing system support and maintenance to ensure your business runs smoothly.",
      img: serviceSupport,
    },
  ];

  const news = [
    {
      title: "Ambassador of the Republic of Korea to Cambodia visited...",
      date: "October 25, 2025",
      img: serviceConsult,
    },
    {
      title: "Learning new things has no limits...",
      date: "October 22, 2025",
      img: serviceImpl,
    },
    {
      title: "MIS TEAMS members' trip to Mondulkiri province...",
      date: "October 18, 2025",
      img: serviceTrain,
    },
  ];

  const projects = [
    { title: "Data Center Setup", img: solutionProd },
    { title: "Team Meeting & Planning", img: solutionProd },
    { title: "On-Site System Installation", img: solutionProd },
    { title: "Technician Working on Equipment", img: solutionProd },
  ];

  // ===================== JSX =====================
  return (
    <div className="home-page">
      {/* =================== Hero Banner =================== */}
      <Carousel
        autoplay
        effect="fade"
        className="hero-carousel"
        speed={1200}
        autoplaySpeed={5000}
        easing="ease-in-out"
      >
        {slides.map((slide, i) => (
          <div key={i} className="hero-slide">
            <img
              src={slide.img}
              alt={slide.title}
              className="hero-img"
              loading="lazy"
            />
            <div className="hero-overlay" />
            <div className="hero-content" data-aos="fade-up">
              <Title level={2} className="hero-title">
                {slide.title}
              </Title>
              <Paragraph className="hero-desc">{slide.desc}</Paragraph>
              <Button type="primary" size="large" className="hero-btn">
                {slide.button}
              </Button>
            </div>
          </div>
        ))}
      </Carousel>

      {/* =================== Core Solutions =================== */}
      <section className="section">
        <Title level={3} className="section-title" data-aos="fade-up">
          Our Core Solutions
        </Title>
        <Text
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Systems that help grow your business.
        </Text>
        <Row gutter={[24, 24]} justify="center" style={{ marginTop: 32 }}>
          {solutions.map((item, index) => (
            <Col
              xs={24}
              sm={12}
              md={8}
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
            >
              <Card
                hoverable
                className="solution-card"
                cover={
                  <img
                    alt={item.title}
                    src={item.img}
                    className="solution-img"
                    loading="lazy"
                  />
                }
              >
                <div className="solution-card-content">
                  <Title level={5}>{item.title}</Title>
                  <Paragraph>{item.description}</Paragraph>
                </div>
                <Space
                  align="center"
                  style={{
                    justifyContent: "space-between",
                    width: "100%",
                    marginTop: 16,
                  }}
                >
                  <Text strong style={{ color: "#7ed957" }}>
                    {item.price}
                  </Text>
                  <Button
                    type="default"
                    icon={<ShoppingCartOutlined />}
                    size="small"
                  >
                    Add
                  </Button>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* =================== Services =================== */}
      <section className="section">
        <Title level={3} className="section-title" data-aos="fade-up">
          Our Services
        </Title>
        <Text
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          We provide comprehensive services to support your business.
        </Text>
        <Row gutter={[24, 24]} justify="center" style={{ marginTop: 32 }}>
          {services.map((srv, idx) => (
            <Col
              xs={24}
              sm={12}
              md={6}
              key={idx}
              data-aos="zoom-in-up"
              data-aos-delay={idx * 120}
            >
              <Card
                hoverable
                className="service-card"
                cover={
                  <img
                    src={srv.img}
                    alt={srv.title}
                    className="service-img"
                    loading="lazy"
                  />
                }
              >
                <Title level={5}>{srv.title}</Title>
                <Paragraph>{srv.description}</Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* =================== Latest News =================== */}
      <section className="section">
        <Title level={3} className="section-title" data-aos="fade-up">
          Latest News & Articles
        </Title>
        <Text
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Stay informed with our latest updates and insights.
        </Text>
        <Row gutter={[24, 24]} justify="center" style={{ marginTop: 32 }}>
          {news.map((article, index) => (
            <Col
              key={index}
              xs={24}
              md={20}
              data-aos="fade-right"
              data-aos-delay={index * 150}
            >
              <Card hoverable className="news-card" style={{ padding: 0 }}>
                <Row gutter={0} align="middle">
                  <Col xs={24} sm={10} md={8}>
                    <img
                      src={article.img}
                      alt={article.title}
                      className="news-img"
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Col>
                  <Col xs={24} sm={14} md={16}>
                    <div className="news-content">
                      <Title level={5}>{article.title}</Title>
                      <Text type="secondary">By Admin / {article.date}</Text>
                      <Button
                        type="link"
                        size="small"
                        style={{ paddingLeft: 0, marginTop: "auto" }}
                      >
                        Read more ›
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* =================== Our Projects =================== */}
      <section className="section">
        <Title level={3} className="section-title" data-aos="fade-up">
          Photos From Our Projects
        </Title>
        <Text
          className="section-subtitle"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Insights into our successful implementations.
        </Text>
        <Row gutter={[24, 24]} justify="center" style={{ marginTop: 32 }}>
          {projects.map((proj, idx) => (
            <Col
              xs={24}
              sm={12}
              md={6}
              key={idx}
              data-aos="zoom-in"
              data-aos-delay={idx * 300}
            >
              <Card
                hoverable
                className="project-card"
                cover={
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="project-img"
                    loading="lazy"
                  />
                }
              >
                <Text strong>{proj.title}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </section>
    </div>
  );
};

export default React.memo(Home);
