import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)

// Estilos mediante CSS convencional; el tema visual se definira mas adelante.
app.use(PrimeVue, { unstyled: true })
app.use(router)
app.mount('#app')
