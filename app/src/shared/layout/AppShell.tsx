import { Outlet } from "react-router-dom";
import capitecLogo from "../../assets/capitec-logo.png";
import { useApp } from "../../context/AppContext.tsx";
import { workspaceSearch } from "../../lib/workspace-search.ts";
import { AccountSelect } from "../AccountSelect.tsx";
import { PeriodSelect } from "../PeriodSelect.tsx";
import { ErrorState, LoadingState } from "../StatusState.tsx";
import {
  Brand,
  BrandName,
  CapitecLogo,
  Header,
  HeaderFilters,
  Main,
  PoweredBy,
  Shell,
} from "./AppShell.styled.tsx";

export function AppShell() {
  const app = useApp();
  const search = workspaceSearch(app.query);

  return (
    <Shell>
      <Header>
        <Brand>
          <BrandName data-qa="button-home" to={`/?${search}`}>
            SpendScope
          </BrandName>
          <PoweredBy>
            <span>powered by</span>
            <CapitecLogo src={capitecLogo} alt="Capitec Bank" width={300} height={52} />
          </PoweredBy>
        </Brand>
        {app.ready ? (
          <HeaderFilters>
            <AccountSelect />
            <PeriodSelect />
          </HeaderFilters>
        ) : null}
      </Header>
      <Main>
        {app.loading ? <LoadingState label="Loading accounts" /> : null}
        {app.error ? (
          <ErrorState onRetry={app.retry} />
        ) : null}
        {app.ready ? <Outlet /> : null}
      </Main>
    </Shell>
  );
}
