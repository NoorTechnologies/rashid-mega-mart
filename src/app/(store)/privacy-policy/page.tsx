import type { Metadata } from "next";
import PolicyPage from "@/components/policies/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Rashid Mega Mart",
  description: "Understand how Rashid Mega Mart collects, uses and handles customer information and grocery order details.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      description="Your trust matters to us. This policy explains what information Rashid Mega Mart receives when you browse our website, contact our team or place a grocery order, and how that information is used."
      sections={[
        {
          title: "1. Information We Collect",
          paragraphs: [
            "When you browse our website, contact our team or submit a grocery order request, we may receive information that you voluntarily provide. This may include your name, mobile number, delivery address, selected products, quantities and order-related instructions.",
            "If you communicate with us through WhatsApp, we may also receive the messages, photographs, delivery details and other information that you choose to share during that conversation.",
            "We only request information that is reasonably relevant to understanding your order, coordinating delivery and providing customer support."
          ]
        },
        {
          title: "2. How We Use Your Information",
          paragraphs: [
            "We use customer information to review and confirm order requests, check product availability, communicate prices, coordinate delivery and provide updates about an active order.",
            "Your contact details may be used to clarify product selections, confirm your delivery location, communicate changes and resolve issues relating to your purchase.",
            "We may also use relevant order information for customer service, maintaining business records and responding to enquiries or complaints."
          ]
        },
        {
          title: "3. WhatsApp Communication",
          paragraphs: [
            "Rashid Mega Mart offers WhatsApp as a communication and ordering channel. Information shared through WhatsApp is also subject to WhatsApp's own terms, privacy policy and applicable platform practices.",
            "Please share only the information necessary for your grocery order. We will never require your UPI PIN, banking password, card PIN or account OTP to accept an ordinary grocery order.",
            "Always verify that you are communicating with the official Rashid Mega Mart contact before sharing personal order information."
          ]
        },
        {
          title: "4. Sharing of Information",
          paragraphs: [
            "We do not treat customer information as public information. Relevant details may be shared with people involved in processing or delivering your order when that sharing is necessary to fulfil your request.",
            "For example, a delivery person may need your delivery address and contact number to complete the delivery. Only information relevant to the task should be shared.",
            "We may also disclose information when required by applicable law, a lawful request or a legitimate legal process."
          ]
        },
        {
          title: "5. Information Security",
          paragraphs: [
            "We take reasonable care when handling customer and order information. Access should be limited to people who need the information for order fulfilment, communication or legitimate business purposes.",
            "However, no website, messaging service, electronic transmission or storage method can be guaranteed to be completely secure. Customers should avoid sending passwords, OTPs or sensitive banking credentials through messages."
          ]
        },
        {
          title: "6. Data Retention",
          paragraphs: [
            "Order details and related communications may be retained for customer support, transaction records, business administration and applicable legal or regulatory requirements.",
            "The period for which a particular record is retained may depend on the nature of the information and the reason it was collected. Information that is no longer reasonably required may be handled in accordance with applicable requirements."
          ]
        },
        {
          title: "7. Your Privacy Choices",
          paragraphs: [
            "You may contact us to ask about the personal information you have shared, request correction of inaccurate contact or delivery details, or raise a concern about how your information is handled.",
            "Requests to delete information may be subject to records that we need to retain for legitimate business, transaction or legal purposes.",
            "For your protection, we may need to verify your identity before acting on a request relating to personal information."
          ]
        },
        {
          title: "8. Third-Party Services and External Links",
          paragraphs: [
            "Our website or ordering process may involve third-party platforms or services, including WhatsApp. Those services operate under their own privacy policies and terms.",
            "Rashid Mega Mart does not control the privacy practices of external websites or platforms. We encourage customers to review the relevant terms before using an external service."
          ]
        },
        {
          title: "9. Changes to This Privacy Policy",
          paragraphs: [
            "We may update this policy when our website, ordering process or business practices change. The revised version will be published on this page with an updated revision date.",
            "Customers are encouraged to review this page periodically to remain informed about how their information is handled."
          ]
        },
        {
          title: "10. Contact and Privacy Questions",
          paragraphs: [
            "For questions, corrections or concerns about this Privacy Policy, contact Rashid Mega Mart, Ghoghar, Rewa, Madhya Pradesh.",
            "WhatsApp support: +91 89625 31603. Please include enough information for us to understand your request, but do not send passwords, OTPs or banking credentials."
          ]
        }
      ]}
    />
  );
}
