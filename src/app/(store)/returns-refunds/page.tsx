import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Returns & Refunds | Rashid Mega Mart",
  description: "Learn how to report missing, incorrect, damaged or unsatisfactory grocery items and request a resolution.",
};

export default function ReturnsRefundsPage() {
  return (
    <PolicyPage
      title="Returns & Refunds"
      description="We want you to receive the groceries you ordered in the expected condition. This policy explains how to report an issue, how we review requests and how an appropriate resolution is communicated."
      sections={[
        {
          title: "1. Our Commitment to Customers",
          paragraphs: [
            "Rashid Mega Mart aims to fulfil approved grocery orders accurately and handle customer concerns fairly. If something is missing, incorrect or damaged, please inform us so that we can review the matter.",
            "Every request is considered according to the product, order details, nature of the concern and applicable customer rights."
          ]
        },
        {
          title: "2. Incorrect or Missing Items",
          paragraphs: [
            "If an item is missing from your delivery or you receive a product different from the one confirmed in your order, contact us through WhatsApp as soon as reasonably possible.",
            "Please share your name, order details and a clear explanation of the difference. Our team will compare the concern with the approved order and delivery information.",
            "Where appropriate, we will discuss a suitable resolution after reviewing the details."
          ]
        },
        {
          title: "3. Damaged or Poor-Quality Products",
          paragraphs: [
            "If a product arrives visibly damaged, spoiled or otherwise appears unsuitable, please contact our team promptly after delivery.",
            "Where possible, provide clear photographs of the product and its packaging. This helps us understand the issue and review the request accurately.",
            "Please retain the product and packaging until our team has advised you on the next steps, where practical."
          ]
        },
        {
          title: "4. Perishable and Fresh Grocery Items",
          paragraphs: [
            "Fresh and perishable grocery products can be affected by storage conditions, handling and the time elapsed after delivery. For this reason, freshness or quality concerns should be reported as soon as possible.",
            "Please avoid unnecessarily using, consuming or disposing of a disputed product before contacting us, where it is safe and practical to retain it for review.",
            "Our team will assess the concern based on the product type, available information and circumstances of the delivery."
          ]
        },
        {
          title: "5. How to Submit a Complaint",
          paragraphs: [
            "Contact our WhatsApp support at +91 89625 31603 and provide your name, order details, the affected product and a short description of the issue.",
            "If photographs or other relevant information are available, share them with the support team to assist the review.",
            "Please provide accurate information so that we can investigate the concern and communicate the next steps."
          ]
        },
        {
          title: "6. Review and Possible Resolution",
          paragraphs: [
            "Each request is reviewed individually. We may contact you for additional information or clarification before deciding how to resolve the concern.",
            "Depending on the circumstances, an appropriate resolution may include a replacement, correction of the order or refund, where applicable and agreed after review.",
            "The resolution will take account of the product, nature of the issue, order information and applicable legal requirements. This does not mean that every request automatically qualifies for a refund or replacement."
          ]
        },
        {
          title: "7. Refund Method and Processing",
          paragraphs: [
            "If a refund is approved, our team will communicate the approved amount, refund method and expected process directly with you.",
            "The time required to complete a refund may depend on the agreed method and the relevant payment provider or transaction process.",
            "Please retain any relevant order or payment confirmation until the matter has been resolved."
          ]
        },
        {
          title: "8. Order Cancellation",
          paragraphs: [
            "If you wish to cancel an order, contact us as early as possible. Whether cancellation can be accommodated depends on the preparation and delivery status of the order.",
            "Our team will review the request and communicate the available options. Any payment-related resolution will be explained based on the actual order circumstances and applicable requirements."
          ]
        },
        {
          title: "9. Customer Rights",
          paragraphs: [
            "This policy describes our process for handling customer concerns. It does not remove or restrict any rights or remedies available to customers under applicable consumer protection laws in India.",
            "If you believe your concern has not been addressed appropriately, please contact our team again with the relevant order details."
          ]
        },
        {
          title: "10. Contact for Returns and Refunds",
          paragraphs: [
            "For missing, incorrect, damaged or other order-related concerns, contact Rashid Mega Mart, Ghoghar, Rewa, Madhya Pradesh.",
            "WhatsApp support: +91 89625 31603. Please mention that your message concerns a return, replacement or refund request."
          ]
        }
      ]}
    />
  );
}
