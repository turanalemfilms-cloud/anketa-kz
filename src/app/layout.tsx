import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anketa.kz — AI резюме платформасы",
  description:
    "AI көмегімен кәсіби резюме жасаңыз. Қазақстан нарығына арналған.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
