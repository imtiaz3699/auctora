"use client";
import { useState } from "react";
import Link from "next/link";
import { Alert, Button, Form, Input } from "antd";
import { MailOutlined } from "@ant-design/icons";
import AuthShell from "@/components/AuthShell";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your email and we'll send you a reset link."
      footer={<>Remembered it? <Link href="/login">Back to log in</Link></>}
    >
      {sent ? (
        <Alert type="success" showIcon message="Check your inbox" description="If an account exists for that email, a reset link is on its way." />
      ) : (
        <Form layout="vertical" size="large" requiredMark={false} onFinish={(v) => { console.log(v); setSent(true); }}>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Enter a valid email address" }]}>
            <Input prefix={<MailOutlined />} placeholder="you@example.com" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>Send reset link</Button>
        </Form>
      )}
    </AuthShell>
  );
}
