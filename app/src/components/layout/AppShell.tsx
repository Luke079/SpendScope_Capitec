import { Outlet } from "react-router-dom";
import { usePeriod } from "../../context/PeriodContext.tsx";
import { useCustomer } from "../../hooks/useCustomer.ts";
import { formatMonthYear } from "../../lib/format.ts";
import { PeriodSelect } from "../PeriodSelect.tsx";
import {
  Brand,
  BrandCopy,
  CustomerCard,
  HeadingBlock,
  Main,
  MainHeader,
  Mark,
  Nav,
  NavItem,
  Shell,
  Sidebar,
} from "./AppShell.styled.tsx";

const NAV = [
  { to: "/", label: "Overview" },
  { to: "/categories", label: "Categories" },
  { to: "/transactions", label: "Transactions" },
];

export function AppShell() {
  const customer = useCustomer();
  const { from, to } = usePeriod();
  const search = `from=${from}&to=${to}`;

  return (
    <Shell>
      <Sidebar>
        <Brand>
          <Mark>S</Mark>
          <BrandCopy>
            <strong>SpendScope</strong>
            <span>Insights</span>
          </BrandCopy>
        </Brand>
        <Nav>
          {NAV.map((item) => (
            <NavItem
              key={item.to}
              to={`${item.to}?${search}`}
              end={item.to === "/"}
            >
              {item.label}
            </NavItem>
          ))}
        </Nav>
        <CustomerCard>
          <strong>{customer.data?.displayName ?? "Loading customer"}</strong>
          <span>
            {customer.data
              ? `${customer.data.accountName} · ${customer.data.maskedAccount}`
              : "Global One"}
          </span>
        </CustomerCard>
      </Sidebar>
      <Main>
        <MainHeader>
          <HeadingBlock>
            <h1>
              {customer.data
                ? `Hello, ${customer.data.firstName}`
                : "SpendScope"}
            </h1>
            <p>Spending insights for {formatMonthYear(from)}</p>
          </HeadingBlock>
          <PeriodSelect />
        </MainHeader>
        <Outlet />
      </Main>
    </Shell>
  );
}
