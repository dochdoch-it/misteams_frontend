import React from "react";
import { Layout, Row, Col, Typography, Space, Input, Button } from "antd";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  FacebookFilled,
} from "@ant-design/icons";
import "./Footer.css";

const { Footer } = Layout;
const { Title, Text, Link } = Typography;
const { TextArea } = Input;

const AppFooter: React.FC = () => {
  return (
    <Footer className="footer">
      <div className="footer-container">
        <Row gutter={[32, 32]}>
          {/* About Us */}
          <Col xs={24} sm={12} md={8}>
            <Title level={4} className="footer-section-title">
              About Us
            </Title>
            <ul className="footer-list">
              <li>› Our Services</li>
              <li>› Products</li>
              <li>› Blog</li>
              <li>› Contact Us</li>
              <li>› Become a Partner</li>
            </ul>
          </Col>

          {/* Contact */}
          <Col xs={24} sm={12} md={8}>
            <Title level={4} className="footer-section-title">
              Contact
            </Title>
            <Space direction="vertical" size="middle" className="footer-contact">
              <Text>
                <PhoneOutlined className="icon-green" /> 016 647 601 / 089 647 601
              </Text>
              <Text>
                <MailOutlined className="icon-green" /> info@misteams.com
              </Text>
              <Text>
                <EnvironmentOutlined className="icon-green" /> Address: Padang Village,
                Ream Commune, Prey Nob District, Sihanoukville Province
              </Text>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FacebookFilled className="facebook-icon" />{" "}
                <Text strong>Follow us on Facebook</Text>
              </a>
            </Space>
          </Col>

          {/* Email Us */}
          <Col xs={24} sm={24} md={8}>
            <Title level={4} className="footer-section-title">
              Email Us
            </Title>
            <Space direction="vertical" style={{ width: "100%" }}>
              <Input placeholder="Name" />
              <Input placeholder="Subject" />
              <TextArea rows={4} placeholder="Message" />
              <Button type="primary" block className="send-btn">
                Send Message
              </Button>
            </Space>
          </Col>
        </Row>

        {/* Bottom line */}
        <div className="footer-bottom">
          <Text type="secondary">
            Copyright © {new Date().getFullYear()} by MIS TEAMS. All rights
            reserved.
          </Text>
        </div>
      </div>
    </Footer>
  );
};

export default AppFooter;
