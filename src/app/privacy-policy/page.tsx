import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import React from "react";

const privacyPolicy = [
  {
    title: "Introduction",
    content:
      "TrustProxy is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and protect your information.",
  },
  {
    title: "Information We Collect",
    content: (
      <ul>
        <li>
          <strong>Personal Information:</strong> We collect personal information
          such as name, email address, and payment information when you register
          for our services.
        </li>
        <li>
          <strong>Usage Data:</strong> We collect data on how you use our
          services, including IP addresses, browser types, and pages visited.
        </li>
      </ul>
    ),
  },
  {
    title: "How We Use Your Information",
    content: (
      <ul>
        <li>
          <strong>Service Provision:</strong> To provide and improve our
          services, manage your account, and process payments.
        </li>
        <li>
          <strong>Communication:</strong> To send you service-related
          communications, updates, and promotional materials.
        </li>
        <li>
          <strong>Analytics:</strong> To analyze usage patterns and improve our
          services.
        </li>
      </ul>
    ),
  },
  {
    title: "Information Sharing",
    content: (
      <ul>
        <li>
          <strong>Third-Party Services:</strong> We may share your information
          with third-party service providers to facilitate our services, such as
          payment processors and analytics providers.
        </li>
        <li>
          <strong>Legal Requirements:</strong> We may disclose your information
          if required by law or in response to legal requests.
        </li>
      </ul>
    ),
  },
  {
    title: "Data Security",
    content:
      "We implement appropriate technical and organizational measures to protect your information against unauthorized access, loss, or alteration.",
  },
  {
    title: "Data Retention",
    content:
      "We retain your personal information for as long as necessary to provide our services and as required by law.",
  },
  {
    title: "Your Rights",
    content: (
      <ul>
        <li>
          <strong>Access and Correction:</strong> You have the right to access
          and correct your personal information.
        </li>
        <li>
          <strong>Deletion:</strong> You may request the deletion of your
          personal information, subject to certain exceptions.
        </li>
        <li>
          <strong>Opt-Out:</strong> You can opt-out of receiving promotional
          communications from us.
        </li>
      </ul>
    ),
  },
  {
    title: "Changes to This Privacy Policy",
    content:
      "We may update this Privacy Policy from time to time. Any changes will be posted on our website with the updated policy's effective date.",
  },
  {
    title: "Contact Us",
    content:
      "If you have any questions about this Privacy Policy, please contact us at privacy@trustproxy.io.",
  },
];

const PrivacyPolicy = () => {
  return (
    <div
      className="bg-backgroundMain min-h-screen"
      style={{
        backgroundImage:
          "url('/img/ellipse6.svg'), url('/img/Stars.svg'), url('/img/MaskGroup.svg'), url('/img/ellipse5.svg'), url('/img/MaskGroup2.svg'), url('/img/MaskGroup1.svg'), url('/img/stars3.svg'), url('/img/stars4.svg'), url('/img/stars5.svg'), url('/img/stars6.svg')",
        backgroundPosition:
          "center top, center top, center 474px, center 3912px, calc(50% - 88px) 1790px, calc(50% - 88px) 5469px, left 3545px, left 6235px, right 0 top 6975px",
        backgroundRepeat:
          "no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
      }}
    >
      <Navbar className={"2xl:px-[300px]"} />
      <div className="my-40 container text-wrap !px-40 flex flex-col gap-10 text-white">
        <h1 className="text-4xl">Privacy Policy</h1>
        {privacyPolicy.map((term, index) => (
          <div key={index}>
            <h2 className="pb-2">
              <strong>{term.title}</strong>
            </h2>
            <div>{term.content}</div>
          </div>
        ))}
      </div>
      <div className={`footer`}>
        <Footer className={"mt-[250px] md:mt-[254px] pb-[58px]"} />
      </div>
    </div>
  );
};

export default PrivacyPolicy;
