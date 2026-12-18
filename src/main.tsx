import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { getRouterBasename } from "./config/router";
import { brand } from "./config/brand";
import "./global.css";

document.title = `${brand.name}`;
document
  .querySelector<HTMLMetaElement>('meta[name="description"]')
  ?.setAttribute("content", brand.metaDescription);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={getRouterBasename()}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
