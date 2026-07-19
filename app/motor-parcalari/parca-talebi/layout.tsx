import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Parça Talep Formu",
  description:
    "Motoport Kadıköy parça talep formu. Aradığınız motosiklet parçası ve aksesuarı için bize ulaşın.",
};

export default function PartRequestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
