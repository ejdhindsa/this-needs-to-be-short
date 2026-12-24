import { createApp } from "vue";
import { createPinia } from "pinia";
import "@unwreck/core/reset";
import "@unwreck/core/css";
import "@unwreck/core/palettes/unburnt";
import "@unwreck/core/palettes/unlit";
import "@unwreck/core/fonts.css";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@fontsource/ubuntu-mono/latin-400.css";
import "@fontsource/ubuntu-mono/latin-700.css";
import "./style.scss";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.mount("#app");
