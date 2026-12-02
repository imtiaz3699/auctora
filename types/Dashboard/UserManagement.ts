export interface User {
  key: string;
  name: string;
  email: string;
  role: "Admin" | "Seller" | "Bidder";
  status: "Active" | "Pending" | "Suspended";
  joined: string
}