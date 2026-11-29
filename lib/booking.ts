import { fleet } from "@/lib/fleet";
import { services } from "@/lib/services";

export type BookingInput = {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  passengers: string;
  service: string;
  vehicle: string;
  message: string;
  company?: string;
};

export type ValidationErrors = Partial<Record<keyof BookingInput, string>>;

export const countryCodes = [
  { code: "+39", label: "Italy +39" },
  { code: "+91", label: "India +91" },
  { code: "+44", label: "UK +44" },
  { code: "+33", label: "France +33" },
  { code: "+49", label: "Germany +49" },
  { code: "+41", label: "Switzerland +41" },
  { code: "+34", label: "Spain +34" },
  { code: "+351", label: "Portugal +351" },
  { code: "+31", label: "Netherlands +31" },
  { code: "+45", label: "Denmark +45" },
  { code: "+46", label: "Sweden +46" },
  { code: "+47", label: "Norway +47" },
  { code: "+354", label: "Iceland +354" },
  { code: "+353", label: "Ireland +353" },
  { code: "+43", label: "Austria +43" },
  { code: "+32", label: "Belgium +32" },
  { code: "+48", label: "Poland +48" },
  { code: "+1", label: "USA / Canada +1" },
  { code: "+61", label: "Australia +61" },
  { code: "+971", label: "UAE +971" },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

function todayISO(): string {
  const now = new Date();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function validateBooking(input: BookingInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!emailPattern.test(input.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!/^\+[0-9]{1,4}$/.test(input.countryCode)) {
    errors.countryCode = "Select a country code.";
  }

  const digits = input.phone.replace(/[^\d]/g, "");
  if (digits.length < 6 || digits.length > 15) {
    errors.phone = "Enter a valid phone number, including the area code.";
  }

  if (input.pickup.trim().length < 2) {
    errors.pickup = "Tell us where we should collect you.";
  }

  if (input.dropoff.trim().length < 2) {
    errors.dropoff = "Tell us your destination.";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = "Choose a pickup date.";
  } else if (input.date < todayISO()) {
    errors.date = "The pickup date cannot be in the past.";
  }

  if (!timePattern.test(input.time)) {
    errors.time = "Choose a pickup time.";
  }

  const passengers = Number(input.passengers);
  if (!Number.isInteger(passengers) || passengers < 1 || passengers > 60) {
    errors.passengers = "Enter a passenger count between 1 and 60.";
  }

  if (!services.some((service) => service.slug === input.service)) {
    errors.service = "Select a service.";
  }

  if (
    input.vehicle !== "no-preference" &&
    !fleet.some((vehicle) => vehicle.slug === input.vehicle)
  ) {
    errors.vehicle = "Select a preferred vehicle.";
  }

  if (input.message.length > 1500) {
    errors.message = "Please keep your message under 1500 characters.";
  }

  return errors;
}

export function serviceLabel(slug: string): string {
  return services.find((service) => service.slug === slug)?.name ?? slug;
}

export function vehicleLabel(slug: string): string {
  if (slug === "no-preference") return "No preference";
  return fleet.find((vehicle) => vehicle.slug === slug)?.name ?? slug;
}
