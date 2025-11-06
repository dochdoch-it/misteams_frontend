// import React, { useEffect, useState } from "react";
// import { Form, Input, Button, Typography, Card, message } from "antd";
// import { useNavigate } from "react-router-dom";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import "./Login.css";
// import MISLogo from "../assets/mis_logo.svg";
// import LoginIllustration from "../assets/login_illustration.png";
// import { login as loginService } from "../services/authService";

// const { Link, Title } = Typography;

// const Login: React.FC = () => {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);
//   const [messageApi, contextHolder] = message.useMessage();

//   useEffect(() => {
//     AOS.init({ duration: 1500, once: true });
//   }, []);

//   const onFinish = async (values: any) => {
//     setLoading(true);

//     try {
//       const response = await loginService(values.username, values.password);

//       if (response && response.success) {
//         // Show the success message first
//         messageApi.success(response.message || "✅ ចូលប្រើប្រាស់ជោគជ័យ!");

//         if (response.data?.access_token) {
//           localStorage.setItem("token", response.data.access_token);
//         }

//         // ✅ FIX: Wait 1.5 seconds before redirecting to the home page
//         setTimeout(() => {
//           navigate("/");
//         }, 1500); // 1500ms = 1.5 seconds
//       } else {
//         messageApi.error(
//           response?.message || "❌ Username ឬ Password មិនត្រឹមត្រូវ!"
//         );
//         setLoading(false); // Stop loading on failure
//       }
//     } catch (error) {
//       messageApi.error("❌ មានបញ្ហាក្នុងការចូលប្រព័ន្ធ!");
//       setLoading(false); // Stop loading on error
//     }
//     // We remove finally block because loading state is now handled inside success/error blocks
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="login-page">
//         {/* ===== Left Section ===== */}
//         <div className="login-left" data-aos="fade-right">
//           <img
//             src={LoginIllustration}
//             alt="Illustration"
//             className="login-illustration"
//           />
//         </div>

//         {/* ===== Right Section ===== */}
//         <div className="login-right" data-aos="fade-left">
//           <Card className="login-card">
//             <div className="login-logo">
//               <img src={MISLogo} alt="Logo" />
//             </div>
//             <Title level={3} className="login-title">
//               សូមស្វាគមន៍ចូលមកកាន់ប្រព័ន្ធ
//             </Title>

//             <Form
//               name="login"
//               layout="vertical"
//               onFinish={onFinish}
//               autoComplete="off"
//               className="login-form"
//             >
//               <Form.Item
//                 label="Username or Email"
//                 name="username"
//                 rules={[
//                   { required: true, message: "សូមបញ្ចូល Username ឬ Email !" },
//                 ]}
//               >
//                 <Input placeholder="សូមបញ្ចូល Username ឬ Email" />
//               </Form.Item>

//               <Form.Item
//                 label="លេខសម្ងាត់"
//                 name="password"
//                 rules={[{ required: true, message: "សូមបញ្ចូលលេខសម្ងាត់ !" }]}
//               >
//                 <Input.Password placeholder="សូមបញ្ចូលលេខសម្ងាត់" />
//               </Form.Item>

//               <Button
//                 type="primary"
//                 htmlType="submit"
//                 block
//                 className="login-btn"
//                 loading={loading}
//               >
//                 ចូលប្រើប្រាស់
//               </Button>

//               <div className="login-links">
//                 <Link href="#">ភ្លេចលេខសម្ងាត់?</Link>
//                 <span className="signup-text">
//                   មិនទាន់មានគណនី? <Link href="/register">បង្កើតថ្មី</Link>
//                 </span>
//               </div>
//             </Form>
//           </Card>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Login;

//English Translation of Texts Used:
import React, { useEffect, useState } from "react";
import { Form, Input, Button, Typography, Card, message } from "antd";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Login.css";
import MISLogo from "../assets/mis_logo.svg";
import LoginIllustration from "../assets/login_illustration.png";
import { login as loginService } from "../services/authService";

const { Link, Title } = Typography;

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    AOS.init({ duration: 1500, once: true });
  }, []);

  const onFinish = async (values: any) => {
    setLoading(true);

    try {
      const response = await loginService(values.username, values.password);

      if (response && response.success) {
        // Show the success message first
        messageApi.success(response.message || "✅ Login successful!");

        if (response.data?.access_token) {
          localStorage.setItem("token", response.data.access_token);
        }

        // Wait 1.5 seconds before redirecting to the home page
        setTimeout(() => {
          navigate("/");
        }, 1500); // 1500ms = 1.5 seconds
      } else {
        messageApi.error(
          response?.message || "❌ Incorrect Username or Password!"
        );
        setLoading(false); // Stop loading on failure
      }
    } catch (error) {
      messageApi.error("❌ An error occurred during login!");
      setLoading(false); // Stop loading on error
    }
  };

  return (
    <>
      {contextHolder}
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
          <Card className="login-card">
            <div className="login-logo">
              <img src={MISLogo} alt="Logo" />
            </div>
            <Title level={3} className="login-title">
              Welcome Back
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
                  {
                    required: true,
                    message: "Please enter your Username or Email!",
                  },
                ]}
              >
                <Input placeholder="Enter your Username or Email" />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Please enter your password!" },
                ]}
              >
                <Input.Password placeholder="Enter your password" />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                block
                className="login-btn"
                loading={loading}
              >
                Login
              </Button>

              <div className="login-links">
                <Link href="#">Forgot password?</Link>
                <span className="signup-text">
                  Don't have an account? <Link href="/register">Sign up</Link>
                </span>
              </div>
            </Form>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Login;
