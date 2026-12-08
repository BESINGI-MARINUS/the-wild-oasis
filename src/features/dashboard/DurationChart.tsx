import styled from "styled-components";
import Heading from "../../ui/Heading";
import {
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  Tooltip,
  type PieSectorShapeProps,
} from "recharts";
import { useDarkMode } from "../../contexts/DarkModeContext";
import type { BookingType } from "../../utils/types";

type DurationDatum = {
  duration: string;
  value: number;
  fill: string;
};

const ChartBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 2.4rem 3.2rem;
  grid-column: 3 / span 2;

  & > *:first-child {
    margin-bottom: 1.6rem;
  }

  & .recharts-pie-label-text {
    font-weight: 600;
  }
`;

const startDataLight: DurationDatum[] = [
  {
    duration: "1 night",
    value: 0,
    fill: "#ef4444",
  },
  {
    duration: "2 nights",
    value: 0,
    fill: "#f97316",
  },
  {
    duration: "3 nights",
    value: 0,
    fill: "#eab308",
  },
  {
    duration: "4-5 nights",
    value: 0,
    fill: "#84cc16",
  },
  {
    duration: "6-7 nights",
    value: 0,
    fill: "#22c55e",
  },
  {
    duration: "8-14 nights",
    value: 0,
    fill: "#14b8a6",
  },
  {
    duration: "15-21 nights",
    value: 0,
    fill: "#3b82f6",
  },
  {
    duration: "21+ nights",
    value: 0,
    fill: "#a855f7",
  },
];

const startDataDark: DurationDatum[] = [
  {
    duration: "1 night",
    value: 0,
    fill: "#b91c1c",
  },
  {
    duration: "2 nights",
    value: 0,
    fill: "#c2410c",
  },
  {
    duration: "3 nights",
    value: 0,
    fill: "#a16207",
  },
  {
    duration: "4-5 nights",
    value: 0,
    fill: "#4d7c0f",
  },
  {
    duration: "6-7 nights",
    value: 0,
    fill: "#15803d",
  },
  {
    duration: "8-14 nights",
    value: 0,
    fill: "#0f766e",
  },
  {
    duration: "15-21 nights",
    value: 0,
    fill: "#1d4ed8",
  },
  {
    duration: "21+ nights",
    value: 0,
    fill: "#7e22ce",
  },
];

function renderSector({ payload, ...props }: PieSectorShapeProps) {
  return <Sector {...props} fill={payload.fill} stroke={payload.fill} />;
}

function prepareData(
  startData: DurationDatum[],
  stays: Pick<BookingType, "numNights">[],
): DurationDatum[] {
  const data = startData.map((item) => ({ ...item }));

  for (const stay of stays) {
    const nights = stay.numNights;
    const duration =
      nights === 1
        ? "1 night"
        : nights === 2
          ? "2 nights"
          : nights === 3
            ? "3 nights"
            : nights >= 4 && nights <= 5
              ? "4-5 nights"
              : nights >= 6 && nights <= 7
                ? "6-7 nights"
                : nights >= 8 && nights <= 14
                  ? "8-14 nights"
                  : nights >= 15 && nights <= 21
                    ? "15-21 nights"
                    : nights > 21
                      ? "21+ nights"
                      : null;

    const item = data.find((entry) => entry.duration === duration);
    if (item) item.value += 1;
  }

  return data.filter((item) => item.value > 0);
}

function DurationChart({
  confirmedStay,
}: {
  confirmedStay: Pick<BookingType, "numNights">[];
}) {
  const { isDarkMode } = useDarkMode();
  const startData = isDarkMode ? startDataDark : startDataLight;
  const data = prepareData(startData, confirmedStay);

  return (
    <ChartBox>
      <Heading as="h2">Stay Duration Summary</Heading>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            nameKey="duration"
            dataKey="value"
            innerRadius={85}
            outerRadius={110}
            cx="48%"
            cy="50%"
            paddingAngle={3}
            shape={renderSector}
          />
          <Legend
            position="right"
            layout="vertical"
            width="30%"
            iconSize={15}
            iconType="circle"
          />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </ChartBox>
  );
}

export default DurationChart;
