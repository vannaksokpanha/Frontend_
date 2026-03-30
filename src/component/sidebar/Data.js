import {
  UilEstate, UilClipboardAlt, UilUsersAlt,
  UilPackage, UilChart, UilSignOutAlt, UilUserCircle,
} from '@iconscout/react-unicons';

export const SidebarData = [
  { icon: UilEstate,       heading: "Dashboard", path: "/dashboard" },
  { icon: UilPackage,      heading: "Products",  path: "/products"  },
  { icon: UilClipboardAlt, heading: "Orders",    path: "/orders"    },
  { icon: UilUsersAlt,     heading: "Customers", path: "/customers" },
  { icon: UilUserCircle,   heading: "Staff",     path: "/staff"     },
  { icon: UilChart,        heading: "Analytics", path: "/analytics" },
  { icon: UilSignOutAlt,   heading: "Logout",    path: "/logout"    },
];

export { CardData } from './Data.jsx';
