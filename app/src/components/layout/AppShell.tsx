import { Outlet } from "react-router-dom";
import capitecLogo from "../../assets/capitec-logo.png";
import { useWorkspace } from "../../context/WorkspaceContext.tsx";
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
  const workspace = useWorkspace();
  const search = workspaceSearch(workspace.query);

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
        {workspace.ready ? (
          <HeaderFilters>
            <AccountSelect />
            <PeriodSelect />
          </HeaderFilters>
        ) : null}
      </Header>
      <Main>
        {workspace.loading ? <LoadingState label="Loading accounts" /> : null}
        {workspace.error ? (
          <ErrorState message={workspace.error} />
        ) : null}
        {workspace.ready ? <Outlet /> : null}
      </Main>
    </Shell>
  );
}
