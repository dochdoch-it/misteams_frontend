import React from "react";
import { Row, Col, Card, Typography, Form, Input, Button, Space } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  FacebookFilled,
  TwitterSquareFilled,
  LinkedinFilled,
  YoutubeFilled,
} from "@ant-design/icons";
import "./Contact.css";

const { Title, Text } = Typography;

const Contact: React.FC = () => {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    console.log("Form submitted:", values);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="hero-content">
          <Title level={2} style={{ color: "white" }}>
            Contact us
          </Title>
          <Text style={{ color: "white", fontSize: 16 }}>
            Kassapay is ready to provide the right solution according to your needs
          </Text>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="contact-container">
        <Card className="contact-card" bordered={false}>
          <Row gutter={[32, 32]}>
            {/* Left side */}
            <Col xs={24} md={12}>
              <Title level={4}>Get in touch</Title>
              <Text type="secondary">
                Sociisq viverra lectus placerat sem efficitur molestie vehicula cubilia.
              </Text>

              <div className="contact-info">
                <Space direction="vertical" size="large">
                  <div>
                    <EnvironmentOutlined className="icon" />
                    <div>
                      <Title level={5}>Head Office</Title>
                      <Text>Jln Cempaka Wangi No 22<br />Jakarta - Indonesia</Text>
                    </div>
                  </div>

                  <div>
                    <MailOutlined className="icon" />
                    <div>
                      <Title level={5}>Email Us</Title>
                      <Text>support@yourdomain.tld<br />help@yourdomain.tld</Text>
                    </div>
                  </div>

                  <div>
                    <PhoneOutlined className="icon" />
                    <div>
                      <Title level={5}>Call Us</Title>
                      <Text>Phone: +6221.2002.2012<br />Fax: +6221.2002.2013</Text>
                    </div>
                  </div>
                </Space>
              </div>

              <div className="social-links">
                <Title level={5}>Follow our social media</Title>
                <Space size="middle">
                  <FacebookFilled />
                  <TwitterSquareFilled />
                  <LinkedinFilled />
                  <YoutubeFilled />
                </Space>
              </div>
            </Col>

            {/* Right side */}
            <Col xs={24} md={12}>
              <Title level={4}>Send us a message</Title>
              <Form layout="vertical" form={form} onFinish={handleSubmit}>
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                      <Input placeholder="Name" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item name="company" label="Company">
                      <Input placeholder="Company" />
                    </Form.Item>
                  </Col>
                </Row>

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item name="phone" label="Phone">
                      <Input placeholder="Phone" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item name="email" label="Email" rules={[{ type: "email" }]}>
                      <Input placeholder="Email" />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item name="subject" label="Subject">
                  <Input placeholder="Subject" />
                </Form.Item>

                <Form.Item name="message" label="Message">
                  <Input.TextArea placeholder="Message" rows={4} />
                </Form.Item>

                <Button type="primary" htmlType="submit" block>
                  Send
                </Button>
              </Form>
            </Col>
          </Row>
        </Card>
      </div>

      {/* Google Map Section */}
      <div className="map-container">
        <iframe
          title="Google Map"
          src="https://share.google/YuyjhfQmbGBq1wOHZ"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
