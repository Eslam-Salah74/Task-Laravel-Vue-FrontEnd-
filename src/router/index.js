import { createRouter, createWebHistory } from "vue-router";

import Login from "../components/auth/Login.vue";
import Register from "../components/auth/Register.vue";

import DashboardLayout from "../components/layouts/DashboardLayout.vue";

import Home from "../components/dashboard/Home.vue";
import ProductsList from "../components/products/ProductsList.vue";
import CreateProduct from "../components/products/CreateProduct.vue";
import EditProduct from "../components/products/EditProduct.vue";
import OrdersList from "../components/orders/OrdersList.vue";
import OrderDetails from "../components/orders/OrderDetails.vue";
import UserCart from "../components/cart/UserCart.vue";
import CreateOrder from "../components/orders/CreateOrder.vue";

const routes = [
    { path: "/", name: "login", component: Login },
    { path: "/register", name: "register", component: Register },

    {
        path: "/",
        component: DashboardLayout,
        children: [
            { path: "dashboard", name: "dashboard", component: Home },

            // Products
            { path: "products", name: "products", component: ProductsList },
            { path: "products/create", name: "products.create", component: CreateProduct },
            { path: "products/:id/edit", name: "EditProduct", component: EditProduct, props: true },

            // Orders
            { path: "orders", name: "orders", component: OrdersList },
            { path: "orders/:id", name: "OrderDetails", component: OrderDetails, props: true },
            { path: "orders/create", name: "CreateOrder", component: CreateOrder},

            // Cart
            { path: "cart", name: "UserCart", component: UserCart },
            
        ]
    }
];


const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
