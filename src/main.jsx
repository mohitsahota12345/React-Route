import React from "react";
import ReactDOM from "react-dom/client";

// Import Ant Design first
import "antd/dist/reset.css";

// Import Tailwind after AntD so it overrides
import "./index.css";

import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
