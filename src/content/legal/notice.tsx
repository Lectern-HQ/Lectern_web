import { TextLink } from '../../components/ui/TextLink'
import { ROUTES } from '../../routes'
import { HOST_DETAILS, PROVIDERS, PUBLISHER, SITE, SPEECH_MODEL } from '../site'
import type { LegalDocument } from './types'

export const LEGAL_NOTICE: LegalDocument = {
  path: ROUTES.legal,
  label: 'Legal notice',
  sections: [
    {
      heading: 'Publisher',
      body: (
        <>
          <p>
            This website and the Lectern app are published by {PUBLISHER.tradingName}, {PUBLISHER.legalForm}.
          </p>
          <p>SIREN: {PUBLISHER.siren}. SIRET: {PUBLISHER.siret}.</p>
          <p>Address: {PUBLISHER.address}.</p>
          <p>Contact: {SITE.contactEmail}.</p>
          <p>Director of publication: {PUBLISHER.name}.</p>
        </>
      ),
    },
    {
      heading: 'Hosting',
      body: (
        <p>
          This website is hosted by {PROVIDERS.hosting}, a service of {HOST_DETAILS.company}, {HOST_DETAILS.address},{' '}
          {HOST_DETAILS.website}.
        </p>
      ),
    },
    {
      heading: 'Intellectual property',
      body: (
        <>
          <p>
            The name Lectern, the logo, the app and the text and design of this website belong to the publisher. You
            may not copy them without written permission, except where the law allows it.
          </p>
          <p>
            Lectern is not affiliated with, or endorsed by, any university or recording platform. Their names belong to
            them.
          </p>
        </>
      ),
    },
    {
      heading: 'Third-party software and licences',
      body: (
        <>
          <p>Lectern is built with software made by others, and its licences are respected here.</p>
          <ul>
            <li>
              Speech model: {SPEECH_MODEL.name}, by OpenAI, under the MIT licence, in the ggml format of the
              whisper.cpp project.
            </li>
            <li>Voice detection: Silero VAD, under the MIT licence.</li>
            <li>Speech engine: whisper.cpp, under the MIT licence.</li>
            <li>
              Recording download: yt-dlp, released into the public domain under the Unlicense. The macOS and Windows
              builds Lectern includes are separate programs that also contain GPLv3+ code, so each as a whole is under
              the GNU GPL version 3 or later. Its source is at github.com/yt-dlp/yt-dlp.
            </li>
            <li>Audio conversion: FFmpeg, under the GNU LGPL version 2.1.</li>
            <li>Application framework: Tauri, under the MIT or Apache 2.0 licence.</li>
            <li>Interface: React, under the MIT licence.</li>
          </ul>
          <p>
            Fonts: Bricolage Grotesque, Newsreader and Figtree, under the SIL Open Font Licence 1.1 (
            <TextLink inline href="/licenses/OFL-bricolage-grotesque.txt">
              Bricolage Grotesque licence
            </TextLink>
            ,{' '}
            <TextLink inline href="/licenses/OFL-newsreader.txt">
              Newsreader licence
            </TextLink>
            ,{' '}
            <TextLink inline href="/licenses/OFL-figtree.txt">
              Figtree licence
            </TextLink>
            ). This website serves them from {SITE.domain}. The app includes Figtree; its older versions
            include the other two instead.
          </p>
        </>
      ),
    },
    {
      heading: 'Complaints and disputes',
      body: (
        <>
          <p>
            If something here is wrong or you think content infringes your rights, write to {SITE.contactEmail} and we
            will answer promptly.
          </p>
          <p>
            See also the{' '}
            <TextLink inline href={ROUTES.privacy}>
              privacy policy
            </TextLink>{' '}
            and the{' '}
            <TextLink inline href={ROUTES.terms}>
              terms of use
            </TextLink>
            .
          </p>
        </>
      ),
    },
  ],
}
