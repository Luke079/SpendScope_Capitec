import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import { AppShell } from './components/layout/AppShell.tsx'
import { WorkspaceProvider } from './context/WorkspaceContext.tsx'
import { CategoriesPage } from './pages/Categories.tsx'
import { DashboardPage } from './pages/Dashboard.tsx'
import { TransactionsPage } from './pages/Transactions.tsx'
import { GlobalStyles } from './styles/GlobalStyles.ts'
import { theme } from './styles/theme.ts'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <WorkspaceProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </WorkspaceProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
