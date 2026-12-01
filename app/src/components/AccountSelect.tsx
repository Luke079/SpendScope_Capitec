import { useWorkspace } from '../context/WorkspaceContext.tsx'
import { ALL_ACCOUNTS } from '../lib/workspace-search.ts'
import { Label, Select } from './HeaderControl.styled.tsx'

export function AccountSelect() {
  const { accountNumber, accounts, setAccount } = useWorkspace()

  return (
    <Label>
      Account
      <Select
        value={accountNumber}
        onChange={(event) => setAccount(event.target.value)}
        data-qa="select-account"
      >
        <option value={ALL_ACCOUNTS}>All accounts</option>
        {accounts.map((account) => (
          <option key={account.accountNumber} value={account.accountNumber}>
            {account.accountName} {account.maskedNumber}
          </option>
        ))}
      </Select>
    </Label>
  )
}
