import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { Section, H3, P, UL, OL, Mail } from "@/components/LegalText";

export const metadata: Metadata = {
  title: "Delete your Arhbit account",
  description:
    "How to delete your Arhbit account and data, in the app or by email, and what is deleted.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccount() {
  return (
    <LegalLayout title="Delete your Arhbit account" lastUpdated="December 23, 2026">
      <Section>
        <P>
          You can delete your Arhbit account and its data at any time, from the Arhbit app or by
          email. This page applies to the Arhbit app on Android and iPhone, published by Agnosys
          Health Inc.
        </P>
      </Section>

      <Section title="In the app" id="in-the-app">
        <OL>
          <li>Open Arhbit and sign in.</li>
          <li>
            Go to <strong>You</strong>, then <strong>About</strong>, and tap <strong>Delete account</strong>. In
            older versions it&apos;s in <strong>Settings</strong>.
          </li>
          <li>Confirm. Your account and data are deleted straight away.</li>
        </OL>
      </Section>

      <Section title="Without the app" id="by-email">
        <OL>
          <li>
            Email{" "}
            <Mail to="clientservice@agnosyshealth.com" subject="Delete my Arhbit account" /> from the email address
            you use to sign in to Arhbit, with the subject &ldquo;Delete my Arhbit account&rdquo;.
          </li>
          <li>We&apos;ll reply to confirm the request came from you.</li>
          <li>We delete the account and its data within 30 days and email you when it&apos;s done.</li>
        </OL>
      </Section>

      <Section title="Before you delete" id="before">
        <H3>Cancel your Shield subscription first</H3>
        <P>
          Deleting your account doesn&apos;t cancel a subscription bought through the App Store or
          Google Play, and you may keep being charged. On iPhone, cancel it in{" "}
          <strong>Settings</strong> under your name, then <strong>Subscriptions</strong>. On Android,
          cancel it in the Play Store app under <strong>Payments &amp; subscriptions</strong>.
        </P>
        <H3>If you sponsor someone or run Arhbit Care</H3>
        <P>
          Sponsorships and Care plans are billed by Stripe on our website. Cancel a sponsorship from
          the sponsor page linked in Arhbit&apos;s partner emails, or a Care plan from your Care
          dashboard. You can also ask us to cancel it in the same email.
        </P>
      </Section>

      <Section title="What's deleted" id="deleted">
        <UL>
          <li>Your account and sign-in details</li>
          <li>Habits, check-ins, slips, urges and notes</li>
          <li>Monitor history, reports and device records</li>
          <li>Coach chats and the things Coach remembers about you</li>
          <li>Accountability partners, and your chats with them (for both of you)</li>
          <li>Subscription and sponsorship records</li>
        </UL>
        <P>Monitoring stops on your phone, and anything waiting to be sent is removed.</P>
      </Section>

      <Section title="What's kept" id="kept">
        <UL>
          <li>
            A list of email addresses that have asked not to hear from us, so we can keep respecting
            that.
          </li>
          <li>
            Payment records held by Apple, Google Play and Stripe, which they keep under their own policies
            and the law.
          </li>
          <li>Reports a partner already received by email, which stay in their inbox.</li>
        </UL>
        <P>
          Backups held by our providers are removed on their normal schedule. Read more in our{" "}
          <Link href="/privacy">
            Privacy Policy
          </Link>
          .
        </P>
      </Section>
    </LegalLayout>
  );
}
