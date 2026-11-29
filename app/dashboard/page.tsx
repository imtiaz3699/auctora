"use client";
import { Button, Card, Col, Row, Statistic, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import StatusTag from "@/components/StatusTag";

interface Bid { key: string; item: string; amount: string; status: string; ends: string }

const bids: Bid[] = [
  { key: "1", item: "1968 Heuer Carrera Chronograph", amount: "$4,850", status: "Highest Bid", ends: "2h 14m" },
  { key: "2", item: "Venetian harbour, oil on canvas", amount: "$11,900", status: "Outbid", ends: "5h 41m" },
  { key: "3", item: "Art Deco sapphire ring", amount: "$2,100", status: "Highest Bid", ends: "1d 3h" },
  { key: "4", item: "Dickens first edition set", amount: "$7,450", status: "Sold", ends: "Closed" },
];

const columns: ColumnsType<Bid> = [
  { title: "Item", dataIndex: "item", ellipsis: true },
  { title: "Your bid", dataIndex: "amount", render: (v) => <span className="font-semibold text-gold-dark">{v}</span> },
  { title: "Status", dataIndex: "status", render: (s) => <StatusTag status={s} /> },
  { title: "Time left", dataIndex: "ends", responsive: ["md"] },
  { title: "", key: "a", render: () => <Button size="small" style={{ background: "#1B2A40", color: "#fff", border: 0 }}>View details</Button> },
];

const stats = [
  { title: "Active bids", value: 8 },
  { title: "Items won", value: 14 },
  { title: "Watchlist", value: 23 },
  { title: "Total spent", value: 38420, prefix: "$" },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl sm:text-3xl">Welcome back, Imtiaz</h1>
      <p className="mb-6 mt-1">Here is what is happening with your auctions today.</p>

      <Row gutter={[16, 16]}>
        {stats.map((s) => (
          <Col key={s.title} xs={12} lg={6}>
            <Card><Statistic title={s.title} value={s.value} prefix={s.prefix} valueStyle={{ fontFamily: "var(--font-playfair)", color: "#172235" }} /></Card>
          </Col>
        ))}
      </Row>

      <Card title="Your recent bids" className="!mt-4" extra={<a href="/dashboard/my-bids">See all bids</a>}>
        <Table columns={columns} dataSource={bids} pagination={false} scroll={{ x: 560 }} />
      </Card>
    </div>
  );
}
