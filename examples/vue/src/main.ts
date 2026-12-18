import { createApp } from 'vue';
import { SpuiPlugin } from '@simple-portal-ui/vue';
import '@simple-portal-ui/vue/style.css';
import './styles.css';
import App from './App.vue';

createApp(App).use(SpuiPlugin).mount('#app');
