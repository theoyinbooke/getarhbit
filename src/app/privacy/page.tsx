import type { Metadata } from "next";
import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { Section, H3, P, UL, ExtLink, Mail } from "@/components/LegalText";

export const metadata: Metadata = {
  title: "Privacy Policy — Arhbit",
  description:
    "What Arhbit collects, why, who sees it, and how to delete it, including Monitor, Shield, Coach and Arhbit Care.",
};

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="January 1, 2027">
      <Section>
        <P>
          Arhbit (&ldquo;we&rdquo;, &ldquo;us&rdquo;) runs the Arhbit mobile app and arhbit.com.
          This policy explains what we collect, why, who sees it, and how to delete it.
        </P>
      </Section>

      <Section title="The short version">
        <UL>
          <li>Monitor is off until you turn it on, and Android shows you when it&apos;s running.</li>
          <li>
            If you turn on Monitor on Android, your phone sends us the time you spend in apps and the
            names of sites it looks up. We keep only what matches the categories you track. On iPhone,
            your Screen Time usage stays on your phone.
          </li>
          <li>
            If a habit counts your steps, workouts or sleep, the numbers stay on your phone. We only
            get the goal and the days you reached it.
          </li>
          <li>
            If a habit counts time in an app, which app it is and how long you used it for that habit
            stay on your phone.
          </li>
          <li>
            Your accountability partners see the category, a count and a time. They never see which
            sites you visited or which apps you used.
          </li>
          <li>We don&apos;t sell your data, and we don&apos;t use it for advertising.</li>
          <li>
            You can delete your account and data from the app at any time, or{" "}
            <Link href="/delete-account">
              without the app
            </Link>
            .
          </li>
        </UL>
      </Section>

      <Section title="1. What we collect">
        <H3>Your account</H3>
        <P>
          Your name and email address. If you sign in with Google or Apple, we receive your name,
          email address and an account identifier from them.
        </P>

        <H3>Habits</H3>
        <P>
          The habits you create, when you complete or skip them, slips and urges you log, and any
          notes you add. If you set up a habit before you have an account, it stays on your phone
          until you sign in.
        </P>

        <H3>Steps, workouts and sleep (only if you turn it on)</H3>
        <P>
          If you let a habit count your steps, workouts or sleep, Arhbit reads the ones you choose
          from Apple Health or Android&apos;s Health Connect: your daily steps, how long your workouts
          were and what kind, or when you fell asleep and for how long. Arhbit only reads them, and
          never adds or changes anything there.
        </P>
        <P>
          The numbers stay on your phone. They are never sent to us, to Coach, to a partner or to
          anyone else. We receive your goal and the days you reached it, so the habit can be checked
          off. If you use Coach, it can see that goal and those days. A partner you share the habit
          with sees that it was done. We don&apos;t use any of this for advertising, and we don&apos;t
          sell it. You can stop it on the habit&apos;s page, or in Apple Health or Health Connect.
        </P>

        <H3>Time in an app (only if you turn it on)</H3>
        <P>
          You can let a habit count the time you spend in an app, such as 15 minutes a day in a Bible
          app. You choose the app and the minutes. The app you choose for a habit, and the time
          counted for it, stay on your phone. They are never sent to us, to Coach, to a partner or to
          anyone else. We receive your goal in minutes and the days it was reached, so the habit can
          be checked off. If you use Coach, it can see that goal and those days. A partner you share
          the habit with sees that it was done.
        </P>
        <P>
          On Android, Arhbit reads the time with the usage access permission. If you allow that only
          for a habit, we don&apos;t receive any of your app usage. If you also turn on Monitor, what
          it sends is described below. On iPhone, Apple&apos;s Screen Time counts the minutes, Arhbit
          isn&apos;t told which app you chose, and the day is saved when you check it off. You can stop
          it on the habit&apos;s page.
        </P>

        <H3>Monitor on Android (only if you turn it on)</H3>
        <P>Monitor needs your agreement in the app, and Android&apos;s own permissions, before it starts.</P>
        <UL>
          <li>
            <strong>App usage.</strong> With Android&apos;s usage access permission, your phone reads
            which apps you used, for how long, how often and when. It sends this to us. We keep the
            records for apps in categories you track, and discard the rest.
          </li>
          <li>
            <strong>Site names.</strong> Monitor uses a VPN that runs on your phone, because Android
            only shows site names to apps this way. It reads the names of sites your phone looks up
            (for example, example.com), never the pages, what you type or what you see. All other
            traffic carries on as normal, and there is no remote VPN server. Your phone sends us the
            site names with counts and times. We keep the ones in categories you track, and discard
            the rest. If you let blocking keep a habit such as &ldquo;Stop gambling&rdquo;, we save
            that one of those sites was opened on that day, not which one. Names waiting to be sent stay on your phone for up to 30 days.
          </li>
          <li>
            <strong>Your list of apps.</strong> When you add an app to a category, the app reads the
            list of apps on your phone so you can pick from it. That list stays on your phone. We only
            receive the apps you add.
          </li>
          <li>
            <strong>Device details.</strong> A device identifier created by Arhbit, your device name
            and model, Android version, app version, time zone, and whether monitoring is running.
          </li>
        </UL>
        <P>Android shows a notification the whole time site monitoring is running.</P>

        <H3>Monitor and Guard on iPhone (only if you turn them on)</H3>
        <P>
          On iPhone, Monitor and Guard use Apple&apos;s Screen Time, and need your permission first.
          The apps and sites you choose, how long you use them and what gets blocked stay on your
          phone. We receive the categories you turn on and the limits you set for them. If your app
          limit or blocking keeps a habit for you, every day counts as kept unless you tell Arhbit to
          count a slip. That slip is all we receive.
        </P>

        <H3>Shield</H3>
        <UL>
          <li>
            <strong>Guard.</strong> Lists of sites to block are sent to your phone, and blocking
            happens on your phone. On Android, we receive counts of blocks by category and day, not
            the sites. On iPhone, we don&apos;t receive block counts.
          </li>
          <li>
            <strong>Urge SOS.</strong> The strength of an urge, how it ended, and any note you write.
          </li>
          <li>
            <strong>Pauses.</strong> Requests to pause Guard, your reason, and who answered.
          </li>
          <li>
            <strong>Gambling toolkit.</strong> The steps you complete, and an estimate of what you
            used to spend, if you enter one.
          </li>
          <li>
            <strong>Subscription.</strong> Your plan, its status and renewal date, and a purchase
            identifier from Google Play or the App Store. We never see your card details.
          </li>
        </UL>

        <H3>Coach and AI insights</H3>
        <P>
          Your messages, Coach&apos;s replies, a running summary of long chats, and the things Coach
          remembers about you, which you can review and remove in Coach&apos;s settings. Coach can also read your
          habit history. It doesn&apos;t receive your Monitor data, and it doesn&apos;t see which sites
          you visited.
        </P>
        <P>
          Coach and insights use AI from the companies named in section 4. Nothing is sent to them
          until you start Coach or ask for an insight, and the screen tells you so before you do. You
          can turn this off at any time in Coach&apos;s settings, under Use AI.
        </P>

        <H3>Calendar</H3>
        <P>
          If you connect Google or Microsoft Calendar, we store encrypted access tokens. We use them
          to add events you ask for, such as catch-up meetings. Coach can also check when you&apos;re
          busy, which reads the start and end times of your events, not their titles or details. On
          iPhone, Coach can open Apple&apos;s own event screen for you to save an event, without Arhbit
          reading your calendar.
        </P>

        <H3>Partners and counsellors</H3>
        <P>
          The name and email address you give us for a partner, and messages and reactions they send
          you. If you join Arhbit Care, the counsellor&apos;s details and your connection to them.
        </P>
        <P>
          If you and a partner both use Arhbit, you can message each other in the app. We store the
          messages, nudges and cheers you send, when you sent them, whether there are unread ones, and
          whether a nudged habit got done. We also store who you block. The chat isn&apos;t end-to-end
          encrypted. We don&apos;t send it to any AI company. A note you ask Coach to send to a partner
          goes through Coach first, as described in section 4.
        </P>
        <P>
          If you report a partner, we keep the last 20 messages between you with the report, so we can
          look into it. We read messages when one of you reports the other, or when the law requires it.
        </P>

        <H3>Payments on our website</H3>
        <P>
          If you sponsor someone&apos;s Shield or pay for Arhbit Care on our website, Stripe handles
          the payment. We receive your email address, your plan and its status. We never see your
          card details.
        </P>

        <H3>Support and device data</H3>
        <P>
          Messages you send to support, and a push notification token if you turn on notifications.
        </P>

        <H3>Crash reports</H3>
        <P>
          If Arhbit crashes or runs into an error, it can send a report with the error, the part of
          the app that was open, your phone model and its state (such as free memory and battery
          level), language and time zone, system version, app version and a random ID for that
          installation. It doesn&apos;t include your name, email, habits, messages or any sites, and
          we don&apos;t store your IP address or location with it.
        </P>

        <H3>Anonymous totals</H3>
        <P>
          We count how many people reach a few steps each day, such as creating a first habit or
          starting a trial. We store only the date, the step and the total, so a count can&apos;t be
          linked to you.
        </P>

        <H3>What we don&apos;t collect</H3>
        <UL>
          <li>Precise location.</li>
          <li>The content of pages you visit or anything you type on them.</li>
          <li>
            We don&apos;t use advertising or behaviour-tracking SDKs, we don&apos;t track you across other
            companies&apos; apps or websites, and we don&apos;t use your data for advertising.
          </li>
        </UL>
      </Section>

      <Section title="2. How we use it">
        <UL>
          <li>
            To run the app: tracking habits, calculating streaks, producing Monitor summaries,
            reports and milestones, and blocking sites with Guard.
          </li>
          <li>To keep the partners you chose informed.</li>
          <li>To run Coach and generate insights, as described in section 4.</li>
          <li>To send the notifications and emails you&apos;ve set up.</li>
          <li>To manage your subscription and any sponsorship or Care plan.</li>
          <li>To respond to you, fix problems and keep the service secure.</li>
          <li>To meet our legal obligations.</li>
        </UL>
      </Section>

      <Section title="3. Who sees your information">
        <P>
          <strong>Accountability partners you add.</strong> Depending on your settings, they receive
          habit names, whether you completed them and your streaks. In the app, they see the recent
          weeks of each habit you share with them and what&apos;s still open today. For a habit you want
          to stop, they see your slips there only if you turn that on. For Monitor and Shield, they see
          the category, counts, times, clean days and coverage, urges you rode out, Guard pauses,
          changes to your Guard settings, and whether monitoring is off or your phone has stopped
          reporting. <strong>They never see which sites you visited or which apps you used.</strong>{" "}
          You can remove a partner at any time. Partners can stop our emails with a link in any of
          them, and we&apos;ll let you know if they do.
        </P>
        <P>
          <strong>Counsellors, if you join Arhbit Care.</strong> Your counsellor sees counts, times
          and coverage, never the sites. You can leave Care at any time.
        </P>
        <P>
          <strong>Sponsors.</strong> A partner who sponsors your Shield pays through Stripe on our
          website. They don&apos;t see your payment details, and you don&apos;t see theirs.
        </P>
        <P>We don&apos;t sell your personal information or share it for advertising.</P>
      </Section>

      <Section title="4. Service providers">
        <P>These companies process data for us, only to provide the service:</P>
        <UL>
          <li>
            <strong>Clerk</strong>, for sign-in.{" "}
            <ExtLink href="https://clerk.com/legal/privacy">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>Convex</strong>, our backend and database, in the United States.{" "}
            <ExtLink href="https://www.convex.dev/legal/privacy">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>Resend</strong>, for sending email.{" "}
            <ExtLink href="https://resend.com/legal/privacy-policy">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>Expo</strong>, for app updates and push notifications. When a partner messages or
            nudges you, the words in the notification pass through Expo, and then Apple or Google, to
            reach your phone.{" "}
            <ExtLink href="https://expo.dev/privacy">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>Google Play and Apple&apos;s App Store</strong>, for subscription payments in the
            app.{" "}
            <ExtLink href="https://policies.google.com/privacy">Google</ExtLink> ·{" "}
            <ExtLink href="https://www.apple.com/legal/privacy/">Apple</ExtLink>
          </li>
          <li>
            <strong>Stripe</strong>, for sponsor and counsellor payments on our website. Stripe is
            not used inside the app.{" "}
            <ExtLink href="https://stripe.com/privacy">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>OpenRouter</strong>, and the AI model provider it routes to, for Coach. Your
            messages and what Coach reads to answer them are sent: your first name, your habits, notes
            and plans, the names of your partners, what Coach remembers, and when you&apos;re busy if
            you connected a calendar. We use OpenRouter&apos;s
            settings that route only to providers that don&apos;t retain your data or use it for
            training.{" "}
            <ExtLink href="https://openrouter.ai/privacy">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>Groq</strong>, for insights about a habit or your social media time, and for
            words in your monthly Wrap. It receives the habit&apos;s name and plan, the slips, urges and
            better choices you logged with their notes, your totals for the month, your average time on
            social media and the names of your most-used social apps. It never receives site names, or
            anything Monitor counts about adult content or gambling.{" "}
            <ExtLink href="https://groq.com/privacy-policy">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>Sentry</strong>, for crash reports, in the United States.{" "}
            <ExtLink href="https://sentry.io/privacy/">Privacy policy</ExtLink>
          </li>
          <li>
            <strong>Google and Microsoft</strong>, for calendar features, if you connect them.{" "}
            <ExtLink href="https://policies.google.com/privacy">Google</ExtLink> ·{" "}
            <ExtLink href="https://privacy.microsoft.com/privacystatement">Microsoft</ExtLink>
          </li>
        </UL>
      </Section>

      <Section title="5. How long we keep it">
        <P>
          We keep your data until you delete your account, or until you remove it in the app where
          that&apos;s offered. Notifications are removed after a few days, apart from those in your
          accountability inbox.
        </P>
        <P>
          You can take back a message you sent, which removes its words from the chat. When you and a
          partner stop being partners, the chat is deleted for both of you. If either of you reported
          the other, the report and the messages kept with it stay until one of you deletes their
          account.
        </P>

        <H3>Deleting your account</H3>
        <P>
          You can delete your account in <strong>You &gt; About &gt; Delete account</strong>, or without
          the app by following the steps on our{" "}
          <Link href="/delete-account">
            account deletion page
          </Link>
          . Deleting in the app permanently removes your account, sign-in details, habits, Monitor
          history, reports, Coach chats and memories, urge records, partners, chats with them and subscription records
          from our systems straight away. Monitoring stops on your phone, and anything waiting to be
          sent is removed. Requests by email are completed within 30 days.
        </P>
        <P>Two things to know:</P>
        <UL>
          <li>
            Deleting your account doesn&apos;t cancel a Google Play or App Store subscription. Cancel
            it there as well, or you may keep being charged.
          </li>
          <li>
            We keep a list of email addresses that have asked not to hear from us, so we can respect
            that. Google, Apple, Stripe and email providers keep their own records under their own policies.
            Reports a partner already received by email stay in their inbox.
          </li>
        </UL>
        <P>Backups held by our providers are removed on their normal schedule.</P>
      </Section>

      <Section title="6. Security">
        <P>
          Data between your phone and our servers is encrypted in transit. Calendar tokens are
          encrypted when stored. Links in partner emails expire. No system is perfectly secure, and
          we can&apos;t guarantee absolute security.
        </P>
      </Section>

      <Section title="7. Your rights">
        <P>
          You can see and change most of your data in the app, delete it as described above, and
          contact <Mail to="clientservice@agnosyshealth.com" subject="Arhbit privacy" /> for a copy of your data or with any other request.
          You can turn off Monitor, AI, Coach memory, notifications, calendar access and step, workout,
          sleep or app time goals at any time.
        </P>
        <P>
          <strong>In the EEA and UK</strong>, you also have rights to access, correct, erase,
          restrict and object to processing, and to data portability, and you can complain to your
          data protection authority. We rely on your explicit consent for Monitor, for sensitive
          information about your recovery, for steps, workouts and sleep, and for notifications; on our contract with you to provide
          the service; and on our legitimate interests in keeping it secure and working. You can
          withdraw consent at any time by turning the feature off.
        </P>
        <P>
          <strong>In California</strong>, you have rights to know, delete and correct your
          information, and not to be treated differently for using them. We don&apos;t sell or share
          personal information as those laws define it. We respond within 45 days.
        </P>
      </Section>

      <Section title="8. Children">
        <P>
          Arhbit is for adults. It isn&apos;t for anyone under 18, and we don&apos;t knowingly
          collect their data. Contact <Mail to="clientservice@agnosyshealth.com" subject="Arhbit privacy" /> if you think a child has given
          us information, and we&apos;ll delete it.
        </P>
      </Section>

      <Section title="9. International transfers">
        <P>
          Your information is processed in the United States, where our providers operate. For
          transfers from the EEA and UK, we rely on appropriate safeguards such as the standard
          contractual clauses our providers offer.
        </P>
      </Section>

      <Section title="10. Apple App Store and Google Play">
        <P>
          Arhbit doesn&apos;t track you across other companies&apos; apps or websites and doesn&apos;t
          use Apple&apos;s advertising identifier, so it doesn&apos;t ask for App Tracking
          Transparency permission. On iPhone, Arhbit doesn&apos;t use Screen Time data for
          advertising or share it with anyone. The same goes for what it reads from Apple Health and
          Health Connect. The data
          described in this policy is what we declare in the App Store privacy labels and Google
          Play&apos;s Data safety section.
        </P>
      </Section>

      <Section title="11. Changes">
        <P>
          We&apos;ll post changes here and update the date above. For material changes, we&apos;ll
          also tell you in the app.
        </P>
      </Section>

      <Section title="12. Contact">
        <UL>
          <li>
            <strong>Privacy and support:</strong> <Mail to="clientservice@agnosyshealth.com" subject="Arhbit" />
          </li>
          <li>
            <strong>Website:</strong>{" "}
            <a href="https://arhbit.com">
              arhbit.com
            </a>
          </li>
        </UL>
      </Section>
    </LegalLayout>
  );
}
