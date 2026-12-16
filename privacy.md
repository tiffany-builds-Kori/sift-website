# Sift Privacy Policy

**Version:** 2026-12-16.2 · **Effective date:** December 16, 2026

Sift is a photo-sorting app for Android and iPhone. It groups your photos by day and event, suggests the best shots, and helps you clear the rest off your phone. This policy explains what Sift does with your information. The short version: **your photos are analyzed on your own phone and are never uploaded to us.** We keep only the small amount of account information listed below, we never sell it, and we do not show ads.

## 1. Information Sift uses on your device (never sent to us)

To sort your photos, Sift needs permission to read the photo library on your phone. With that permission, the app reads, on your device only:

- **Your photos**, to measure sharpness, lighting and framing and to spot near-duplicates.
- **Photo details** stored with each picture: the date and time it was taken and, if your camera saved it, its location. These are used to group photos into events.
- **Faces in photos**, to check whether eyes are open, whether someone is smiling, and whether anyone is cut off at the edge of the frame. Sift detects faces but **does not identify who anyone is**, does not create face templates or other biometric identifiers, and does not compare faces across photos.

The results of this analysis (scores, event groups, your keep and delete choices, and the preferences Sift learns from your swipes) are stored in the app's private storage on your phone. **They are never sent to us.** Uninstalling Sift deletes them.

## 2. Your account information

To create a Sift account, we collect:

- **Your first and last name and your email address** (required).
- **Your phone number** (optional).
- **How you sign in**: Google, Apple, or email and password. If you use Google or Apple, we receive your name, email address and an account identifier from them. We never see your Google or Apple password. If you use a password, it is stored only as a secure one-way hash.
- **Your consent records**: which version of our Terms and Privacy Policy you accepted and when, and whether you opted in to marketing emails or texts and when.
- **Your plan and usage**: your plan, its billing period and renewal date, and how many photos you have sorted (a number only, never the photos). To protect the free plan from abuse, we keep a one-way, salted hash of your email address and of a device identifier together with your free-photo count. A hash can't be turned back into your email or device ID, and we keep it even after you delete your account so the free allowance isn't reset.
- **Purchases**: subscriptions are processed by Apple or Google. We never receive your card or payment details. Our subscription provider, RevenueCat, receives your Sift account ID and your purchase records so we can confirm what you've paid for.
- **Security information**: if you turn on two-step verification, an authenticator secret is stored by our database provider so your codes can be checked. When you choose a new password, the app checks it against known data breaches using Have I Been Pwned's privacy-preserving lookup: only the first 5 characters of a one-way hash of the password are sent, never the password itself.

Face, fingerprint and passcode unlock is handled entirely by your device's operating system. **Sift never receives your face data, fingerprint, or passcode.** The app only learns whether the device confirmed it's you.

Your account information is stored with our database provider, Supabase, on servers in the United States, under strict access rules: each account can read and change only its own record, and no user can see another user's information. We use your account information only to run your account, provide support, keep the Service secure, and, if you opted in, send you marketing messages.

## 3. Marketing messages

Marketing is **opt-in only**. We send marketing emails only if you check the box for email, and marketing texts only if you separately check the box for texts. These boxes are unchecked by default and are never required to use Sift. You can opt out at any time in the app's account settings, with the unsubscribe link in any email, or by replying STOP to a text.

## 4. What we never do

- We do not upload your photos, face data, or photo analysis results to our servers.
- We do not share your account information with other users, and no user can access another user's account.
- We do not sell or rent your information, or share it with advertisers or data brokers.
- We do not use your photos to train artificial intelligence models.
- We do not include advertising or third-party analytics trackers in the app.

## 5. Deleting photos

Sift never deletes a photo on its own. When you finish reviewing, Sift shows you a summary, and your phone's operating system asks you to confirm before anything is removed. On iPhone, removed photos go to the Recently Deleted album; on Android, they may go to the system trash, depending on your device. You can restore them there for a limited time.

## 6. Optional Google features

Some features are optional and only turn on if you choose them:

- **Add photos from Google Photos.** If you choose this, you sign in with Google and pick photos in Google's own photo picker. Sift receives only the photos you pick, downloads them into the app's private storage to analyze them, and does not access the rest of your Google Photos library.
- **Save photos to Google Drive.** If you choose this, Sift uploads the photos you selected to a "Sift" folder in your own Google Drive. Sift can only see the files it creates there.

These features use Google sign-in. Your Google sign-in is handled by Google, and Sift does not store your Google password. Sift's use of information received from Google APIs follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including its Limited Use requirements. Data you send to Google is also covered by [Google's Privacy Policy](https://policies.google.com/privacy).

## 7. Our website and contact form

If you contact us through the form on our website, we receive the name, email address, and message you enter. We store them in a private spreadsheet in our Google account and use them only to reply to you and improve Sift. We do not add you to a mailing list unless you ask. You can ask us to delete your message at any time.

Our website is hosted by GitHub Pages, which may keep standard server logs, such as IP addresses, for security. Our website does not use advertising cookies or tracking pixels.

## 8. Children

Sift accounts are for adults 18 and older. Sift is not directed to children, and we do not knowingly collect personal information from anyone under 18 through the app or our website. Photos of children stay on the device of the person who took them, under the same protections as every other photo.

## 9. Your choices and rights

- You can turn off Sift's photo access at any time in your phone's settings.
- You can ask us to delete your account at any time in the app (Settings → Account information → Delete my account) or on our website at [Request account deletion](delete-account/). We permanently delete your account and the information tied to it within 30 days of your request; until then you can cancel by signing in and choosing "Keep my account". We keep a record that a deletion was requested and completed (with a one-way hash of your email, not the email itself), and the hashed free-tier counters described above. Deleting your account does not cancel a subscription with Apple or Google.
- You can change your email address or password in the app. Email changes are confirmed from both your old and new addresses.
- You can delete everything Sift stored on your phone by uninstalling the app.
- You can sign out of Google within the app, or remove Sift's access from your Google Account permissions page.
- You can ask us to access, correct, or delete anything you sent through our contact form. Depending on where you live (for example, California or the European Union), you may have additional rights under local law, and we will honor them.

## 10. Security

Because your photos and analysis never leave your phone, they are protected by your phone's own security: its lock screen, encryption, and app sandbox. Your account information is sent over encrypted connections, stored encrypted at rest by our database provider, and protected by per-account access rules. The app keeps your sign-in session in your device's secure keychain or keystore.

We keep account information for as long as your account is open and delete it when you delete your account.

## 11. Changes to this policy

If we change this policy, we will update the version and effective date above and, for significant changes, tell you in the app or by email and ask you to accept the new version before it takes effect.

## 12. Contact

Questions or requests about privacy can be sent through the contact form on the Sift website.
