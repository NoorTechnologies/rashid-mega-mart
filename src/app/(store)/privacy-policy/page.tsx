import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Rashid Mega Mart",
  description: "Understand how Rashid Mega Mart handles customer and order information.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      description="We respect your privacy. This policy explains what information we use and why we need it to serve your orders."
      sections={[
        {
          title: "Information We Receive",
          paragraphs: [
            "When you contact us or place an order request, you may share details such as your name, mobile number, delivery address, selected products and order instructions.",
            "Messages or photographs shared with us through WhatsApp may also contain information relevant to your request."
          ]
        },
        {
          title: "How We Use It",
          paragraphs: [
            "We use this information to review orders, check product availability, confirm prices, coordinate delivery and respond to customer questions.",
            "Order details may also be kept for business records, customer support and applicable legal requirements."
          ]
        },
        {
          title: "Sharing & Security",
          paragraphs: [
            "We do not publish your personal order details. Relevant information may be shared with people involved in processing or delivering your order, or where disclosure is required by law.",
            "We take reasonable care when handling customer information. However, no online service or electronic communication can be guaranteed completely secure."
          ]
        },
        {
          title: "WhatsApp & External Services",
          paragraphs: [
            "If you contact us through WhatsApp, your use of that platform is also subject to WhatsApp's own terms and privacy policy.",
            "Never share your UPI PIN, banking password, card PIN or OTP with us or anyone claiming to process your order."
          ]
        },
        {
          title: "Your Questions & Requests",
          paragraphs: [
            "You may contact us to ask about information you have shared or request correction of inaccurate details. Some records may need to be retained for legitimate business or legal purposes.",
            "For privacy-related questions, contact Rashid Mega Mart on WhatsApp at +91 89625 31603."
          ]
        }
      ]}
    />
  );
}