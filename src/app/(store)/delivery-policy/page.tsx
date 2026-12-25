import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Delivery Policy | Rashid Mega Mart",
  description: "Read about delivery coverage, free delivery eligibility, order approval, delivery coordination and payment on delivery.",
};

export default function DeliveryPolicyPage() {
  return (
    <PolicyPage
      title="Delivery Policy"
      description="From order confirmation to doorstep delivery, here is how grocery delivery works at Rashid Mega Mart, Ghoghar, Rewa. Please review the delivery conditions before placing your order."
      sections={[
        {
          title: "1. Delivery Location and Coverage",
          paragraphs: [
            "Rashid Mega Mart is based in Ghoghar, Rewa, Madhya Pradesh and serves customers in Rewa, subject to the feasibility of delivery to the requested address.",
            "Delivery availability is checked during order review. Providing an address within Rewa does not by itself guarantee that a particular delivery request can be accepted.",
            "Please provide a complete address, a reachable mobile number and any useful location instructions so our team can assess and coordinate the delivery."
          ]
        },
        {
          title: "2. Free Delivery within 5 KM",
          paragraphs: [
            "Rashid Mega Mart currently offers free delivery within up to 5 KM, subject to confirmation of the delivery address and order.",
            "The applicable distance and eligibility will be checked by our team during order review. Please confirm the free delivery eligibility before the order is approved.",
            "For locations beyond the free delivery area, contact us to check whether delivery is possible and whether any delivery charge applies. Any applicable charge will be communicated before order confirmation."
          ]
        },
        {
          title: "3. Order Review and Approval",
          paragraphs: [
            "Every order request is reviewed by the Rashid Mega Mart team before delivery is arranged. Submitting an order does not automatically confirm acceptance or dispatch.",
            "During review, we may verify product availability, quantities, final prices, customer contact details and delivery address.",
            "If a product is unavailable or any order detail needs clarification, we may contact you before approving the order. Delivery arrangements proceed after the final details have been confirmed."
          ]
        },
        {
          title: "4. Delivery Time and Coordination",
          paragraphs: [
            "Delivery timing can vary depending on product availability, order preparation, delivery location, traffic, weather and other local operating conditions.",
            "Our team will communicate the expected delivery arrangement during order confirmation. Any timing shared should be treated as an estimate unless explicitly confirmed otherwise.",
            "Please keep your phone available around the communicated delivery arrangement so the team or delivery person can contact you if necessary."
          ]
        },
        {
          title: "5. Delivery Address and Contact Details",
          paragraphs: [
            "Customers are responsible for providing a correct and complete delivery address and a working contact number.",
            "If your address, phone number or delivery instructions change after order approval, contact us immediately. Changes are subject to confirmation and may not be possible once an order is being delivered.",
            "Incorrect or incomplete details may delay delivery or prevent successful coordination. Our team will contact you where clarification is required."
          ]
        },
        {
          title: "6. Receiving Your Order",
          paragraphs: [
            "Please ensure that someone is available at the delivery address to receive the order and complete the payment, where applicable.",
            "At the time of delivery, we recommend checking the delivered items against the order details communicated during confirmation.",
            "If you notice a missing, incorrect or damaged item, inform our team promptly and refer to our Returns & Refunds Policy for the process to report the issue."
          ]
        },
        {
          title: "7. Payment on Delivery",
          paragraphs: [
            "The currently offered payment methods are Cash on Delivery (COD) and UPI on delivery, subject to confirmation during order approval.",
            "Please verify the final payable amount with our team before completing payment. If there is any difference between the communicated amount and the amount requested at delivery, contact the team for clarification.",
            "Never share your UPI PIN, OTP, card PIN or banking password with a delivery person or anyone else. A UPI PIN should only be entered privately in your own trusted payment application when you initiate a payment."
          ]
        },
        {
          title: "8. Delays and Unsuccessful Delivery",
          paragraphs: [
            "Delivery may be delayed by circumstances such as traffic, weather, product availability, address clarification or other operational issues. If we become aware of a relevant change, we will communicate it where reasonably possible.",
            "If the customer is unavailable, the address cannot be located or the delivery cannot be completed, our team may contact the customer to discuss the next practical step.",
            "A revised delivery attempt or arrangement will depend on availability and confirmation by our team."
          ]
        },
        {
          title: "9. Delivery Charges and Changes",
          paragraphs: [
            "Free delivery eligibility and any applicable charge for addresses outside the eligible area should be confirmed before order approval.",
            "If a delivery charge or other delivery-related condition changes during order review, the updated details should be communicated to the customer before the order proceeds.",
            "We do not intend to add an undisclosed delivery charge after an order has been confirmed."
          ]
        },
        {
          title: "10. Contact and Delivery Support",
          paragraphs: [
            "For delivery availability, address updates, delivery coordination or assistance with an active order, contact Rashid Mega Mart.",
            "Location: Ghoghar, Rewa, Madhya Pradesh. WhatsApp support: +91 89625 31603.",
            "Please include your name and relevant order details so our team can understand and respond to your request."
          ]
        }
      ]}
    />
  );
}
