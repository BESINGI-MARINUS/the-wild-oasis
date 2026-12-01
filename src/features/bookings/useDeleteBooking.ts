import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking as deleteBookingApi } from "../../services/apiBookings";
import toast from "react-hot-toast";

export function useDeleteBooking() {
  const queryClient = useQueryClient();
  const { mutate: deleteBooking, isPending: isDeletingBooking } = useMutation({
    mutationFn: (bookingId: string | number) =>
      deleteBookingApi(bookingId as string),
    onSuccess: () => {
      toast.success(`Booking deleted successfully `);
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: () => toast.error("Error deleting booking."),
  });

  return { deleteBooking, isDeletingBooking };
}
