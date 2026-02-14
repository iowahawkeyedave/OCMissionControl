import { redirect } from "next/navigation";

export default function CalendarRedirectPage() {
  redirect("/ops?tab=calendar");
}
