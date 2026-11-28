"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DatePicker } from "@/components/ui/date-picker";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BASE_URL, CONTACT_PAGE, OFFICIAL_EMAIL } from "@/lib/contants";
import { addDays, getToday } from "@/lib/utils";

const formSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.email("Please enter a valid email address"),
    phone: z
      .string()
      .min(1, "Phone number is required")
      .regex(
        /^(\+91[-\s]?)?[6789]\d{9}$/,
        "Please enter a valid Indian phone number (10 digits starting with 6, 7, 8, or 9)",
      ),
    checkIn: z.string().min(1, "Check-in date is required"),
    checkOut: z.string().min(1, "Check-out date is required"),
    message: z.string().min(1, "Please enter your message"),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    message: "Check-out date must be after check-in date",
    path: ["checkOut"],
  });

type FormValues = z.infer<typeof formSchema>;

const INPUT_FIELDS: {
  name: "email" | "phone";
  label: string;
  type: string;
  autoComplete: string;
}[] = [
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel" },
];

const DATE_FIELDS: { name: "checkIn" | "checkOut"; label: string }[] = [
  { name: "checkIn", label: "Check-in Date" },
  { name: "checkOut", label: "Check-out Date" },
];

const SubmitSuccessToast = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (searchParams.get("success") === "true") {
      toast.success("Message sent successfully", { id: "contact-success" });
      router.push(CONTACT_PAGE);
    }
  }, [searchParams, router]);

  return null;
};

const ContactForm = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      checkIn: "",
      checkOut: "",
      message: "",
    },
  });
  const formRef = useRef<HTMLFormElement>(null);
  const today = getToday();
  const checkIn = form.watch("checkIn");

  const onValid = () => formRef.current?.submit();
  const onInvalid = () =>
    toast.error("Please fill all the fields and try again.");

  return (
    <Card className="border-none bg-[#fffff9] py-0 text-black shadow-2xl [--background:#fffff9]">
      <CardContent className="p-5 sm:p-8">
        <Suspense fallback={null}>
          <SubmitSuccessToast />
        </Suspense>
        <Form {...form}>
          <form
            ref={formRef}
            onSubmit={(e) => form.handleSubmit(onValid, onInvalid)(e)}
            action={`https://formsubmit.co/${OFFICIAL_EMAIL}`}
            method="POST"
            className="space-y-6"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Contact Form Message"
            />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="basic" />
            <input
              type="hidden"
              name="_next"
              value={`${BASE_URL}${CONTACT_PAGE}?success=true`}
            />
            <input
              type="text"
              name="_honey"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input autoComplete="name" {...field} />
                  </FormControl>
                  <FormLabel>Name</FormLabel>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {INPUT_FIELDS.map(({ name, label, type, autoComplete }) => (
                <FormField
                  key={name}
                  control={form.control}
                  name={name}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type={type}
                          autoComplete={autoComplete}
                          {...field}
                        />
                      </FormControl>
                      <FormLabel>{label}</FormLabel>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
              {DATE_FIELDS.map(({ name, label }) => (
                <FormField
                  key={name}
                  control={form.control}
                  name={name}
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <DatePicker
                          value={field.value}
                          onChange={field.onChange}
                          minDate={
                            name === "checkOut" && checkIn
                              ? addDays(checkIn, 1)
                              : today
                          }
                        />
                      </FormControl>
                      <FormLabel>{label}</FormLabel>
                      <FormMessage />
                      <input type="hidden" name={name} value={field.value} />
                    </FormItem>
                  )}
                />
              ))}
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea className="h-[150px] resize-none" {...field} />
                  </FormControl>
                  <FormLabel>Message</FormLabel>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                className="!h-auto w-full transform rounded-full bg-gradient-to-r from-green-900 to-[#009669] px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-fit"
              >
                Send Query
              </Button>
              <p className="text-muted-foreground text-xs">
                We respect your privacy and never share your details.
              </p>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
