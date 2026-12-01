'use client'
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Checkbox, Form, Input } from "antd";
import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import AuthShell from "@/components/AuthShell";
import { toast } from "@/lib/toast";
import { API_URL } from "@/lib/config";
type Form = {
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  confirm: string,
}
function DashboardSignup() {
  const router = useRouter();
    const onFinish = async (values: Form) => {
      try {
        const payload = {
          fullName: values.firstName + " " + values.lastName,
          email:values.email,
          password:values.confirm,
          appName:'auction'
        }
        const response = await fetch(`${API_URL}/api/v1/dashboard/auth/dashboard-signup`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Signup failed.");
        }
        router.push("/dashboard-login");
        toast.success("Signup Successfull.")
        return result.message || "Signup successful.";
      } catch (e:any) {
        toast.error(e.message)
        throw new Error(e instanceof Error ? e.message : "Something went wrong.");
      }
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
  )
}

export default DashboardSignup
