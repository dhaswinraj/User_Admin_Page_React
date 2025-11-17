import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter} from "react-router-dom";
import Router from "./Components/Router";


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <StrictMode>
    <Router />
    </StrictMode>
  </BrowserRouter>
);