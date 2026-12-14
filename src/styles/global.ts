import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :focus-visible {
    outline: 2px solid #f97316;
    outline-offset: 2px;
  }

  body {
    background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.14), transparent 45%),
      linear-gradient(180deg, #0f1117 0%, #151822 100%);
    background-attachment: fixed;
    min-height: 100vh;
    color: #f8fafc;
    font-family: "Nunito", system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  body, input, button, textarea {
    font-family: "Nunito", system-ui, -apple-system, sans-serif;
    font-weight: 400;
  }

  button {
    cursor: pointer;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #0f1117;
  }

  ::-webkit-scrollbar-thumb {
    background: #2b3040;
    border-radius: 999px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #3d445a;
  }
`;
