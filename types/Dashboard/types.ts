export interface User {
  key: string;
  name: string;
  email: string;
  role: "Admin" | "Seller" | "Bidder";
  status: "Active" | "Pending" | "Suspended";
  joined: string
}
export interface Role {
    _id: string;
    name: string;
    appName: string;
    permissions: string[];
    createdAt: string;
    updatedAt: string;
}
