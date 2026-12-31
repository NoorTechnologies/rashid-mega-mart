import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Returns & Refunds | Rashid Mega Mart",
  description: "Learn how to report grocery order issues and request a suitable resolution.",
};

export default function ReturnsRefundsPage() {
  return (
    <PolicyPage
      title="Returns & Refunds"
      description="Your satisfaction matters. If something is not right with your order, let us know and we will review it."
      sections={[
        {
          title: "When to Contact Us",
          paragraphs: [
            "Please contact us if you receive a missing, incorrect or visibly damaged item, or if a delivered product has a genuine quality concern.",
            "For freshness or quality concerns, inform us as soon as possible after delivery."
          ]
        },
        {
          title: "How to Report an Issue",
          paragraphs: [
            "Message us on WhatsApp at +91 89625 31603 with your name, order details and a brief description of the issue.",
            "Where possible, share clear photographs of the affected product and packaging. Please retain the item until our team advises you."
          ]
        },
        {
          title: "Review & Resolution",
          paragraphs: [
            "Our team will review the order and the information provided. We may contact you if further details are needed.",
            "Depending on the situation, an appropriate resolution may include a replacement, correction or refund. The outcome will be communicated after review."
          ]
        },
        {
          title: "Refunds & Cancellations",
          paragraphs: [
            "If a refund is approved, our team will confirm the amount and refund method with you. Processing time may depend on the payment method involved.",
            "For cancellations, contact us as early as possible. Requests depend on the preparation and delivery status of the order."
          ]
        },
        {
          title: "Customer Rights",
          paragraphs: [
            "Every concern is handled individually and fairly. This policy does not limit any rights available to customers under applicable Indian law.",
            "For assistance, contact Rashid Mega Mart, Ghoghar, Rewa, Madhya Pradesh, on WhatsApp at +91 89625 31603."
          ]
        }
      ]}
    />
  );
}