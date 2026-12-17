export interface User {
  key: string;
  name: string;
  email: string;
  role: "Admin" | "Seller" | "Bidder";
  status: boolean;
  joined: string;
  roleId: string;
}
export interface Role {
  _id: string;
  name: string;
  appName: string;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}
export interface UserFilters {
  name: string,
  email: string
}


export interface Auction {
  auctionNumber: string,
  categoryId: null,
  createdBy: string,
  currency: string,
  description: string,
  endDate: string,
  startDate: string,
  status: string,
  thumbnail: string,
  title: string,
  _id: string,
  category: string,
  createdById: string,
  thumbnailUrl: string,
}
export interface Category {
  name: string,
  description: string,
  _id: string,
}

export interface Lot {
  lotNumber: string,
  title: string,
  description: string,
  brand: string,
  model: string,
  startingPrice: string,
  currentBid: string,
  minimumBidIncrement: string,
  _id: string,
}

export interface LotFilters {
  page: number,
  limit: number,
  total: number,
  title: string,
  auction: string,
  lotNumber: string,
}

export interface LotFormValues {
  lotNumber: string
  title: string,
  description: string,
  brand: string,
  model: string,
  startingPrice: string,
  currentBid: string,
  minimumBidIncrement: string
}