import { readPhone } from "@/lib/session";
import { redirect } from "next/navigation";

export default function Home() {
  if (readPhone()) redirect("/app");
  redirect("/login");
}
