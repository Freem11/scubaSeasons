// The text of the public page /delete-account.
// The layout is in DeleteAccountPage.tsx. Change the words here only.
//
// A text part of the form [[TO CONFIRM: ...]] is not decided yet. The layout
// shows it highlighted. Remove every such part before the page goes live.

export type ContentBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "steps"; items: string[] }
  | { kind: "list"; items: string[] };

export interface ContentSection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export const SUPPORT_EMAIL = "support@scubaseasons.com";

export const PAGE_TITLE = "Disconnect a dive computer account and delete your account";

export const PAGE_INTRO: string[] = [
  "This page tells you how to disconnect a dive computer brand account from Scuba SEAsons, how to delete your Scuba SEAsons account, and what happens to your data. You do not need to log in to read it.",
  "Scuba SEAsons releases some features in steps. This page says so where a step is not active yet. It was last checked against version 3.3.0 of the app.",
];

export const PAGE_SECTIONS: ContentSection[] = [
  {
    id: "disconnect",
    title: "1. Disconnect a dive computer brand account",
    blocks: [
      {
        kind: "paragraph",
        text: "Today the app can connect to a Suunto account. A connection is optional. You can end it at any time.",
      },
      { kind: "subheading", text: "In the app" },
      {
        kind: "steps",
        items: [
          "Open the Profile tab.",
          "Tap the menu icon at the top right, then tap Settings.",
          "Find Connected Services. Tap Disconnect on the row of the service, for example Suunto Cloud.",
          "Confirm with Disconnect.",
        ],
      },
      {
        kind: "paragraph",
        text: "You can do the same in Contribute > Connect Device > Link with your Brand. Tap Disconnect on the card of the connected account.",
      },
      { kind: "subheading", text: "What a disconnect does" },
      {
        kind: "list",
        items: [
          "The app asks the brand to end the access of Scuba SEAsons to your account.",
          "The app removes the access token of the brand from your Scuba SEAsons profile.",
          "Scuba SEAsons imports no more dives from that account.",
          "If the brand does not confirm the end of the access, the app tells you. The token is removed from Scuba SEAsons in each case. Then remove Scuba SEAsons in your account at the brand too.",
          "The dives that are already in your Scuba SEAsons logbook stay. To remove them, delete your account with the Delete choice for My Imported Dive Logs (section 2). [[TO CONFIRM: a way to delete imported dive logs and keep the account]]",
        ],
      },
      { kind: "subheading", text: "From the side of the brand" },
      {
        kind: "paragraph",
        text: "You can also end the access of Scuba SEAsons in the settings of your account at the brand. [[TO CONFIRM: the exact menu names in the Suunto app]]",
      },
      { kind: "subheading", text: "A dive computer paired by Bluetooth" },
      {
        kind: "paragraph",
        text: "A dive computer that you paired by Bluetooth is in the same Connected Services list. Tap Forget on its row. On an iPhone, also remove the dive computer in the Bluetooth settings of the phone.",
      },
      { kind: "subheading", text: "Garmin Connect" },
      {
        kind: "paragraph",
        text: "A connection to Garmin Connect is planned. It is not in the released app today. When you connect a Garmin account, you disconnect it in the same place: Settings > Connected Services > Disconnect. You can then also remove the access of Scuba SEAsons in your Garmin Connect account. [[TO CONFIRM: the menu path in Garmin Connect]] Data that we received from Garmin Connect is always deleted with your account, whatever you choose for the three rows. [[TO CONFIRM: what happens to the dives received from Garmin Connect when you disconnect]]",
      },
    ],
  },
  {
    id: "delete",
    title: "2. Delete your Scuba SEAsons account",
    blocks: [
      {
        kind: "paragraph",
        text: "Before you delete your account, you can export your data in Settings > Data & Backups > Export Your Data.",
      },
      { kind: "subheading", text: "In the app" },
      {
        kind: "steps",
        items: [
          "Open the Profile tab.",
          "Tap the menu icon at the top right, then tap Settings.",
          "Scroll down to Danger Zone and tap Delete Account.",
          "The Account Deletion page shows three rows: My Dive Stories, My Imported Dive Logs and My Sea Life Photos. For each row, select Anonymize or Delete. Anonymize is selected at the start.",
          "Tap Delete. Then confirm with Delete.",
        ],
      },
      {
        kind: "paragraph",
        text: "The deletion starts when you confirm. You cannot undo it.",
      },
      {
        kind: "paragraph",
        text: "If the app shows an error, your account was not deleted. A part of the content that you set to Delete can already be gone at that moment. Try again, or write to support@scubaseasons.com.",
      },
      { kind: "subheading", text: "Without the app" },
      {
        kind: "paragraph",
        text: "If you cannot use the app, send an e-mail to support@scubaseasons.com from the e-mail address of your account. Use the subject \"Account Deletion Request\". Tell us Anonymize or Delete for each of the three rows. We delete or anonymize your account and your personal data within 14 days.",
      },
    ],
  },
  {
    id: "what-and-when",
    title: "3. What is deleted, what is kept, and when",
    blocks: [
      { kind: "subheading", text: "Always deleted with the account" },
      {
        kind: "list",
        items: [
          "Your profile.",
          "Your sign-in.",
          "Your notifications.",
          "The connection to a brand account. The app disconnects it and removes its access token before it deletes the account.",
          "The saved Bluetooth dive computer in the app. The app also signs you out.",
        ],
      },
      { kind: "subheading", text: "Your choice for each of the three rows" },
      {
        kind: "list",
        items: [
          "Delete for My Imported Dive Logs: your dive logs are deleted.",
          "Delete for My Dive Stories: your dive stories are deleted.",
          "Delete for My Sea Life Photos: the records of your sea life photos and their image files are deleted. This choice is released in steps. [[TO CONFIRM: the date when this choice is active on the server]] Until then, the app can show an error when you select it. Then your account is not deleted: write to support@scubaseasons.com.",
          "Anonymize: the content stays in Scuba SEAsons. It is no longer linked to a profile, a name or an e-mail address. We do not change the content itself. Photo files and the text of your dive stories stay as you made them, so they can still contain details that identify you.",
        ],
      },
      { kind: "subheading", text: "Limits today" },
      {
        kind: "list",
        items: [
          "Photos of a dive story: when you delete your dive stories, image files that you added to those stories can stay on our servers. We are correcting this. Until then, write to support@scubaseasons.com and ask us to remove them. [[TO CONFIRM: the date of the correction]]",
        ],
      },
      { kind: "subheading", text: "What is kept" },
      {
        kind: "list",
        items: [
          "The content of each row that you left on Anonymize.",
          "Your comments, your likes, your follows, and the dive sites that you submitted. They stay in Scuba SEAsons, without a link to your profile.",
          "A photo file that another record still uses (for example, the main photo of a dive site or of a species), also when you choose Delete for your photos.",
          "Server logs, for 24 hours. We do not keep backup copies of the database, so no copy of your data stays in a backup.",
        ],
      },
      { kind: "subheading", text: "When" },
      {
        kind: "list",
        items: [
          "In the app: the deletion runs when you confirm. It is complete when the app shows \"Your account has been deleted.\"",
          "By e-mail: see \"Without the app\" in section 2.",
        ],
      },
    ],
  },
  {
    id: "contact",
    title: "4. Contact",
    blocks: [
      {
        kind: "paragraph",
        text: "For a question about this page or about your data, write to support@scubaseasons.com.",
      },
    ],
  },
];
