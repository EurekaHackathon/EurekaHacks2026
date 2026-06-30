import * as React from "react";
import {
  A,
  Email,
  Header,
  HighlightSection,
  LinkButton,
  Paragraph,
} from "./components";

export const OrganizerApplicationsTemplate = () => (
  <Email previewText="EurekaHACKS Organizer Applications are Open! 🚀">
    <Paragraph>Hey everyone!</Paragraph>
    <Paragraph>
      Remember the energy, chaos, and pure creativity of EurekaHACKS? Well,
      we&apos;re looking for people to help create that magic again.
    </Paragraph>
    <Paragraph>
      We&apos;re hiring organizers to build the next edition of EurekaHACKS,
      Canada&apos;s premier student-led hackathon. If you&apos;ve ever thought
      &quot;I could help make this even cooler,&quot; this is your sign.
    </Paragraph>
    <Header>Categories we&apos;re looking for</Header>
    <HighlightSection>
      🗂️ <strong>Logistics</strong> (timelines, venues, operations)
      <br />
      📣 <strong>Marketing</strong> (hype, social, storytelling, video editing)
      <br />
      🎨 <strong>Design</strong> (branding, visuals, UX)
      <br />
      💻 <strong>Web Dev</strong> (our website and more special fun, including
      but not limited to NFCs!)
      <br />
      🤝 <strong>Outreach</strong> (sponsorships, partnerships, community
      involvement)
    </HighlightSection>
    <Paragraph>
      <strong>Applications close Friday, July 10th.</strong> That&apos;s it.
      Just apply, tell us why you&apos;d be perfect for the role, and we&apos;ll
      take it from there.
    </Paragraph>
    <Paragraph>
      Ready? Head over and apply ASAP. Tip: The earlier the better!
    </Paragraph>
    <LinkButton url="https://apply.eurekahacks.ca/" text="Apply Now" />
    <Paragraph>
      Questions? Feel free to reach out to us at{" "}
      <A href="mailto:hello@eurekahacks.ca">hello@eurekahacks.ca</A> or our insta{" "}
      <A href="https://www.instagram.com/eureka_hacks/">@eureka_hacks</A>!  Or 
      jump into our <A href="https://discord.gg/4g65EU5Dhd">Discord</A>.
    </Paragraph>
    <Paragraph>
      We hope to see you there!
      <br />
      The EurekaHACKS Team
    </Paragraph>
  </Email>
);

export default OrganizerApplicationsTemplate;