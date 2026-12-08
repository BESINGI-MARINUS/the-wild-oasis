import {
  BanknotesIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";
import Stat from "./Stat";
import type { BookingType, DashboardBooking } from "../../utils/types";
import { formatCurrency } from "../../utils/helpers";

function Stats({
  bookings,
  confirmedStays,
  numDays,
  cabinCount,
}: {
  bookings: DashboardBooking[];
  confirmedStays: Pick<BookingType, "numNights">[];
  numDays: number;
  cabinCount: number;
}) {
  // 1. Calc # of Bookings
  const numOfBookings = bookings.length;

  //   2. Calc Total Sales
  const sales = bookings.reduce((acc, cur) => acc + cur?.totalPrice, 0);

  //   3. Occupancy Rate
  const occupation =
    confirmedStays.reduce((acc, cur) => acc + cur.numNights, 0) /
    (numDays * cabinCount);
  return (
    <>
      <Stat
        title="Bookings"
        icon={<BriefcaseIcon />}
        value={numOfBookings}
        color="blue"
      />
      <Stat
        title="Sales"
        icon={<BanknotesIcon />}
        value={formatCurrency(sales)}
        color="green"
      />
      <Stat
        title="Check ins"
        icon={<CalendarDaysIcon />}
        value={confirmedStays.length}
        color="indigo"
      />
      <Stat
        title="Occupancy rate"
        icon={<ChartBarIcon />}
        value={Math.round(occupation * 100) + "%"}
        color="yellow"
      />
    </>
  );
}

export default Stats;
