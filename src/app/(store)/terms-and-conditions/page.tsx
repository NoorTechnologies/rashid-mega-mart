import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Rashid Mega Mart",
  description: "Terms for using the Rashid Mega Mart website and placing grocery order requests.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      description="A few simple terms to keep every order clear, fair and convenient."
      sections={[
        {
          title: "Using Our Website",
          paragraphs: [
            "This website helps customers explore grocery products and submit order requests to Rashid Mega Mart, Ghoghar, Rewa, Madhya Pradesh.",
            "By using this website or placing an order request, you agree to these terms and the other applicable policies published here."
          ]
        },
        {
          title: "Orders & Confirmation",
          paragraphs: [
            "An order submitted through the website or WhatsApp is a request, not an automatic confirmation.",
            "Our team checks availability, quantities, prices and delivery details. Your order proceeds only after the final details are communicated and approved."
          ]
        },
        {
          title: "Products & Pricing",
          paragraphs: [
            "Product availability, descriptions, pack sizes and prices may change. If an item is unavailable or a detail needs correction, our team will discuss it with you.",
            "Any revised product, quantity or price should be confirmed with you before the order proceeds."
          ]
        },
        {
          title: "Payments & Delivery",
          paragraphs: [
            "Payment is currently available through Cash on Delivery (COD) or UPI on delivery, subject to confirmation.",
            "Free delivery is currently offered within up to 5 KM, subject to location confirmation. Delivery beyond this area and any applicable charge will be discussed before order approval."
          ]
        },
        {
          title: "Customer Responsibilities",
          paragraphs: [
            "Please provide a correct delivery address, reachable phone number and accurate order details. Review the final order summary before confirming.",
            "For changes or cancellations, contact us as early as possible. Requests depend on the preparation and delivery status of your order."
          ]
        },
        {
          title: "Applicable Law & Contact",
          paragraphs: [
            "These terms are subject to applicable laws in India. Nothing here is intended to remove any customer right that cannot legally be excluded.",
            "For questions or assistance, contact Rashid Mega Mart, Ghoghar, Rewa, Madhya Pradesh, on WhatsApp at +91 89625 31603."
          ]
        }
      ]}
    />
  );
}