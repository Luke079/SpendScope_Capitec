import { useWorkspace } from '../context/WorkspaceContext.tsx'
import { ALL_ACCOUNTS } from '../lib/workspace-search.ts'
import { DropdownSelect } from './DropdownSelect.tsx'

export function AccountSelect() {
  const { accountNumber, accounts, setAccount } = useWorkspace()

  return (
    <DropdownSelect
      label="Account"
      value={accountNumber}
      onChange={setAccount}
      data-qa="select-account"
      options={[
        { value: ALL_ACCOUNTS, label: 'All accounts' },
        ...accounts.map((account) => ({
          value: account.accountNumber,
          label: `${account.accountName} ${account.maskedNumber}`,
        })),
      ]}
    />
  )
}
