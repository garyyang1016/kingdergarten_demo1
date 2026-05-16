const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080";

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  visit_date: string;
  child_age: number;
  message: string;
}

export interface BookingResponse {
  id: number;
  message: string;
}

export interface ValidationDetail {
  field: string;
  message: string;
}

export interface ApiError {
  error: string;
  details?: ValidationDetail[];
}

export async function submitBooking(
  data: BookingFormData
): Promise<BookingResponse> {
  const res = await fetch(`${API_BASE}/api/v1/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err: ApiError = await res.json();
    throw err;
  }

  return res.json();
}
