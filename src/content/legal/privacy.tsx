import { TextLink } from '../../components/ui/TextLink'
import { ROUTES } from '../../routes'
import {
  CUSTOMER_PORTAL_URL,
  EMAIL_RETENTION,
  HOST_DETAILS,
  LICENCE,
  PAYMENT_DETAILS,
  PRICING,
  PURCHASE_RECORD_YEARS,
  PROVIDERS,
  PUBLISHER,
  SITE,
  SPEECH_MODEL,
  formatList,
} from '../site'
import type { LegalDocument } from './types'

const portalHost = new URL(CUSTOMER_PORTAL_URL).host

export const PRIVACY_POLICY: LegalDocument = {
  path: ROUTES.privacy,
  label: 'Privacy policy',
  summary:
    "Your lectures, transcripts and logins stay on your computer: a login goes only to the site it belongs to. Lectern has no accounts, so we hold no profile of you. The app goes online only for you to log in to your lecture's site, to download your lecture from it, to download the speech model once, to check for updates, to activate your licence key when you enter it and free your computer when you remove it, to list and free your computers when you open them in Settings, and to renew your licence while you have a plan.",
  sections: [
    {
      heading: 'Who is responsible',
      body: (
        <p>
          {PUBLISHER.tradingName}, {PUBLISHER.legalForm}, {PUBLISHER.address}, {SITE.contactEmail}. This policy covers the Lectern app and this
          website. "We" means the person or company named here.
        </p>
      ),
    },
    {
      heading: 'What stays on your computer',
      body: (
        <>
          <p>Lectern works on your computer. These things are saved there and nowhere else:</p>
          <ul>
            <li>the lecture recordings you download, kept only while the setting to keep them is on;</li>
            <li>
              your transcripts, in the folder set in Lectern's Settings or, if that one cannot be used, in one of its
              own, and the list of these folders, to show you your transcripts;
            </li>
            <li>the logins you make inside Lectern, see "Your logins" below;</li>
            <li>
              the name of the last lecture site you used, and the links waiting in your list, until each one is done,
              skipped or removed;
            </li>
            <li>your settings, such as the default language and, if you use a browser's login, the browser you chose;</li>
            <li>
              your licence key, if you have one, which holds your email address, your plan, its end date and your
              licence number;
            </li>
            <li>
              in your Mac's Keychain or in Windows Credential Manager, so that reinstalling the app does not reset
              them: how many of your {PRICING.freeLectures} free lectures you have used, the latest time Lectern has
              seen on your computer's clock,
              the licence number and dates of the newest key it has taken, and the random identifier made for this
              computer;
            </li>
            <li>the speech model, about {SPEECH_MODEL.size}.</li>
          </ul>
          <p>We cannot see any of it. Nothing is uploaded to us. Lectern checks your licence key on your computer; checking it sends nothing.</p>
        </>
      ),
    },
    {
      heading: 'Your logins',
      body: (
        <>
          <p>
            To download a lecture that needs a login, Lectern needs yours. You log in once, in a window inside Lectern,
            on the site's own login page. Lectern keeps that login, and the one of the login page itself, such as your
            university's, in its own storage on your computer, apart from your browser, until you sign out: press Sign
            out in Settings, under Logins, which removes every login made inside Lectern. A site can end a login sooner,
            and some logins end when you quit Lectern.
          </p>
          <p>
            Lectern can use the login in your browser instead. This is off unless you turn it on in Settings. While it
            is on, Lectern looks for which browsers on your computer have a login for the lecture's site, without
            reading the login itself, and reads the login for that one site from the browser you chose when you
            transcribe.
          </p>
          <p>
            Either way, Lectern copies the login for the lecture's site into a private file for the download, and
            deletes the file right after. Lectern sends a login only to the site it belongs to, and never to us.
          </p>
          <p>
            Lectern does not keep your passwords. One you type in the login window goes to the site's login page, and
            Lectern never sees the ones in your browser. On a Mac, if you use a browser's login, macOS may ask for your
            Mac password; that dialog comes from macOS and Lectern never sees what you type.
          </p>
          <p>
            Lectern 0.4.1 and earlier has no login window: it reads the login from the browser you chose, or from a
            cookies.txt file you drop into it, which it deletes after the download unless you turned that off.
          </p>
        </>
      ),
    },
    {
      heading: 'What Lectern sends over the internet',
      body: (
        <>
          <ul>
            <li>
              <strong>The lecture's own site, and its login page.</strong> The login window shows the pages of the site
              and of whoever runs its login, such as your university, and sends them what you type there. Lectern then
              asks the site for the recording, using your login. Their own privacy policies apply to what they record.
            </li>
            <li>
              <strong>The speech model host, {PROVIDERS.modelHost}.</strong> It serves the speech model and a small
              model that detects voices, once each. Like any server, it sees your IP address and the time of the request.
            </li>
            <li>
              <strong>Our update server, {PROVIDERS.updateHost}.</strong> Each time Lectern opens, and when you press check in
              Settings, it downloads a small file listing the latest version. The request carries no version number,
              no device or install identifier, no licence key and no cookie; like any request, it shows your IP address
              and the time. If you install an update, Lectern downloads it from the address that file lists and checks
              its signature first.
            </li>
            <li>
              <strong>Our licence service, licence.{SITE.domain}.</strong> When you enter or replace your licence key,
              Lectern sends it your licence number and a random identifier made for this computer, so the service can
              count the computers your key is active on; if that fails, it tries again each time it opens until the key
              is counted. When you remove the key, Lectern sends the same two to free this
              computer. On a Monthly, Semester or Yearly plan, your key keeps working for {LICENCE.renewalGraceDays} days after
              the end of the period you paid for. From the end of that period, while Lectern is open, it sends your
              licence number alone, at most once an hour, to renew the key, until it gets a renewed key or you remove
              the key. That request carries nothing else about you or your computer, except the app's name; like any
              request, it shows your IP address and the time. Only when you press Show your computers in Settings does Lectern send the key
              itself, which contains your email address, to list the computers it is active on and free the one you
              choose, as the Your computers page on this website does; the service checks the key and keeps nothing of it. In
              Lectern 0.4.1 and earlier, opening the Licence tab in Settings already does this. Lectern sends the key
              nowhere else.
            </li>
            <li>
              <strong>{PROVIDERS.payment}.</strong> If you choose a plan, or choose to manage or cancel one, Lectern
              opens {PROVIDERS.payment}'s payment page or customer portal in your browser. See "This website" below.
            </li>
          </ul>
          <p>
            If you press Write to us in Settings, Lectern opens a new email to {SITE.supportEmail} in your own mail app,
            with Lectern's version and your system, macOS or Windows, in the subject. Nothing is sent until you send it.
          </p>
          <p>Lectern sends no analytics, no crash reports, no recordings and no transcripts. When Lectern opens, macOS may run its own security checks
            with Apple; those come from macOS, not from Lectern.</p>
        </>
      ),
    },
    {
      heading: 'This website',
      body: (
        <>
          <p>
            This website uses no cookies and no analytics, and loads nothing from other sites: its fonts are served from{' '}
            {SITE.domain}. Your browser keeps two things for this site: your light or dark choice, if you pick one, and,
            on the thank-you page, the reference described below. Our host, {PROVIDERS.hosting}, logs
            your IP address to keep the site secure and keeps those logs under its own privacy statement; we cannot
            see them.
          </p>
          <p>
            If you buy a plan, {PROVIDERS.payment} ({PAYMENT_DETAILS.company}, in {PAYMENT_DETAILS.country}) processes
            your payment and tells us your name, your email address, your billing country and what you bought, and it
            emails you your receipt. We do not receive your card details. To change your card or cancel a Monthly,
            Semester or Yearly plan, you sign in to {PROVIDERS.payment}'s customer portal at{' '}
            <TextLink inline href={CUSTOMER_PORTAL_URL}>
              {portalHost}
            </TextLink>{' '}
            with your email address; {PROVIDERS.payment}'s own privacy policy covers it.
          </p>
          <p>
            After you pay, {PROVIDERS.payment} sends you back to our thank-you page with the reference of your checkout
            session. The page takes the reference out of the address bar and keeps it only in that browser tab until
            you close it, so that reloading still shows your key, and sends it to our licence service to get your key.
          </p>
          <p>
            Our licence service at licence.{SITE.domain}, which runs on {PROVIDERS.licences}, asks {PROVIDERS.payment}{' '}
            whether a purchase is paid and signs your licence key, which contains your email address, your plan, its end date and your licence number
            ({PROVIDERS.payment}'s id for your subscription or purchase).
            For each licence number, it keeps the random identifiers of the computers the key is activated on and the
            date each was activated, until that computer is freed or the key is revoked. For a revoked key, it keeps the
            licence number, the date and the reason, so the key stays refused. It keeps no email address and no key.
            If you lost your key, the lost key page sends it the email address and receipt number you type, so it can ask {PROVIDERS.payment} for the matching purchase; it
            keeps neither. The Your computers page, and the list of computers in the app's Settings, send it the licence
            key, to list the computers the key is active on and free the one you choose; it checks the key and keeps
            nothing of it. For each computer freed there, it keeps the licence number and the date for one year, so a
            key can free only {PRICING.remoteFreesPerYear} computers a year that way. Its error reports contain no email address and no IP
            address. It uses your IP address only to limit how many requests one address can make;{' '}
            {PROVIDERS.licences} handles that address under its own privacy policy.
          </p>
        </>
      ),
    },
    {
      heading: 'When you write to us',
      body: (
        <>
          <p>
            If you email us, we receive your email address, your name if your email shows it, and what you write or
            attach. An email started from Lectern's Settings also has Lectern's version and your system, macOS or
            Windows, in its subject. We use all this to answer you, to fix what you report, to improve Lectern and, if
            needed, to meet our legal obligations or settle a dispute. We never use it for advertising. Please do not
            send us your password, or a lecture you are not allowed to share.
          </p>
          <p>
            {PROVIDERS.licences} receives emails to our addresses and passes them on to our mailbox, which is at{' '}
            {PROVIDERS.email}. We also answer you from there.
          </p>
        </>
      ),
    },
    {
      heading: 'Why we may use this data',
      body: (
        <p>
          Server logs, the update check and the limit on requests to the licence service: our legitimate interest in running and securing the service (article
          6(1)(f) GDPR). Payments and licences: to carry out our contract with you (article 6(1)(b) GDPR). Emails
          about a purchase or a licence: to carry out our contract with you (article 6(1)(b) GDPR). Other emails, such
          as feedback: our legitimate interest in answering you and improving Lectern (article 6(1)(f) GDPR). Requests
          about your data: our legal obligation to answer them (article 6(1)(c) GDPR). Settling a dispute: our
          legitimate interest in defending our rights (article 6(1)(f) GDPR). We also follow the Swiss Federal Act on
          Data Protection.
        </p>
      ),
    },
    {
      heading: 'Who receives it',
      body: (
        <>
          <p>
            Only the services named above, each for the job described: {formatList(Object.values(PROVIDERS))}. We do
            not sell data and we do not show ads.
          </p>
          <p>
            {HOST_DETAILS.company}, which runs {PROVIDERS.hosting}, and Hugging Face, Inc. are based in the United
            States. GitHub is certified under the EU-US and Swiss-US Data Privacy Frameworks, which the European
            Commission and Switzerland recognise as giving adequate protection. We send Hugging Face no data: the app
            downloads the model from it directly, and its own privacy policy covers that request. {PROVIDERS.payment}{' '}
            processes payments in the European Union. Cloudflare, Inc., which runs our licence service, is based in the
            United States and is also certified under the EU-US and Swiss-US Data Privacy Frameworks.{' '}
            {PROVIDERS.licences} also passes on the emails you send us. Our mailbox is provided by Plus Five
            Five, Inc., which runs {PROVIDERS.email}, in the United States. {PROVIDERS.email} stores emails there. It
            says it complies with the EU-US Data Privacy Framework, and its contract with us includes the European
            Commission's standard contractual clauses, which also cover transfers from Switzerland.
          </p>
        </>
      ),
    },
    {
      heading: 'How long we keep it',
      body: (
        <p>
          Server logs: we keep none, and the licence service's error reports contain no email address or IP address;{' '}
          {PROVIDERS.hosting} and {PROVIDERS.licences} keep their own, as described above. Purchase records: {PURCHASE_RECORD_YEARS}{' '}
          years after the purchase, as French accounting law requires, then deleted. Activations: the licence number,
          the computer's random identifier and the date, until you remove the key on that computer while it is online, you free it on the Your
          computers page or in the app's Settings, we free it at your request, or the key is revoked. Computers freed on the Your computers page or in the app's Settings: the licence
          number and the date, for one year. Revoked keys: the licence number, the date and the reason, for as long as the
          key must stay refused. Emails you send us: {EMAIL_RETENTION}, or longer if a dispute or the law requires it, until that ends. Everything the app stores on your computer stays there until you delete it; a login
          made inside Lectern stays until you sign out, or until it ends on its own.
        </p>
      ),
    },
    {
      heading: 'Your rights',
      body: (
        <>
          <p>
            You can ask us for access to the data we hold about you, ask us to correct or delete it, restrict or object
            to its use, and receive a copy. Write to {SITE.contactEmail}. We answer within one month.
          </p>
          <p>
            You can also complain to a data protection authority, such as the CNIL in France, the FDPIC in Switzerland,
            or the authority where you live.
          </p>
          <p>
            Because the app keeps your data on your computer, you can delete it yourself: remove transcripts in the app,
            sign out and remove your licence key in Settings, delete the speech model, and uninstall Lectern. Sign out
            before you uninstall, as uninstalling alone may leave your logins on your computer. What Lectern keeps in
            your Keychain or in Windows Credential Manager, such as the count of free lectures, stays there after you
            uninstall.
          </p>
        </>
      ),
    },
    {
      heading: 'Changes to this policy',
      body: <p>When this policy changes we post the new version here and update the date at the top.</p>,
    },
  ],
}
