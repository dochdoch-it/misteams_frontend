import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  message,
  Card,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import RegisterIllustration from "../assets/register_logo.jpg"; // <-- Add your image path here

const { Title, Paragraph, Text } = Typography;

interface RegisterFormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  agree: boolean;
}

const RegisterForm: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  /** Handle form submission */
  const onFinish = async (values: RegisterFormValues) => {
    try {
      setLoading(true);
      console.log("Registration Data:", values);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      message.success("Registration successful!");
      form.resetFields();
    } catch (error) {
      message.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /** Validate password confirmation */
  const validatePassword = (_: any, value: string) => {
    const password = form.getFieldValue("password");
    if (value && value !== password) {
      return Promise.reject(new Error("Passwords do not match"));
    }
    return Promise.resolve();
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f5ff 0%, #ffffff 100%)",
        padding: "20px",
        gap: "60px",
      }}
    >
      {/* ===== Left: Register Card ===== */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <Card
          style={{
            width: "100%",
            maxWidth: 480,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            borderRadius: 12,
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <Title level={2} style={{ marginBottom: 4 }}>
              Create Account
            </Title>
            <Text type="secondary">Join us and get started in seconds</Text>
          </div>

          <Form
            form={form}
            name="register"
            layout="vertical"
            onFinish={onFinish}
            requiredMark={false}
            autoComplete="off"
          >
            <Form.Item
              label="Username"
              name="username"
              rules={[
                { required: true, message: "Please enter your username" },
                { min: 3, message: "Username must be at least 3 characters" },
              ]}
            >
              <Input
                size="large"
                prefix={<UserOutlined />}
                placeholder="Enter your username"
              />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email" },
                { type: "email", message: "Invalid email address" },
              ]}
            >
              <Input
                size="large"
                prefix={<MailOutlined />}
                placeholder="Enter your email"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              hasFeedback
              rules={[
                { required: true, message: "Please enter your password" },
                {
                  pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/,
                  message:
                    "Password must be at least 6 characters and contain letters and numbers",
                },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="Enter your password"
              />
            </Form.Item>

            <Form.Item
              label="Confirm Password"
              name="confirmPassword"
              dependencies={["password"]}
              hasFeedback
              rules={[
                { required: true, message: "Please confirm your password" },
                { validator: validatePassword },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="Confirm your password"
              />
            </Form.Item>

            <Form.Item
              name="agree"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject(new Error("You must agree to continue")),
                },
              ]}
            >
              <Checkbox>
                I agree to the <a href="#">terms and conditions</a>
              </Checkbox>
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading}
                icon={loading ? <LoadingOutlined /> : undefined}
              >
                {loading ? "Registering..." : "Register"}
              </Button>
            </Form.Item>

            <Paragraph style={{ textAlign: "center", marginBottom: 0 }}>
              Already have an account?{" "}
              <a href="/login" style={{ fontWeight: 500 }}>
                Log in
              </a>
            </Paragraph>
          </Form>
        </Card>
      </div>

      {/* ===== Right: Illustration ===== */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={RegisterIllustration}
          alt="Register Illustration"
          style={{
            width: "90%",
            maxWidth: "500px",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
};

export default RegisterForm;
