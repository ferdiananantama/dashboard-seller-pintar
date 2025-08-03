import SearchView from "@/features/categories";
import { redirect } from "next/navigation";
export default function Home() {
  return redirect("/auth/login");
}
