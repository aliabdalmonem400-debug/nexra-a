import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { defaultLocale, isValidLocale } from "@/lib/i18n/config";

export default async function RootPage() {
  const cookieStore = await cookies();
  const saved = cookieStore.get("NEXT_LOCALE")?.value;
  const locale = saved && isValidLocale(saved) ? saved : defaultLocale;
  redirect(`/${locale}`);
}
