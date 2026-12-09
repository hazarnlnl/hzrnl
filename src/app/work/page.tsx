import type { Metadata } from "next";
import IndexGrid from "./IndexGrid";

export const metadata: Metadata = {
  title: "Index – Hazar nl",
};

export default function IndexPage() {
  return <IndexGrid />;
}
