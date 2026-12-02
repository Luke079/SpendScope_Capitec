import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { AppShell } from "./shared/layout/AppShell.tsx";
import { AppProvider } from "./context/AppContext.tsx";
import { CategoriesPage } from "./features/categories/Categories.tsx";
import { DashboardPage } from "./features/dashboard/Dashboard.tsx";
import { TransactionsPage } from "./features/transactions/Transactions.tsx";
import { GlobalStyles } from "./shared/styles/GlobalStyles.ts";
import { theme } from "./shared/styles/theme.ts";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <AppProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </AppProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
