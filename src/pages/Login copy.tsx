// import React from "react";
// import { Form, Input, Button, Typography, Card } from "antd";
// import { useNavigate } from "react-router-dom";
// import "./Login.css";
// import MISLogo from "../assets/mis_logo.svg"; // Logo import

// const { Link } = Typography;

// const Login: React.FC = () => {
//   const navigate = useNavigate();

//   const onFinish = (values: any) => {
//     console.log("Success:", values);
//     // Navigate to homepage after login
//     navigate("/");
//   };

//   return (
//     <div className="login-container">
//       <Card bordered={false} className="login-card">
//         {/* Logo */}
//         <div className="login-logo">
//           <img src={MISLogo} alt="Logo" />
//         </div>

//         {/* Login Form */}
//         <Form
//           name="login"
//           layout="vertical"
//           onFinish={onFinish}
//           autoComplete="off"
//         >
//           <Form.Item
//             className="label-center"
//             label="Username or Email"
//             name="username"
//             rules={[
//               {
//                 required: true,
//                 message: "Please input your username or email!",
//               },
//             ]}
//           >
//             <Input placeholder="Enter your username or email" />
//           </Form.Item>

//           <Form.Item
//             label="Password"
//             name="password"
//             rules={[{ required: true, message: "Please input your password!" }]}
//           >
//             <Input.Password placeholder="Enter your password" />
//           </Form.Item>

//           <Form.Item>
//             <Button
//               type="primary"
//               htmlType="submit"
//               block
//               className="login-btn"
//             >
//               Login
//             </Button>
//           </Form.Item>

//           {/* Links Section */}
//           <div className="login-links">
//             <Link href="#">Forgot Password?</Link>
//             <span className="signup-text">
//               {" "}
//               | Don't have an account? <Link href="/signup">Sign up</Link>
//             </span>
//           </div>
//         </Form>
//       </Card>
//     </div>
//   );
// };

// export default Login;

// Old Login code
// import React, { useEffect } from "react";
// import { Form, Input, Button, Typography, Card } from "antd";
// import { useNavigate } from "react-router-dom";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import "./Login.css";
// import MISLogo from "../assets/mis_logo.svg";

// const { Link } = Typography;

// const Login: React.FC = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     AOS.init({ duration: 1200, once: true });
//   }, []);

//   const onFinish = (values: any) => {
//     console.log("Success:", values);
//     navigate("/");
//   };

//   return (
//     <div className="login-container">
//       <Card bordered={false} className="login-card" data-aos="zoom-in">
//         {/* Logo */}
//         <div className="login-logo" data-aos="fade-down">
//           <img src={MISLogo} alt="Logo" />
//         </div>

//         {/* Login Form */}
//         <Form
//           name="login"
//           layout="vertical"
//           onFinish={onFinish}
//           autoComplete="off"
//           data-aos="fade-up"
//         >
//           <Form.Item
//             className="label-center"
//             label="Username or Email"
//             name="username"
//             rules={[
//               {
//                 required: true,
//                 message: "សូមបញ្ចូល Username ឬ Email !",
//               },
//             ]}
//           >
//             <Input placeholder="សូមបញ្ចូល Username ឬ Email" />
//           </Form.Item>

//           <Form.Item
//             label="លេខសម្ងាត់"
//             name="password"
//             rules={[{ required: true, message: "សូមបញ្ចូលលេខសម្ងាត់ !" }]}
//           >
//             <Input.Password placeholder="សូមបញ្ចូលលេខសម្ងាត់" />
//           </Form.Item>

//           <Form.Item>
//             <Button
//               type="primary"
//               htmlType="submit"
//               block
//               className="login-btn"
//               data-aos="fade-up"
//             >
//               ចូល
//             </Button>
//           </Form.Item>

//           {/* Links Section */}
//           <div className="login-links" data-aos="fade-up">
//             <Link href="#">ភ្លេចលេខសម្ងាត់?</Link>
//             <span className="signup-text">
//               {" "}
//               | មិនទាន់មានគណនី ? <Link href="/signup">បង្កើតគណនី</Link>
//             </span>
//           </div>
//         </Form>
//       </Card>
//     </div>
//   );
// };

// export default Login;

//New login code
import React, { useEffect } from "react";
import { Form, Input, Button, Typography, Card } from "antd";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Login.css";
import MISLogo from "../assets/mis_logo.svg";
import LoginIllustration from "../assets/login_illustration.png"; // Left-side image

const { Link, Title } = Typography;

const Login: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const onFinish = (values: any) => {
    console.log("Success:", values);
    navigate("/");
  };

  return (
    <div className="login-page">
      {/* ===== Left Section ===== */}
      <div className="login-left" data-aos="fade-right">
        <img
          src={LoginIllustration}
          alt="Illustration"
          className="login-illustration"
        />
      </div>

      {/* ===== Right Section ===== */}
      <div className="login-right" data-aos="fade-left">
        <Card bordered={false} className="login-card">
          <div className="login-logo">
            <img src={MISLogo} alt="Logo" />
          </div>
          <Title level={3} className="login-title">
            សូមស្វាគមន៍ចូលមកកាន់ប្រព័ន្ធ
          </Title>

          <Form
            name="login"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            className="login-form"
          >
            <Form.Item
              label="Username or Email"
              name="username"
              rules={[
                { required: true, message: "សូមបញ្ចូល Username ឬ Email !" },
              ]}
            >
              <Input placeholder="សូមបញ្ចូល Username ឬ Email" />
            </Form.Item>

            <Form.Item
              label="លេខសម្ងាត់"
              name="password"
              rules={[{ required: true, message: "សូមបញ្ចូលលេខសម្ងាត់ !" }]}
            >
              <Input.Password placeholder="សូមបញ្ចូលលេខសម្ងាត់" />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              className="login-btn"
            >
              ចូលប្រើប្រាស់
            </Button>

            <div className="login-links">
              <Link href="#">ភ្លេចលេខសម្ងាត់?</Link>
              <span className="signup-text">
                មិនទាន់មានគណនី? <Link href="/register">បង្កើតថ្មី</Link>
              </span>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default Login;
