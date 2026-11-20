import { useQuery } from "@tanstack/react-query";
import { getBooking } from "../../services/apiBookings";
import { useParams } from "react-router-dom";

export function useBooking() {
  const { bookingId } = useParams<{ bookingId: string }>();

  const {
    data: booking,
    isError,
    error,
    isLoading,
  } = useQuery({
    queryKey: ["Booking"],
    queryFn: () => getBooking(bookingId as string),
  });

  return { booking, isError, error, isLoading };
}
