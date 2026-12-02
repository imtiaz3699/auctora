"use client";

import { useDashboardDispatch, useDashboardSelector } from "@/lib/redux/dashboard/hooks";
import { loginDashboard } from "@/lib/redux/dashboard/auth/dashboardAuthSlice";
import { toast } from "@/lib/toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Checkbox, Form, Input } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import AuthShell from "@/components/AuthShell";
import { useAppDispatch } from "@/lib/redux/hooks";
function DashboardLogin() {
  const dispatch = useAppDispatch();
  const auth = useDashboardSelector((state)=> state.auth)
  const router = useRouter();
  const onFinish = async (values: any) => {
    try {
      const res = await dispatch(
        loginDashboard({ ...values, appName: "auctionDashboard" }))
        .unwrap();
      if (res) {
        toast.success("Login successfull.")
        router.push("/dashboard")
      }
    } catch (e: any) {
      toast.error(e);
    }
  }

  return (
    <AuthShell
      isDashboard = {true}
      title="Welcome back"
      subtitle="Log in track your auctions."
      footer={<>Don't have an account ? <Link href="/dashboard-signup">Create an account</Link></>}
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
          {/* <Link href="/forgot-password" className="text-sm">Forgot password?</Link> */}
        </div>
        <Button type="primary" htmlType="submit" block>Log in</Button>
      </Form>
    </AuthShell>
  )
}

export default DashboardLogin
