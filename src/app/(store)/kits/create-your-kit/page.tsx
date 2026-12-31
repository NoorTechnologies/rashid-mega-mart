import type { Metadata } from "next";
import CustomKitBuilder from "@/components/kits/CustomKitBuilder";

export const metadata: Metadata = {
  title: "Create Your Own Grocery Kit | Rashid Mega Mart",
  description:
    "Choose your favourite grocery essentials and create a custom grocery kit with Rashid Mega Mart.",
};

export default function CreateYourKitPage() {
  return <CustomKitBuilder />;
}