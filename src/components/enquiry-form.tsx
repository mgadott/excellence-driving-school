"use client";

import {
  CheckIcon,
  CopyIcon,
  MailIcon,
  MessageCircleIcon,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { programmes } from "@/content/programmes";
import {
  buildEnquiryWhatsAppUrl,
  buildMailtoUrl,
  formatEnquiryText,
} from "@/lib/contact";
import { cn } from "cn";

type FormValues = {
  name: string;
  phone: string;
  email: string;
  programme: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  programme: "",
  message: "",
};

const programmeOptions = [
  ...programmes.map((p) => p.title),
  "Not sure yet — please advise",
];

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  const digits = values.phone.replace(/[^\d+]/g, "");
  if (digits.length < 7) {
    errors.phone = "Please enter a phone or WhatsApp number we can reach.";
  } else if (!/^\+?\d+$/.test(digits)) {
    errors.phone = "Use digits only, with an optional leading +.";
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "That email address does not look complete.";
  }

  if (!values.programme) {
    errors.programme = "Choose a programme, or select “Not sure yet”.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Tell us a little more — at least a short sentence.";
  }

  return errors;
}

export function EnquiryForm({ className }: { className?: string }) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const whatsappUrl = useMemo(
    () =>
      Object.keys(validate(values)).length === 0
        ? buildEnquiryWhatsAppUrl({
            name: values.name.trim(),
            phone: values.phone.trim(),
            email: values.email.trim() || undefined,
            programme: values.programme,
            message: values.message.trim(),
          })
        : null,
    [values]
  );

  const mailtoUrl = useMemo(() => {
    if (Object.keys(validate(values)).length !== 0 || !siteConfig.contact.email) {
      return null;
    }
    const body = formatEnquiryText({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim() || undefined,
      programme: values.programme,
      message: values.message.trim(),
    });
    return buildMailtoUrl(
      siteConfig.contact.email,
      "Driving lesson enquiry — Excellence Driving School",
      body
    );
  }, [values]);

  function update(field: keyof FormValues, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) {
      setErrors(validate(next));
    }
    setCopied(false);
  }

  function handleBlur(field: keyof FormValues) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({
      name: true,
      phone: true,
      email: true,
      programme: true,
      message: true,
    });
    if (Object.keys(found).length === 0 && whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  }

  async function handleCopy() {
    const text = formatEnquiryText({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim() || undefined,
      programme: values.programme,
      message: values.message.trim(),
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const errorText = (field: keyof FormValues) =>
    touched[field] && errors[field] ? (
      <p id={`${field}-error`} role="alert" className="mt-1.5 text-xs text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("space-y-5", className)}
    >
      <p className="border-l-2 border-green bg-light px-4 py-3 text-sm leading-relaxed text-charcoal">
        This form does not send or store anything by itself. Check your answers,
        then continue on WhatsApp — or copy the text and send it however suits
        you.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-charcoal">
            Your name <span aria-hidden className="text-green">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            placeholder="e.g. Adaeze Okafor"
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={touched.name && errors.name ? "name-error" : undefined}
            className="h-11"
          />
          {errorText("name")}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-charcoal">
            Phone or WhatsApp <span aria-hidden className="text-green">*</span>
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            placeholder="e.g. 0800 000 0000"
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={touched.phone && errors.phone ? "phone-error" : undefined}
            className="h-11"
          />
          {errorText("phone")}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-charcoal">
          Email <span className="text-grey">(optional)</span>
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          placeholder="you@example.com"
          aria-invalid={Boolean(touched.email && errors.email)}
          aria-describedby={touched.email && errors.email ? "email-error" : undefined}
          className="h-11"
        />
        {errorText("email")}
      </div>

      <div className="space-y-2">
        <Label htmlFor="programme" className="text-charcoal">
          Programme of interest <span aria-hidden className="text-green">*</span>
        </Label>
        <Select
          value={values.programme || null}
          onValueChange={(value) => update("programme", value ?? "")}
        >
          <SelectTrigger
            id="programme"
            className="h-11 w-full"
            aria-invalid={Boolean(touched.programme && errors.programme)}
            aria-describedby={
              touched.programme && errors.programme ? "programme-error" : undefined
            }
          >
            <SelectValue placeholder="Choose a programme" />
          </SelectTrigger>
          <SelectContent>
            {programmeOptions.map((title) => (
              <SelectItem key={title} value={title}>
                {title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errorText("programme")}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-charcoal">
          Your message <span aria-hidden className="text-green">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          placeholder="Tell us your experience level, your goals and a convenient time to reach you."
          aria-invalid={Boolean(touched.message && errors.message)}
          aria-describedby={touched.message && errors.message ? "message-error" : undefined}
          className="min-h-32"
        />
        {errorText("message")}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          className="bg-green font-semibold text-white hover:bg-green-dark"
        >
          <MessageCircleIcon aria-hidden />
          {whatsappUrl ? "Continue on WhatsApp" : "Check my answers"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleCopy}
          disabled={Object.keys(validate(values)).length > 0}
        >
          {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
          {copied ? "Copied" : "Copy enquiry text"}
        </Button>
        {mailtoUrl ? (
          <Button
            type="button"
            variant="ghost"
            size="lg"
            onClick={() => {
              window.location.href = mailtoUrl;
            }}
          >
            <MailIcon aria-hidden />
            Send by email
          </Button>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-grey">
        WhatsApp opens in a new tab with your answers already written out — you
        review and press send there. Nothing is submitted until you do.
        {siteConfig.contact.email
          ? ""
          : " Email delivery will be available once the school confirms an address."}
      </p>
    </form>
  );
}
