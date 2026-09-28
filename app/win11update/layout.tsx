import type { Metadata } from "next";
import "./win11update.css";

export const metadata: Metadata = {
  title: "Windows 업데이트",
  description: "업데이트 작업 중",
};

export default function Win11UpdateLayout({ children }: LayoutProps<"/win11update">) {
  return children;
}
