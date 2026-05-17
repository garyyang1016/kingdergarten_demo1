import { useState } from "react";
import type { BookingFormData, ValidationDetail } from "../lib/api";
import { submitBooking } from "../lib/api";

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  visit_date?: string;
  child_age?: string;
  message?: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{8,20}$/;

export function useBookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    phone: "",
    email: "",
    visit_date: "",
    child_age: 0,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState("");

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!formData.name.trim()) e.name = "此欄位為必填";
    if (!formData.phone.trim()) e.phone = "此欄位為必填";
    else if (!PHONE_REGEX.test(formData.phone)) e.phone = "請輸入有效的電話號碼";
    if (!formData.email.trim()) e.email = "此欄位為必填";
    else if (!EMAIL_REGEX.test(formData.email)) e.email = "請輸入有效的電子郵件地址";
    if (!formData.visit_date) e.visit_date = "此欄位為必填";
    else if (formData.visit_date < new Date().toISOString().split('T')[0])
      e.visit_date = "請選擇未來的日期";
    if (!formData.child_age) e.child_age = "此欄位為必填";
    return e;
  }

  function handleChange(field: keyof BookingFormData, value: string | number) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit() {
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    setServerError("");

    try {
      await submitBooking(formData);
      setStatus("success");
    } catch (err: unknown) {
      const apiErr = err as { error?: string; details?: ValidationDetail[] };
      if (apiErr.details) {
        const fieldErrors: Record<string, string> = {};
        apiErr.details.forEach((d) => {
          fieldErrors[d.field] = d.message;
        });
        setErrors(fieldErrors as FormErrors);
      } else {
        setServerError(apiErr.error || "連線異常，請稍後再試");
      }
      setStatus("error");
    }
  }

  function reset() {
    setFormData({ name: "", phone: "", email: "", visit_date: "", child_age: 0, message: "" });
    setErrors({});
    setStatus("idle");
    setServerError("");
  }

  return {
    formData,
    errors,
    status,
    serverError,
    handleChange,
    handleSubmit,
    reset,
  };
}
