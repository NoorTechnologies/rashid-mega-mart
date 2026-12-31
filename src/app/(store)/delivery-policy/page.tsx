import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Delivery Policy | Rashid Mega Mart",
  description: "Simple information about grocery delivery, coverage, charges and order confirmation at Rashid Mega Mart.",
};

export default function DeliveryPolicyPage() {
  return (
    <PolicyPage
      title="Delivery Policy"
      description="Good groceries, delivered with care. Here is what to know before placing your order."
      sections={[
        {
          title: "Delivery Area",
          paragraphs: [
            "Rashid Mega Mart is based in Ghoghar, Rewa, Madhya Pradesh. Delivery is available in serviceable areas, subject to address and order confirmation.",
            "Please share your complete address and reachable mobile number so our team can check delivery availability."
          ]
        },
        {
          title: "Free Delivery",
          paragraphs: [
            "We currently offer free delivery within up to 5 KM, subject to confirmation of your delivery location.",
            "For locations beyond this area, please contact us. Any applicable delivery charge will be shared before your order is approved."
          ]
        },
        {
          title: "Order & Delivery Confirmation",
          paragraphs: [
            "Every order request is checked by our team for product availability, quantities, pricing and delivery details. Sending an order request does not mean it has been confirmed.",
            "Our team will communicate the final order details and expected delivery arrangement before proceeding. Delivery time may vary depending on local conditions and order preparation."
          ]
        },
        {
          title: "Payment & Receiving Your Order",
          paragraphs: [
            "Payment is currently accepted through Cash on Delivery (COD) or UPI on delivery, subject to confirmation.",
            "Please check your items when receiving the order and keep your phone available for delivery coordination. Never share your UPI PIN or OTP with anyone."
          ]
        },
        {
          title: "Need Delivery Help?",
          paragraphs: [
            "For delivery availability, address updates or order assistance, contact us on WhatsApp at +91 89625 31603.",
            "Rashid Mega Mart, Ghoghar, Rewa, Madhya Pradesh."
          ]
        }
      ]}
    />
  );
}