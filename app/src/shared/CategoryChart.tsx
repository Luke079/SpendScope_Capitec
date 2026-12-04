import { useNavigate } from 'react-router-dom'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import styled, { useTheme } from 'styled-components'
import { formatZar } from '../lib/format.ts'
import type { CategoryTotalDto } from '../types/api.ts'

const ChartFrame = styled.div<{ $clickable: boolean }>`
  position: relative;
  flex: 1 1 auto;
  width: 100%;
  height: 260px;
  min-height: 260px;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};

  .recharts-responsive-container {
    position: absolute;
    inset: 0;
  }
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
        <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="label"
            innerRadius="65%"
            outerRadius="96%"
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
