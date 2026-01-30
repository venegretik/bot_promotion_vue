import './assets/main.css'
import router from '@/router/router.js';
import {createApp, ref} from 'vue'
import App from './App.vue'
import store from "@/store";
let app = createApp(App)

app.use(store).use(router).mount('#app')
