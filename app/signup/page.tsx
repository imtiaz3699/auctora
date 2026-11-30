"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Checkbox, Form, Input } from "antd";
import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import AuthShell from "@/components/AuthShell";
import { signupUser } from "@/lib/redux/auth/authSlice";

export default function SignupPage() {
  const router = useRouter();
  const onFinish = (values: unknown) => {
    console.log(values,'valueslfhasldfjhdsa'); 
    // signupUser()
    // router.push("/dashboard");
  };
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start bidding in minutes."
      footer={<>Already have an account? <Link href="/login">Log in</Link></>}
    >
      <Form layout="vertical" size="large" onFinish={onFinish} requiredMark={false}>
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Form.Item name="firstName" label="First name" rules={[{ required: true, message: "Enter your first name" }]}>
            <Input prefix={<UserOutlined />} placeholder="Imtiaz" />
          </Form.Item>
          <Form.Item name="lastName" label="Last name" rules={[{ required: true, message: "Enter your last name" }]}>
            <Input placeholder="Khan" />
          </Form.Item>
        </div>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Enter a valid email address" }]}>
          <Input prefix={<MailOutlined />} placeholder="you@example.com" />
        </Form.Item>
        <Form.Item name="password" label="Password" rules={[{ required: true, min: 8, message: "Use at least 8 characters" }]} hasFeedback>
          <Input.Password prefix={<LockOutlined />} placeholder="At least 8 characters" />
        </Form.Item>
        <Form.Item
          name="confirm" label="Confirm password" dependencies={["password"]} hasFeedback
          rules={[
            { required: true, message: "Confirm your password" },
            ({ getFieldValue }) => ({
              validator: (_, v) => (!v || getFieldValue("password") === v ? Promise.resolve() : Promise.reject(new Error("Passwords do not match"))),
            }),
          ]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Repeat your password" />
        </Form.Item>
        <Form.Item name="terms" valuePropName="checked"
          rules={[{ validator: (_, v) => (v ? Promise.resolve() : Promise.reject(new Error("Accept the terms to continue"))) }]}>
          <Checkbox>I agree to the <Link href="#">Terms</Link> and <Link href="#">Privacy Policy</Link></Checkbox>
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Create account</Button>
      </Form>
    </AuthShell>
  );
}
