// Inter variable servida por el propio sitio: la misma letra en Windows, Android y Apple.
import '@fontsource-variable/inter'
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { vAparecer } from './components/aparecer/aparecer.js'
import { inject } from '@vercel/analytics'

inject()

createApp(App).directive('aparecer', vAparecer).mount('#app')
