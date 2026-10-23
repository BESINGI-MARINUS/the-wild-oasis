import { useQuery } from "@tanstack/react-query";
import { getBookings, type SortByType } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export function useBookings() {
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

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
    data: { data: bookings, count } = { data: [], count: 0 },
    isError,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["bookings", filter, sortBy, page],
    queryFn: () => getBookings({ filter, sortBy, page }),
  });

  return { bookings, isError, error, isLoading, count };
}
