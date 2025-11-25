import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import SweetAlertService from "../lib/sweet-alert-service";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type FormData = z.infer<typeof formSchema>;

interface UseContactFormReturn {
  form: ReturnType<typeof useForm<FormData>>;
  isSubmitting: boolean;
  onSubmit: (data: FormData) => Promise<void>;
}

export const useContactForm = (): UseContactFormReturn => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: FormData): Promise<void> => {
    setIsSubmitting(true);

    try {
      await submitFormData(data);
      await SweetAlertService.showSuccess(
        "Your message has been sent successfully. We'll get back to you soon!"
      );
      form.reset();
    } catch (error) {
      await SweetAlertService.showError(
        "There was an error submitting your form. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    isSubmitting,
    onSubmit,
  };
};

const submitFormData = async (data: FormData): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Form submitted:", data);
};
