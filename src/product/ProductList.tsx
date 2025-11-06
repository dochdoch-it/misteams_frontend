import React, { useState } from "react";
import {
  Layout,
  Row,
  Col,
  Card,
  Checkbox,
  Slider,
  Button,
  Select,
  Rate,
  Typography,
  Tag,
  Pagination,
} from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";
import "antd/dist/reset.css";

const { Sider, Content } = Layout;
const { Title, Text } = Typography;

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  rating?: number;
  reviews?: number;
  category: string;
  tag?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "MacBook Pro M2 14”",
    image:
      "https://i.pinimg.com/1200x/c8/84/7a/c8847a9b570448a244b666381cfeab68.jpg",
    price: 1899,
    rating: 5,
    reviews: 130,
    category: "laptop",
  },
  {
    id: 2,
    name: "Dell XPS 15 Gaming",
    image:
      "https://i.pinimg.com/1200x/88/86/a7/8886a71c467059fdc42c1f016647375b.jpg",
    price: 1599,
    rating: 4,
    reviews: 98,
    category: "laptop",
  },
  {
    id: 3,
    name: "ASUS Vivobook S",
    image:
      "https://i.pinimg.com/1200x/73/be/af/73beaf266ce81a057f83ddc1e73e3841.jpg",
    price: 899,
    rating: 4,
    reviews: 44,
    category: "laptop",
  },
  {
    id: 4,
    name: "Custom Gaming Desktop PC",
    image:
      "https://i.pinimg.com/736x/60/bb/cf/60bbcfaf2d62352a11ef585897588683.jpg",
    price: 2450,
    rating: 5,
    reviews: 210,
    category: "desktop",
    tag: "HOT",
  },
  {
    id: 5,
    name: "RTX 4070 GPU",
    image:
      "https://i.pinimg.com/1200x/28/60/1a/28601af20951bbddd96fbec9945570af.jpg",
    price: 599,
    rating: 5,
    reviews: 410,
    category: "gpu",
  },
  {
    id: 6,
    name: "Corsair K95 RGB Gaming Keyboard",
    image:
      "https://i.pinimg.com/1200x/85/d0/d1/85d0d1e968b281268643c156693f680c.jpg",
    price: 179,
    rating: 4,
    reviews: 72,
    category: "accessory",
  },
  {
    id: 7,
    name: "Acer 27” Curved Gaming Monitor",
    image:
      "https://i.pinimg.com/1200x/89/72/44/897244dbab1725e341b6a4ac3d3abc2f.jpg",
    price: 679,
    rating: 4,
    reviews: 88,
    category: "accessory",
  },
  {
    id: 8,
    name: "Acer 27” Curved Gaming Monitor",
    image:
      "https://i.pinimg.com/736x/3e/7b/ef/3e7bef3379750a44f2fd5673e712c784.jpg",
    price: 679,
    rating: 4,
    reviews: 88,
    category: "accessory",
  },
];

const App: React.FC = () => {
  const [sort, setSort] = useState<string>("featured");

  return (
    
    <Layout style={{ minHeight: "100vh", background: "#fff" }}>
      {/* Sidebar */}
      <Sider
        width={260}
        style={{
          background: "#fff",
          padding: "24px 16px",
          borderRight: "1px solid #f0f0f0",
        }}
      >
        <Title level={4}>Filters</Title>
        <Checkbox.Group style={{ display: "flex", flexDirection: "column" }}>
          <Checkbox value="laptop">Laptops</Checkbox>
          <Checkbox value="desktop">Desktops</Checkbox>
          <Checkbox value="gpu">Graphic Cards</Checkbox>
          <Checkbox value="accessory">Accessories</Checkbox>
        </Checkbox.Group>

        <div style={{ marginTop: 24 }}>
          <Title level={5}>Price Range</Title>
          <Slider range defaultValue={[500, 2000]} min={0} max={3000} />
        </div>

        <Button type="primary" block style={{ marginTop: 12 }}>
          Apply Filters
        </Button>
      </Sider>

      {/* Main Content */}
      <Layout>
        <Content style={{ padding: "24px" }}>
          {/* Header Row */}
          <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
            <Title level={3} style={{ margin: 0 }}>
              All Products
            </Title>
          </Row>
          <Row justify="end" align="middle" style={{ marginTop: 32,marginBottom :16 }}>
            <Col>
              <Select
                defaultValue={sort}
                onChange={(value) => setSort(value)}
                options={[
                  { label: "Sort by Featured", value: "featured" },
                  { label: "Price: Low to High", value: "low-high" },
                  { label: "Price: High to Low", value: "high-low" },
                ]}
                style={{ width: 200 }}
              />
            </Col>
          </Row>

          {/* Product Grid */}
          <Row gutter={[16, 16]}>
            {products.map((product) => (
              <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
                <Card
                  hoverable
                  style={{
                    borderRadius: 10,
                    overflow: "hidden",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                  cover={
                    <div
                      style={{
                        height: 180,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#fafafa",
                      }}
                    >
                      <img
                        alt={product.name}
                        src={product.image}
                        style={{
                          maxHeight: 160,
                          objectFit: "contain",
                          width: "100%",
                        }}
                      />
                    </div>
                  }
                  bodyStyle={{
                    padding: 16,
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                    justifyContent: "space-between",
                  }}
                >
                  {product.tag && (
                    <Tag
                      color="red"
                      style={{ position: "absolute", top: 10, left: 10 }}
                    >
                      {product.tag}
                    </Tag>
                  )}

                  <div>
                    <Title level={5} style={{ marginBottom: 4 }}>
                      {product.name}
                    </Title>
                    <Rate
                      disabled
                      defaultValue={product.rating || 4}
                      style={{ fontSize: 14 }}
                    />
                    <Text type="secondary"> ({product.reviews} reviews)</Text>
                  </div>

                  <div>
                    <Title level={4} style={{ margin: "8px 0" }}>
                      ${product.price.toLocaleString()}
                    </Title>
                    <Button
                      type="primary"
                      icon={<ShoppingCartOutlined />}
                      block
                      style={{ borderRadius: 6 }}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>          
            <Row justify={"center"}style={{marginTop :24}}>     
              <Col>
              <Pagination defaultCurrent={1} total={50} pageSize={12} />
            </Col>    
            </Row>
          {/* Sort & Pagination at Bottom */}
          
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
