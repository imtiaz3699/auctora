import type { ThemeConfig } from "antd";

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: "#C49A50",
    colorPrimaryHover: "#D6AD60",
    colorSuccess: "#16845B",
    colorError: "#C44747",
    colorWarning: "#A66A13",
    colorInfo: "#315EAD",
    colorLink: "#A77D37",
    colorLinkHover: "#805E29",
    colorText: "#172235",
    colorTextSecondary: "#4B5563",
    colorTextPlaceholder: "#9CA3AF",
    colorBgLayout: "#F5F1E8",
    colorBorder: "#D8D2C6",
    colorBorderSecondary: "#E5DED1",
    controlOutline: "#C49A5033",
    borderRadius: 8,
    fontFamily: "var(--font-inter), system-ui, sans-serif",
  },
  components: {
    Button: { primaryColor: "#101B2D", defaultShadow: "none", primaryShadow: "none", fontWeight: 600 },
    Input: { activeBorderColor: "#C49A50", hoverBorderColor: "#B99A65", activeShadow: "0 0 0 3px #C49A5033" },
    Table: { headerBg: "#EEE9DF", headerColor: "#344054", rowHoverBg: "#F2EBDD", borderColor: "#E5DED1" },
    Menu: {
      darkItemBg: "#101B2D", darkSubMenuItemBg: "#0A1220", darkItemColor: "#D1D5DB",
      darkItemHoverBg: "#1B2A40", darkItemHoverColor: "#FFFFFF",
      darkItemSelectedBg: "#263449", darkItemSelectedColor: "#D6AD60",
    },
    Layout: { siderBg: "#101B2D", headerBg: "#FFFFFF", bodyBg: "#F5F1E8" },
    Card: { colorBorderSecondary: "#E5DED1" },
    Pagination: { itemActiveBg: "#C49A50" },
  },
};

export const statusColors: Record<string, { bg: string; text: string }> = {
  Live: { bg: "#DDF5E8", text: "#167348" },
  Upcoming: { bg: "#E4EDFF", text: "#315EAD" },
  Ended: { bg: "#ECECEC", text: "#626262" },
  Cancelled: { bg: "#FCE4E4", text: "#B63838" },
  Pending: { bg: "#FFF0D4", text: "#A66A13" },
  Sold: { bg: "#E9E0F6", text: "#7046A3" },
  Active: { bg: "#DDF5E8", text: "#167348" },
  Suspended: { bg: "#FCE4E4", text: "#B63838" },
  "Highest Bid": { bg: "#DDF5E8", text: "#167348" },
  Outbid: { bg: "#FCE4E4", text: "#B63838" },
};
