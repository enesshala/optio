"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PhoneInput } from "@/components/ui/phone-input";
import type { BootcampFormCopy } from "@/config/bootcamps";
import { cn } from "@/lib/utils";
import { createBootcampContactSchema } from "@/lib/validations/contact";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import type { z } from "zod";

type Values = z.infer<ReturnType<typeof createBootcampContactSchema>>;

const inputClass =
  "h-11 rounded-lg border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-zinc-900/10 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100";
const errorClass = "border-red-500 focus-visible:ring-red-500/20";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm text-red-600 dark:text-red-400">{message}</p>;
}

export default function BootcampEnrollForm({
  copy,
  source,
}: {
  copy: BootcampFormCopy;
  source: string;
}) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const schema = useMemo(
    () =>
      createBootcampContactSchema({
        required: copy.required,
        emailInvalid: copy.emailInvalid,
        phoneInvalid: copy.phoneInvalid,
      }),
    [copy],
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      type: "bootcamp",
      name: "",
      surname: "",
      email: "",
      phone: "",
      website: "",
      source,
    },
  });

  async function onSubmit(values: Values) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || copy.error);
      reset();
      setStatus("sent");
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : copy.error);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-lg border border-emerald-600/20 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-200"
      >
        <Check className="mt-0.5 size-5 shrink-0" />
        <p className="text-base">{copy.success}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      noValidate
    >
      <input type="hidden" {...register("type")} />

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="bootcamp-website">Website</label>
        <input
          id="bootcamp-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bootcamp-name">{copy.firstName}</Label>
          <Input
            id="bootcamp-name"
            autoComplete="given-name"
            required
            aria-invalid={Boolean(errors.name)}
            className={cn(inputClass, errors.name && errorClass)}
            disabled={isSubmitting}
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bootcamp-surname">{copy.lastName}</Label>
          <Input
            id="bootcamp-surname"
            autoComplete="family-name"
            required
            aria-invalid={Boolean(errors.surname)}
            className={cn(inputClass, errors.surname && errorClass)}
            disabled={isSubmitting}
            {...register("surname")}
          />
          <FieldError message={errors.surname?.message} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="bootcamp-email">{copy.email}</Label>
        <Input
          id="bootcamp-email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.email)}
          className={cn(inputClass, errors.email && errorClass)}
          disabled={isSubmitting}
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="bootcamp-phone">{copy.phone}</Label>
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneInput
              id="bootcamp-phone"
              defaultCountry="XK"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={isSubmitting}
              required
              aria-invalid={Boolean(errors.phone)}
              className={cn(errors.phone && "[&_input]:border-red-500")}
            />
          )}
        />
        <FieldError message={errors.phone?.message} />
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {errorText}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full rounded-lg bg-zinc-950 text-[15px] font-medium text-white hover:bg-zinc-800 sm:w-auto sm:self-start sm:px-8 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            {copy.submitting}
          </>
        ) : (
          copy.submit
        )}
      </Button>
    </form>
  );
}
