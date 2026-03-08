import type { Metadata } from "next";
import "../globals.css";
import AppHeader from "@/components/app/AppHeader";



export const metadata: Metadata = {
  title: "Hacktech Solution",
  description: "",
};

export default function FrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppHeader />
      {children}
    </>
  );
}