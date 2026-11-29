import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import styled, { useTheme } from 'styled-components'
import { formatZar } from '../lib/format.ts'
import type { CategoryTotalDto } from '../types/api.ts'

const ChartFrame = styled.div`
  height: 260px;
`

type Slice = CategoryTotalDto & { fill: string }

export function CategoryChart({ categories }: { categories: CategoryTotalDto[] }) {
  const theme = useTheme()
  const data: Slice[] = categories.map((row) => ({
    ...row,
    fill: theme.category[row.category],
  }))

  return (
    <ChartFrame>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="label"
            innerRadius={62}
            outerRadius={92}
            paddingAngle={2}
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
