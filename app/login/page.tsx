"use client";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { loginUser } from "@/lib/redux/auth/authSlice";
import { toast } from "@/lib/toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Checkbox, Form, Input } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import AuthShell from "@/components/AuthShell";
export default function LoginPage() {
  const dispatch = useAppDispatch();


  const { loading, error,token,user } = useAppSelector((state) => state.auth)
  console.log(token,user,'falsdjfhlasdjfhlakjsdfhlkajshd')
    const router = useRouter();
  const onFinish = async (values: any) => {
    try {
      const res = await dispatch(
        loginUser({ ...values, appName: 'auction' }))
        .unwrap();
       if (res.success) {
        toast.success("Login successfull.")
      }
    } catch (e: any) {
      toast.error(e)
      console.log(e, 'fasdlfjhalsdkjfhlasjkdfksd');
    }

  };
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to place bids and track your auctions."
      footer={<>New to Auctora? <Link href="/signup">Create an account</Link></>}
    >
      <Form layout="vertical" size="large" onFinish={onFinish} requiredMark={false}>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Enter a valid email address" }]}>
          <Input prefix={<MailOutlined />} placeholder="you@example.com" />
        </Form.Item>
        <Form.Item name="password" label="Password" rules={[{ required: true, message: "Enter your password" }]}>
          <Input.Password prefix={<LockOutlined />} placeholder="Your password" />
        </Form.Item>
        <div className="mb-5 flex items-center justify-between">
          <Form.Item name="remember" valuePropName="checked" noStyle><Checkbox>Remember me</Checkbox></Form.Item>
          <Link href="/forgot-password" className="text-sm">Forgot password?</Link>
        </div>
        <Button type="primary" htmlType="submit" block>Log in</Button>
      </Form>
    </AuthShell>
  );
}
