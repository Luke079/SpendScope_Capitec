import { useNavigate } from 'react-router-dom'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import styled, { useTheme } from 'styled-components'
import { formatZar } from '../lib/format.ts'
import type { CategoryTotalDto } from '../types/api.ts'

const ChartFrame = styled.div<{ $clickable: boolean }>`
  height: 260px;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
`

type Slice = CategoryTotalDto & { fill: string }

export function CategoryChart({
  categories,
  periodQuery,
}: {
  categories: CategoryTotalDto[]
  periodQuery?: string
}) {
  const theme = useTheme()
  const navigate = useNavigate()
  const data: Slice[] = categories.map((row) => ({
    ...row,
    fill: theme.category[row.category],
  }))

  return (
    <ChartFrame $clickable={Boolean(periodQuery)}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="label"
            innerRadius={62}
            outerRadius={92}
            paddingAngle={2}
            onClick={(_, index) => {
              const row = data[index]
              if (!periodQuery || !row) return
              navigate(`/transactions?${periodQuery}&category=${row.category}`)
            }}
          >
            {data.map((row) => (
              <Cell key={row.category} fill={row.fill} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => formatZar(Number(value ?? 0))}
            contentStyle={{
              borderRadius: 12,
              border: `1px solid ${theme.colors.line}`,
              fontFamily: theme.fonts.body,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}
