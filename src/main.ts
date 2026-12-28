import App from './App.vue';
import router from "./router";
import { createApp } from 'vue';
import vuetify from "./plugins/vuetify";
import apiClient from "./services/apiService";
import 'vuetify/styles';
import '@mdi/font/css/materialdesignicons.css';
import './assets/index.css';
import './styles/global.css';

const app = createApp(App)

app.use(vuetify)
app.use(router)
app.config.globalProperties.apiClient = apiClient;
app.mount('#app')

