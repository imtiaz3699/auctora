import { Tag } from "antd";
import { statusColors } from "@/lib/theme";

export default function StatusTag({ status }: { status: string }) {
  const c = statusColors[status] ?? statusColors.Ended;
  return (
    <Tag bordered={false} style={{ background: c.bg, color: c.text, fontWeight: 600, marginInlineEnd: 0 }}>
      {status}
    </Tag>
  );
}
