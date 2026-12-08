import { useQuery } from "@tanstack/react-query";
import { getStaysTodayActivity } from "../../services/apiBookings";

export function useTodayActivities() {
  const { data: todayActivities, isLoading } = useQuery({
    queryKey: ["today-activities"],
    queryFn: getStaysTodayActivity,
  });

  return { todayActivities, isLoading };
}
