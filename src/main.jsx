import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { Provider, useSelector } from "react-redux";
import { store } from "./app/store";

// ✅ This applies Redux theme to <html>
function ThemeWrapper({ children }) {
  const mode = useSelector((s) => s.theme.mode);

  useEffect(() => {
    const root = document.documentElement; // <html>
    if (mode === "dark") root.classList.add("dark");
    else root.classList.remove("dark");

    localStorage.setItem("theme", mode);
  }, [mode]);

  return children;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <ThemeWrapper>
      <App />
    </ThemeWrapper>
  </Provider>
);
