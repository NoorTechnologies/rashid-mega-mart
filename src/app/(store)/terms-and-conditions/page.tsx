import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Rashid Mega Mart",
  description: "Read the terms governing website usage, grocery order requests, confirmation, payments and delivery.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      description="These terms explain how Rashid Mega Mart provides its online grocery ordering service, how order requests are reviewed and what customers should know before placing an order."
      sections={[
        {
          title: "1. About Our Service",
          paragraphs: [
            "Rashid Mega Mart is a grocery retail and ordering service based in Ghoghar, Rewa, Madhya Pradesh. Our website helps customers explore grocery options and submit order requests for review.",
            "The ordering process is designed to allow customers to request groceries without being required to create a customer account. Order communication and confirmation may take place through WhatsApp or another communication channel provided by our team.",
            "Service availability depends on the delivery address, product availability and confirmation by Rashid Mega Mart."
          ]
        },
        {
          title: "2. Acceptance of These Terms",
          paragraphs: [
            "By accessing this website, submitting an order request or communicating with Rashid Mega Mart to purchase products, you agree to follow these terms and any applicable policies published on our website.",
            "If you do not agree with these terms, please do not submit an order through the website."
          ]
        },
        {
          title: "3. Order Requests and Approval",
          paragraphs: [
            "Submitting an order through the website or WhatsApp is a request to purchase products. It does not by itself mean that the order has been accepted or that delivery has been scheduled.",
            "Our team reviews the requested products, quantities, availability, applicable prices and delivery details before approving an order.",
            "We may contact you to clarify information or discuss changes. An order should proceed only after the final details and approval have been communicated to you."
          ]
        },
        {
          title: "4. Product Information and Availability",
          paragraphs: [
            "We make reasonable efforts to keep product information accurate. However, product availability, descriptions, pack sizes and prices may change without prior notice.",
            "Some products may become unavailable between the time a request is submitted and the time it is reviewed. If a requested item is unavailable, our team may inform you and discuss possible alternatives.",
            "A replacement or change to a requested product should be confirmed with the customer before it is included in the approved order."
          ]
        },
        {
          title: "5. Prices and Final Order Amount",
          paragraphs: [
            "The final payable amount will be communicated during order review and confirmation. It may depend on the products, quantities, applicable prices and any delivery charge communicated to you.",
            "If a price or quantity needs to change, the revised details should be explained before the order proceeds. Customers should review the final order summary before confirming.",
            "If you notice a discrepancy in the communicated amount, contact our team before completing payment."
          ]
        },
        {
          title: "6. Payment Terms",
          paragraphs: [
            "The currently offered payment methods are Cash on Delivery (COD) and UPI on delivery, subject to confirmation during order approval.",
            "The final payment amount and payment arrangement should be confirmed with our team. Please check the amount before handing over cash or completing a UPI transaction.",
            "Never share your UPI PIN, banking password, card PIN or OTP with anyone. A legitimate payment collection does not require you to disclose these credentials."
          ]
        },
        {
          title: "7. Customer Responsibilities",
          paragraphs: [
            "Customers should provide accurate contact information, a reachable mobile number and a complete delivery address when submitting an order.",
            "Please review product names, quantities, prices and delivery details communicated by our team before approving the order.",
            "Customers should remain reasonably available for order-related communication and delivery coordination after an order has been approved."
          ]
        },
        {
          title: "8. Changes and Cancellations",
          paragraphs: [
            "If you want to modify or cancel an order, contact Rashid Mega Mart as soon as possible and provide your order details.",
            "A requested change or cancellation will depend on the order's current preparation and delivery status. We will communicate whether the request can be accommodated.",
            "If an order has already been prepared or dispatched, some changes or cancellations may no longer be practical."
          ]
        },
        {
          title: "9. Delivery and Service Availability",
          paragraphs: [
            "Delivery is subject to address verification, service feasibility and order approval. Free delivery is currently offered within up to 5 KM, subject to confirmation.",
            "Delivery availability, expected timing and any applicable charge for an address outside the free delivery area will be communicated during order review.",
            "Please refer to our Delivery Policy for further information about delivery arrangements."
          ]
        },
        {
          title: "10. Limitation and Applicable Rights",
          paragraphs: [
            "We aim to provide accurate product information and reliable order coordination. However, product availability and delivery arrangements may be affected by circumstances outside our reasonable control.",
            "Nothing in these terms is intended to exclude or restrict any customer right or remedy that cannot legally be excluded under applicable Indian law."
          ]
        },
        {
          title: "11. Changes to These Terms",
          paragraphs: [
            "Rashid Mega Mart may revise these terms when its services, ordering procedures or operating practices change. Updated terms will be published on this page.",
            "The version available at the time of your subsequent use of the website will be the relevant published version. We encourage customers to review it periodically."
          ]
        },
        {
          title: "12. Contact Us",
          paragraphs: [
            "For questions about these terms, an order or our services, contact Rashid Mega Mart, Ghoghar, Rewa, Madhya Pradesh.",
            "WhatsApp: +91 89625 31603."
          ]
        }
      ]}
    />
  );
}
