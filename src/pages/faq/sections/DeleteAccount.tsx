import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";

import Tabs from "../../../components/tabs/Tabs.tsx";
import Icon from "../../../icons/Icon.tsx";
import styles from "../FAQ.module.css";

export default function DeleteAccount() {
  const isLargerThanMobile = useMediaQuery({ query: "(min-width: 40rem)" });

  return (
    <div>
      <p>{"You can delete your Scuba SEAsons account in the app. The steps are below."}</p>
      <p>
        {"The page "}
        <Link to="/delete-account">Disconnect and delete</Link>
        {" tells you what is deleted, what is kept, and how to ask for the deletion without the app."}
      </p>
      <Tabs
        tabs={[
          {
            id: "mobile",
            label: "Mobile",
            content: (
              <div>
                <ol className={styles.deletionSteps}>
                  <li>
                    From the home screen, navigate to
                    <span className={styles.calloutWithIcon}>
                      <Icon name="person" style={{height: 16, width: 16}}/>
                      Profile
                    </span>
                    tab.
                  </li>
                  <li>
                    Tap
                    <span className={styles.calloutWithIcon}>
                      <Icon name="more" style={{height: 16, width: 16}}/>
                    </span>
                    at the top right corner.
                  </li>
                  <li>
                    Select
                    <span className={styles.calloutWithIcon}>
                      <Icon name="settings" style={{height: 16, width: 16}}/>
                      Settings
                    </span>
                    from the menu.
                  </li>
                  <li>Scroll down to <b>Danger Zone</b> and tap <b>Delete Account</b>.</li>
                  <li>On the <b>Account Deletion</b> page, select <b>Anonymize</b> or <b>Delete</b> for each row.</li>
                  <li>Tap <b>Delete</b>, then confirm.</li>
                </ol>
                <div className={styles.gifContainer}>
                <video
                  className={styles.gif}
                  src={`https://pub-9114df4c0fd044d0806a9e8819aa3212.r2.dev/DeleteAccount.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                >
                  <source src={`https://pub-9114df4c0fd044d0806a9e8819aa3212.r2.dev/DeleteAccount.mp4`} type="video/mp4" />
                  <source src={`https://pub-9114df4c0fd044d0806a9e8819aa3212.r2.dev/DeleteAccount.mp4`} type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                </div>
              </div>
            )
          },
          ...(isLargerThanMobile ? [{
            id: "desktop",
            label: "Desktop",
            content: (
              <div>
                <ol className={`${styles.deletionSteps} self-center`}>
                  <li>
                    From the homepage, go to
                    <span className={styles.calloutWithIcon}>
                      <Icon name="settings" style={{height: 16, width: 16}}/>
                      Settings
                    </span>
                    .
                  </li>
                  <li>At the bottom of the menu, click <b>Delete account.</b></li>
                  <li>Confirm your choice in the dialog window or click <b>Contact us</b> for further assistance.</li>
                </ol>
                <div className={styles.gifContainer}>
                <video
                  className={styles.gifDesktop}
                  src={`https://pub-9114df4c0fd044d0806a9e8819aa3212.r2.dev/web-delete-account-guide.mp4`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                >
                  <source src={`https://pub-9114df4c0fd044d0806a9e8819aa3212.r2.dev/web-delete-account-guide.mp4`} type="video/mp4" />
                  <source src={`https://pub-9114df4c0fd044d0806a9e8819aa3212.r2.dev/web-delete-account-guide.mp4`} type="video/webm" />
                  Your browser does not support the video tag.
                </video>
                </div>
              </div>
            )
          }] : [])
        ]}
      />
    </div>
  )
}