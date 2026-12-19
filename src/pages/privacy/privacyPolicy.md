# Privacy Policy for Scuba SEAsons

**Effective Date:** January 1, 2027

Scuba SEAsons ("we," "our," or "us") respects your privacy and is committed to protecting your personal information, underwater media, and dive telemetry. This Privacy Policy explains how we collect, use, store, share, export, anonymize, and delete data when you use the Scuba SEAsons mobile app and website (https://scubaseasons.com).

**Who We Are:** Scuba SEAsons is operated by Matthew Freeman.

## 1. Account Types & Optional Data Collection

Some features in this policy (the Garmin Connect link, Researcher and Staff accounts, research studies, trip bookings, log certification, and AI species suggestions) are being released in steps and may not be in your version of the app yet.

You can use Scuba SEAsons without creating an account, or register for a role-specific account depending on how you participate in the diving community:

- **Basic Use (No Account Required):** You may browse public content, such as dive sites and sea life photos, without registering or providing personal identifiers.
- **Diver Accounts:** Allow individual divers to log dives, submit dive site condition reports and marine life sightings, upload underwater photos, and sync data across devices.
- **Opt-In Wearable & Dive Computer Sync:** Creating an account does not automatically import your dive computer data. Connecting a dive computer by Bluetooth, or a third-party wearable service (such as Garmin Connect or Suunto), is strictly optional and only occurs when you explicitly enable and authorize the connection.
- **Dive Centre Partner & Staff Accounts:** Registered dive centres ("Partners") may create business profiles to list, promote, and manage bookings for dive trips, and digitally verify or certify diver logbook entries. Partners may also invite authorized employees or instructors to linked Staff Accounts to act as agents of the dive centre for log certifications and trip operations.
- **Researcher Accounts:** Verified marine scientists, academic institutions, and citizen-science leads may use Researcher Accounts to access specialized analytical tools and invite Scuba SEAsons users to participate in structured research studies.
- **Minimum Age:** Scuba SEAsons is not intended for anyone under the age of 10. If we learn that we hold a child's personal information, we will delete it.

## 2. Information We Collect, Photo-Log Synchronization & Telemetry Handling

Depending on your account type and the features you choose to use, we process the following categories of data:

- **Account, Business & Verification Information:** Your name and e-mail address (given at sign-up, or by Google or Apple sign-in), authentication identifiers, a push notification token, your profile name, bio, and photo, and, for Partner, Staff, or Researcher accounts, organizational affiliations, instructor or centre credentials, and role permissions.
- **Wearable & Dive Computer Telemetry (Opt-In):** When you explicitly connect a wearable account, download dives from your dive computer, or import a dive log file, we import, parse, and store the following, when your device records them:
  - Depth profiles, ascent/descent rates, and dive duration curves
  - Water temperature readings
  - GPS entry and exit coordinates and dive site locations
  - Dive timestamps, surface intervals, and tank/gas metrics
  - The name of your dive computer
- **Underwater Media & Photo-Log Timestamp Matching:** When you upload underwater photos (including photographs of the Scuba SEAsons Sync Card), we read each image's capture time (EXIF) to calculate camera clock drift and align your photos against your dive log timeline. This links each photo and marine life sighting to the depth and water temperature at that moment.
- **Photo Metadata:** The app also reads your camera's make and model and stores them with your account. Photo files are stored as uploaded, so other metadata in them (for example, a GPS position written by your camera) stays in the file.
- **Your Phone's Location:** If you allow it, the app uses your phone's precise location, only while the app is in use, to show the map around you and to find search results near you. A dive site or Partner account request that you submit stores the position you give, which can be your current location.
- **Phone Permissions:** The app asks before it uses your photo library (to pick photos and save exports), Bluetooth (to download dives, also while the app is in the background), and notifications (we store a push token to send them). You can change each permission in your phone's settings.
- **Community Content, Bookings & Certification Records:** Dive Stories, dive site condition reports, marine life sightings, comments, likes, follows, trip booking details, and digital log certification timestamps and verifying Partner identifiers.
- **Diagnostics:** If a dive computer connection fails, you can choose to e-mail us a technical log of the Bluetooth connection. Our server logs, which we use to run the service and fix errors, can contain your user ID, push token, and notification text.
- **Data Kept on Your Phone:** The app keeps your sign-in session, paired dive computer, last 10 raw dive downloads, and export files on your phone.
- **No Advertising or Tracking:** We show no ads, use no analytics or advertising tools, and do not track you across apps or websites owned by other companies.
- **Storage, Security & Attribution:** All wearable telemetry and personal data are transmitted over encrypted connections (HTTPS/TLS) and stored securely on our servers. Your raw dive logs and depth charts remain private to your account unless you explicitly share your data as part of a research study conducted using the Scuba SEAsons app. Where required by partner brand guidelines (including Garmin), displayed or derived dive metrics include appropriate source and device attribution. When you use Scuba SEAsons, you submit your data to Scuba SEAsons, not to Garmin. Garmin has no responsibility or liability for data that Scuba SEAsons collects, processes, or stores. We never sell, rent, or sublicense your personal information, API tokens, or wearable telemetry to third parties or advertising networks.

## 3. User-Controlled Data Sharing, Public Content & Service Providers

Scuba SEAsons strictly controls how data is shared across account types:

- **What Other People Can See:** Anyone can view public content, even without an account: your profile name, bio, and profile photo; your sea life photos with your user name; your comments, likes, and follows; and any Dive Story you share, with its dive chart. Anyone who has the web address of a photo file can open it.
- **Dive Centre Log Validation & Bookings:** Submitting a dive log for certification allows an authorized Dive Centre Partner or Staff Account to validate the dive entry (confirming date, site, and dive completion); it does not transfer or grant Partners ownership or bulk export access to your raw third-party wearable telemetry. When booking a dive trip, only the information required to manage your reservation is shared with the Partner.
- **Opt-In Research Studies:** Researcher Accounts cannot access your dive logs, photo-matched depth/temperature records, or wearable telemetry without your explicit opt-in consent. If a Researcher invites you to a study and you actively accept the invitation, the Researcher may view and export the study-authorized dataset (including linked dive profiles, timestamps, depth/temperature readings, site conditions, and sighting records) for scientific analysis, subject to applicable wearable partner terms. You may withdraw from a study at any time to revoke ongoing access.
- **Service Providers:** These companies run parts of Scuba SEAsons. Each receives only what it needs and must protect your data to the same level as this policy:
  - **Supabase:** database, sign-in, and server functions; stores your account and app data.
  - **Cloudflare R2:** stores your photo files.
  - **Google Maps Platform:** map, place search, addresses, and time zones; receives map positions, search text, and your location for nearby searches.
  - **Google Sign-In and Sign in with Apple:** if you use them, they give us your name and e-mail address.
  - **Google Gemini:** our AI features (see section 4).
  - **Expo:** push notifications (receives your push token and the message text) and app updates (receives technical data such as the app version).
  - **Suunto and Garmin, when you link them:** receive your authorization and send us your dive data.
  - **timeapi.io and WorldTimeAPI:** give the app the current time when you open the Device Sync screen, to set the clock offset of your photos. They receive the request from your phone (with its IP address) and no account data.
  - **Brevo:** runs the sign-up form on our website and receives the e-mail address you give there. The website uses no analytics and sets no cookies of its own. The Video Converter on our website works in your browser. Your video file is not sent to our servers, and we do not store it. The tool makes a new photo file with the date, the time, and the time zone that the app needs.
- **Where Your Data Is Stored:** Our main database is in the United States (Northern California). Our providers can process your data in other countries, where privacy laws can differ.
- **Legal Requests & Business Transfers:** We disclose personal information when the law requires it. If Scuba SEAsons is sold, merged, or transferred, your data moves to the new operator, who must protect it as this policy describes.

## 4. Artificial Intelligence (AI) Transparency Statement

This statement tells you which AI Scuba SEAsons uses, why, and what data it receives.

- **AI-Written Dive Site & Species Information:** When a dive site or a species has no description yet, our server asks Google Gemini to write a short one. Gemini receives only the dive site name and its coordinates, or the species name. It receives no account data. We save the description and show it to all users.
- **Species Suggestions for Your Sea Life Photos (being released):** When you ask for a suggestion, our server sends that photo and the list of species already recorded at its dive site to Google Gemini, which returns up to three likely species. Because the photo is your content, this happens only when you ask for a suggestion for that photo. To stop, do not ask for more suggestions. Then no photo is sent.
- **What AI Does Not Receive:** Your wearable data, dive computer logs, and dive profiles (including Garmin Connect and Suunto data) are never sent to AI tools.
- **Google's Use of This Content:** We use the paid Gemini API. Under its terms, Google does not use the content that we send, or the answers, to improve its products. Google keeps a log of this content for a limited time, only to find and prevent misuse, and can store it for a short time in any country where Google has facilities.
- **No AI Model Training on Wearable Data or Dive Logs:** We do not use data from your wearables or dive computers (including Garmin Connect or Suunto data), or your dive logs, to train, fine-tune, evaluate, or improve artificial intelligence (AI) or machine learning models. This is our own commitment. The photos that you upload can be used to build and improve our own species identification model.

## 5. Exporting Your Data (Data Portability) & Your Rights

You own your dive logs and submitted records and may export them at any time directly from the app, in Settings > Data & Backups > Export Your Data:

- **Diver Exports:** Dive logs are exportable in standard UDDF (Universal Dive Data Format); dive site condition reports and photo records (including matched depth and temperature data) are exportable in structured JSON format. You can also save your photo files to a folder on your phone.
- **Researcher Study Exports:** Verified Researcher Accounts may export aggregated or participant-authorized study datasets exclusively for accounts that have explicitly accepted an invitation to their study.
- **Your Rights:** You can see and correct your profile in the app, and ask us for a copy of the personal information we hold about you. You can withdraw your consent at any time: disconnect a service, turn off a phone permission, leave a research study, or stop asking for AI suggestions. You can delete your account (section 6). To use a right, contact us (section 7).
- **Users in the EU and the UK:** You can also object to or restrict our processing, and complain to your country's data protection authority.
- **Users in Canada:** You can complain to the Office of the Privacy Commissioner of Canada or to the privacy commissioner of your province.

## 6. Disconnecting Wearables, Account Deletion & Anonymization

You retain full control over your connected third-party accounts and stored data at all times.

**How to Revoke Wearable / Dive Computer Access:**

- **In Scuba SEAsons:** Open Settings > Connected Services, select the connected service (such as Suunto Cloud, or Garmin Connect when available), and tap Disconnect.
- **Directly via Your Wearable Provider:** You may also revoke Scuba SEAsons' access at any time inside your wearable provider's account settings (for example, under Account Information > Consent & Connected Apps in Garmin Connect, or Connected Apps / Partner Services in the Suunto app). Revoking access invalidates the synchronization tokens and stops all future telemetry imports.

**Account Deletion Options:** When you delete your account, your profile (including the access tokens of linked services), your sign-in, and your notifications are always deleted, and any Staff permissions linked to a Partner account are removed. Your approved marine life sightings and their photos, and the dive sites that you submitted, are not deleted with your account. They are anonymized automatically: they stay in Scuba SEAsons, without a link to your profile, so that the entire diving community continues to benefit from accurate sighting records and dive site data. For your other content, the "Account Deletion" page has two rows: My Dive Stories and My Logs. For each row, choose:

- **Anonymize (the default):** The content stays in Scuba SEAsons, so the diving and scientific communities continue to benefit from it, but it is no longer linked to a profile, a name, or an e-mail address. Photo files and the text of your Dive Stories stay as you made them, so they can still contain details that identify you.
- **Delete:** The content of that row is permanently deleted. For My Dive Stories, this includes the photos of those stories. A story photo that became an approved marine life sighting, or that is the main photo of a dive site, is kept.

Your comments, your likes, and your follows also stay in Scuba SEAsons, without a link to your profile. Photo files that are kept stay as you made them, so they can still contain details that identify you.

**Garmin Connect Data:** Data that we received from Garmin Connect is always deleted with your account, whatever you choose for the two rows.

**How to Request Account Deletion:**

- **In-App:** Go to Settings > Delete Account. Choose Anonymize or Delete for each row, then tap Delete and confirm.
- **Via Web (No App Login Required):** Visit https://www.scubaseasons.com/delete-account or e-mail support@scubaseasons.com with the subject line "Account Deletion Request" from your registered e-mail address. Tell us Anonymize or Delete for each row. If you do not choose, we apply the defaults.

**Deletion Timeline:** In the app, the deletion happens immediately. For a request by e-mail or web form, we delete or anonymize your account and personal data in our active systems within 14 days. We do not keep backup copies of the database, so no copy stays in a backup. To keep your own copy, export your data before you delete your account (section 5).

**How Long We Keep Data:** We keep your account data and content, including data from connected services, while you have an account or until you delete it as described above. Content that is anonymized stays in Scuba SEAsons after your account is deleted. Server logs are kept for 24 hours.

## 7. Changes to This Policy & Contact Us

**Changes:** We may update this Privacy Policy. We will publish each new version at https://www.scubaseasons.com/privacy with a new effective date, and tell you about significant changes in the app or by e-mail.

If you have questions about this Privacy Policy or your data rights, contact:

Scuba SEAsons

Email: support@scubaseasons.com

Website: https://www.scubaseasons.com
