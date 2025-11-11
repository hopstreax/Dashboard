import { ChartColumn, Home, NotepadText, Package, PackagePlus, Settings, ShoppingBag, UserCheck, UserPlus, Users } from "lucide-react";

import ProfileImage from "@/assets/profile-image.png";
import ProductImage from "@/assets/product-image.jpg";
import mouse from "@/assets/mouse.jpg";
import keyboard from "@/assets/keyboard.jpg";
import headphones from "@/assets/headphones.jpg";
import laptop from "@/assets/laptop.jpg";
import smartphone from "@/assets/smartphone.jpg";
import smartwatch from "@/assets/smartwatch.jpg";
import speaker from "@/assets/speaker.jpg";

export const navbarLinks = [
    {
        title: "Dashboard",
        links: [
            {
                label: "Dashboard",
                icon: Home,
                path: "/",
            },
            {
                label: "Analytics",
                icon: ChartColumn,
                path: "/analytics",
            },
            {
                label: "Reports",
                icon: NotepadText,
                path: "/reports",
            },
        ],
    },
    {
        title: "Customers",
        links: [
            {
                label: "Customers",
                icon: Users,
                path: "/customers",
            },
            {
                label: "New customer",
                icon: UserPlus,
                path: "/new-customer",
            },
            {
                label: "Verified customers",
                icon: UserCheck,
                path: "/verified-customers",
            },
        ],
    },
    {
        title: "Products",
        links: [
            {
                label: "Products",
                icon: Package,
                path: "/products",
            },
            {
                label: "New product",
                icon: PackagePlus,
                path: "/new-product",
            },
            {
                label: "Inventory",
                icon: ShoppingBag,
                path: "/inventory",
            },
        ],
    },
    {
        title: "Settings",
        links: [
            {
                label: "Settings",
                icon: Settings,
                path: "/settings",
            },
        ],
    },
];

export const overviewData = [
    {
        name: "Jan",
        total: 1000,
    },
    {
        name: "Feb",
        total: 3000,
    },
    {
        name: "Mar",
        total: 2500,
    },
    {
        name: "Apr",
        total: 4000,
    },
    {
        name: "May",
        total: 3300,
    },
    {
        name: "Jun",
        total: 2800,
    },
    {
        name: "Jul",
        total: 5200,
    },
    {
        name: "Aug",
        total: 5500,
    },
    {
        name: "Sep",
        total: 2000,
    },
    {
        name: "Oct",
        total: 4000,
    },
    {
        name: "Nov",
        total: 1500,
    },
    {
        name: "Dec",
        total: 2500,
    },
];

export const recentSalesData = [
    {
        id: 1,
        name: "Himanshu Patro",
        email: "hpatro@email.com",
        image: ProfileImage,
        total: 1500,
    },
    {
        id: 2,
        name: "Anjali Kumari",
        email: "anjali@email.com",
        image: ProfileImage,
        total: 2000,
    },
    {
        id: 3,
        name: "Ansh Saraf",
        email: "sarafAnsh@email.com",
        image: ProfileImage,
        total: 4000,
    },
    {
        id: 4,
        name: "Anannya Chandra",
        email: "anannya@email.com",
        image: ProfileImage,
        total: 3000,
    },
    {
        id: 5,
        name: "Suhani Jha",
        email: "suhani@email.com",
        image: ProfileImage,
        total: 2500,
    },
    {
        id: 6,
        name: "Abhishek Sahu",
        email: "abhishek@email.com",
        image: ProfileImage,
        total: 4500,
    },
    {
        id: 7,
        name: "Rohit Gupta",
        email: "rohit@email.com",
        image: ProfileImage,
        total: 5300,
    },
];

export const topProducts = [
    {
        number: 1,
        name: "Wireless Headphones",
        image: headphones,
        description: "High-quality noise-canceling wireless headphones.",
        price: 99.99,
        status: "In Stock",
        rating: 4.5,
    },
    {
        number: 2,
        name: "Smartphone",
        image: smartphone,
        description: "Latest 5G smartphone with excellent camera features.",
        price: 799.99,
        status: "In Stock",
        rating: 4.7,
    },
    {
        number: 3,
        name: "Gaming Laptop",
        image: laptop,
        description: "Powerful gaming laptop with high-end graphics.",
        price: 1299.99,
        status: "Out of Stock",
        rating: 4.8,
    },
    {
        number: 4,
        name: "Smartwatch",
        image: smartwatch,
        description: "Stylish smartwatch with fitness tracking features.",
        price: 199.99,
        status: "Out of Stock",
        rating: 4.4,
    },
    {
        number: 5,
        name: "Bluetooth Speaker",
        image: speaker,
        description: "Portable Bluetooth speaker with deep bass sound.",
        price: 59.99,
        status: "In Stock",
        rating: 4.3,
    },
    {
        number: 7,
        name: "Mechanical Keyboard",
        image: keyboard,
        description: "Mechanical keyboard with customizable RGB lighting.",
        price: 89.99,
        status: "In Stock",
        rating: 4.7,
    },
    {
        number: 8,
        name: "Wireless Mouse",
        image: mouse,
        description: "Ergonomic wireless mouse with precision tracking.",
        price: 49.99,
        status: "In Stock",
        rating: 4.5,
    },

];
