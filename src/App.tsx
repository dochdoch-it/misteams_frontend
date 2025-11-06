<<<<<<< HEAD
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
=======
    import { useState } from 'react'
    import type { FormProps } from 'antd';
    import { Button, Modal,Checkbox, Form, Input } from 'antd';
    // import reactLogo from './assets/react.svg'
    // import viteLogo from '/vite.svg'
    import './App.css'

    function App() {
      // const [count, setCount] = useState(0);
        const [isModalOpen, setIsModalOpen] = useState(false);

        const showModal = () => {
            setIsModalOpen(true);
        };

        const handleOk = () => {
            setIsModalOpen(false);
        };

        const handleCancel = () => {
            setIsModalOpen(false);
        };
        type FieldType = {
            username?: string;
            password?: string;
            remember?: string;
        };

        const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
            console.log('Success:', values);
        };

        const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
            console.log('Failed:', errorInfo);
        };

      return (
        <>
          {/*<div>*/}
          {/*  <a href="https://vite.dev" target="_blank">*/}
          {/*    <img src={viteLogo} className="logo" alt="Vite logo" />*/}
          {/*  </a>*/}
          {/*  <a href="https://react.dev" target="_blank">*/}
          {/*    <img src={reactLogo} className="logo react" alt="React logo" />*/}
          {/*  </a>*/}
          {/*</div>*/}
          {/*<h1>Vite + React</h1>*/}
          {/*<div className="card">*/}
          {/*  <button onClick={() => setCount((count) => count + 1)}>*/}
          {/*    count is {count}*/}
          {/*  </button>*/}
          {/*  <p>*/}
          {/*    Edit <code>src/App.tsx</code> and save to test HMR*/}
          {/*  </p>*/}
          {/*</div>*/}
          {/*<p className="read-the-docs">*/}
          {/*  Click on the Vite and React logos to learn more*/}
          {/*</p>*/}
            <div>
                <Button type="primary" onClick={showModal}>
                    ចុចទីនេះដើម្បីចុះឈ្មោះ
                </Button>
                <Modal
                    title="ចុះឈ្មោះ"
                    closable={{ 'aria-label': 'Custom Close Button' }}
                    open={isModalOpen}
                    onOk={handleOk}
                    onCancel={handleCancel}
                    footer={null}
                >
                    <div>
                        <Form
                            name="basic"
                            labelCol={{ span: 8 }}
                            wrapperCol={{ span: 16 }}
                            style={{ maxWidth: 600 }}
                            initialValues={{ remember: false }}
                            onFinish={onFinish}
                            onFinishFailed={onFinishFailed}
                            autoComplete="off"
                        >
                            <Form.Item<FieldType>
                                label="ឈ្មោះអ្នកប្រើប្រាស់"
                                name="username"
                                rules={[{ required: true, message: 'សូមបញ្ចូលឈ្មោះរបស់អ្នក!' }]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item<FieldType>
                                label="លេខសម្ងាត់"
                                name="password"
                                rules={[{ required: true, message: 'សូមបញ្ចូលលេខសម្ងាត់!' }]}
                            >
                                <Input.Password />
                            </Form.Item>

                            <Form.Item<FieldType> name="remember" valuePropName="checked" label={null}>
                                <Checkbox>ចងចាំខ្ញុំ</Checkbox>
                            </Form.Item>

                            <Form.Item label={null}>
                                <Button type="primary" htmlType="submit">
                                    បញ្ជូន
                                </Button>
                            </Form.Item>
                        </Form>
                    </div>
                </Modal>
            </div>
        </>
      )
    }

    export default App
>>>>>>> ca7d355 (new from Rathana)
