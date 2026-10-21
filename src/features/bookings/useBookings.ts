import { useQuery } from "@tanstack/react-query";
import { getBookings, type SortByType } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export function useBookings() {
  const [searchParams] = useSearchParams();

  // 1. Filter
  const statusFilter = searchParams.get("status") || "all";
  const filter =
    !statusFilter || statusFilter === "all"
      ? null
      : { field: "status", status: statusFilter };

  // 2. Sort
  const sortByRaw = searchParams.get("sortBy") || "startDate-desc";
  const [sortField, sortOrder] = sortByRaw.split("-");
  const sortBy: SortByType = {
    field: sortField,
    order: sortOrder === "asc" ? "asc" : "desc",
  };

  const {
    data: bookings,
    isError,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["bookings", filter, sortBy],
    queryFn: () => getBookings({ filter, sortBy }),
  });

  return { bookings, isError, error, isLoading };
}
