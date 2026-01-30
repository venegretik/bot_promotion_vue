import {createRouter, createWebHistory} from "vue-router"
import Navigation from '@/pages/NavigationPage.vue';
import Account from '@/pages/AccountEdit.vue';
import History from '@/pages/History.vue'
import CheckPage from "@/pages/CheckPage.vue";
import OrdersPage from "@/pages/OrdersPage.vue";
import WinnersPage from "@/pages/WinnersPage.vue";
import CheckDeclared from "@/pages/CheckDeclared.vue";
import FAQ from "@/pages/FAQ.vue";
import PromotionRules from "@/pages/PromotionRules.vue";

const routes = [
    {
        path: '/',
        name: 'home',
        component: Navigation
    },
    {
        path: '/account',
        component: Account
    },
    {
        path: '/history',
        component: History
    },
    {
      path: '/checks',
      component: CheckPage
    },
    {
        path: '/orders',
        component: OrdersPage
    },
    {
        path: '/winners',
        component: WinnersPage
    },
    {
        path: '/check-declared',
        component: CheckDeclared
    },
    {
        path: '/faq',
        name: 'faq',
        component: FAQ
    },
    {
        path: '/promotion_rules',
        name: 'PromotionRules',
        component: PromotionRules
    }
]

const route = createRouter({
    routes,
    history: createWebHistory()
})

export default route;
