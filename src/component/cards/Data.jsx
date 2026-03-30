import { UilUsdSquare, UilMoneyWithdrawal, UilUsersAlt } from '@iconscout/react-unicons';

export const CardData = [
  {
    title: "Sales",
    color: {
      background: "rgba(255, 107, 107, 0.1)",
      boxShadow: "0px 4px 15px rgba(255, 107, 107, 0.4)"
    },
    barValue: 75,
    png: UilUsdSquare,
    series: [{ name: "Sales", data: [10, 20, 15, 30, 25, 40, 35] }]
  },
  {
    title: "Revenue",
    color: {
      background: "rgba(107, 255, 107, 0.1)",
      boxShadow: "0px 4px 15px rgba(107, 255, 107, 0.4)"
    },
    barValue: 60,
    png: UilMoneyWithdrawal,
    series: [{ name: "Revenue", data: [50, 45, 60, 55, 70, 65, 80] }]
  },
  {
    title: "Users",
    color: {
      background: "rgba(107, 107, 255, 0.1)",
      boxShadow: "0px 4px 15px rgba(107, 107, 255, 0.4)"
    },
    barValue: 85,
    png: UilUsersAlt,
    series: [{ name: "Users", data: [20, 25, 30, 35, 40, 45, 50] }]
  }
];