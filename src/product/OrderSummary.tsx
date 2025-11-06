import React from "react";
import {
  Card,
  Col,
  Row,
  Typography,
  Steps,
  Divider,
  Avatar,
  Space,
  Button,
} from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import "./OrderSummary.css"; // ✅ import CSS file

const { Title, Text } = Typography;

const OrderSummary: React.FC = () => {
  return (
    <div className="order-container">
      {/* Header Section */}
      <div className="order-header">
        <Title level={2} className="order-header-title">
          Tracking Order
        </Title>
        <Text type="secondary" className="order-header-subtitle">
          Track your order details and delivery status below
        </Text>
      </div>

      <Title level={5}>Order ID : 356925420</Title>
      <Text type="secondary">Thank you. Your order has been Confirmed.</Text>

      {/* Steps */}
      <Steps
        current={3}
        className="order-steps"
        items={[
          { title: "Cart" },
          { title: "Delivery & Payment" },
          { title: "Summary" },
          { title: "Done" },
        ]}
      />

      {/* Product Card */}
      <Card className="product-card">
        <Row gutter={16} align="middle">
          <Col span={4}>
            <img
              src="data:image/jpeg;base64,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"
              alt="MacBook Air"
              className="product-image"
            />
          </Col>
          <Col span={16}>
            <Title level={5}>Laptop</Title>
            <Text strong>MacBook Air</Text>
            <br />
            <Text type="secondary">Color: Black </Text>
          </Col>
          <Col span={4} className="price-column">
            <Text strong>$1500.00</Text>
            <br />
            <Button type="text" icon={<DeleteOutlined />} danger />
          </Col>
        </Row>
      </Card>

      {/* Order Summary */}
      <Card title="Order Summary" className="order-summary-card">
        <Row justify="space-between">
          <Col>
            <Text>Subtotal</Text>
          </Col>
          <Col>
            <Text>$1690.26</Text>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col>
            <Text>Shipping Charge</Text>
          </Col>
          <Col>
            <Text>$60.00</Text>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col>
            <Text>Taxes</Text>
          </Col>
          <Col>
            <Text>$80.00</Text>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col>
            <Text>Discount</Text>
          </Col>
          <Col>
            <Text>-$10.00</Text>
          </Col>
        </Row>
        <Divider />
        <Row justify="space-between">
          <Col>
            <Text strong>Total</Text>
          </Col>
          <Col>
            <Text strong>$1820.26</Text>
          </Col>
        </Row>
      </Card>

      {/* Customer Information */}
      <Row gutter={[16, 16]} align="stretch">
        <Col xs={24} md={6}>
          <Card
            title="Customer"
            extra={<Text type="secondary">1 Order</Text>}
            className="info-card"
          >
            <Space direction="vertical">
              <Avatar>J</Avatar>
              <Text strong>John Smith</Text>
            </Space>
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card
            title="Customer Information"
            extra={<EditOutlined />}
            className="info-card"
          >
            <Space direction="vertical">
              <Text>
                <MailOutlined /> john.smith@gmail.com
              </Text>
              <Text>
                <PhoneOutlined /> +91 94256 32056
              </Text>
            </Space>
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card
            title="Shipping Address"
            extra={<EditOutlined />}
            className="info-card"
          >
            <Text>
              <EnvironmentOutlined /> 123 Elm Street
              <br />
              Anytown, USA 12345
              <br />
              United States
            </Text>
            <Button type="link" className="map-button">
              select on map
            </Button>
          </Card>
        </Col>

        <Col xs={24} md={6}>
          <Card title="Billing Address" className="info-card">
            <Text>Same as shipping address</Text>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default OrderSummary;
