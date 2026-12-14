/**
 * Article body for /blog/bloomerang-email-integrations. Kept in its own file
 * because it is long; post.tsx points `content` at it.
 */
export default function BloomerangEmailIntegrationsArticle() {
  return (
    <>
      <p>
        Bloomerang CRM has two built-in email marketing integrations: Mailchimp and
        Constant Contact. Both send donor records from Bloomerang to your email
        platform and bring email activity back onto donor timelines, but they work
        in different ways. The Bloomerang Mailchimp integration syncs in both
        directions every hour and lets you map several Bloomerang groups and email
        interests to Mailchimp tags and groups. The Constant Contact integration
        syncs one Bloomerang group to one Constant Contact list and returns sends,
        opens, bounces and unsubscribe. Zapier can connect Bloomerang to other
        tools, but it is a separate automation service, not a built-in email
        integration.
      </p>
      <p>
        This guide explains what each Bloomerang email integration actually syncs,
        what it leaves out, how unsubscribes and duplicates are handled, and how to
        decide whether you need Mailchimp, Constant Contact, Zapier or just
        Bloomerang&apos;s own email tools.
      </p>

      <h2 id="does-bloomerang-integrate-with-mailchimp">
        Does Bloomerang integrate with Mailchimp?
      </h2>
      <p>
        Yes. Bloomerang CRM has a built-in Mailchimp integration that you switch on
        from Settings &gt; Integrations &gt; Integrated Partners in the Bloomerang
        web app. You connect your Mailchimp account, choose a Mailchimp audience, and
        create mapping rules that decide which Bloomerang constituents appear in
        Mailchimp and how they are labeled. After the first sync, Bloomerang syncs
        automatically every hour, and you can start a sync manually at any time.
      </p>
      <p>
        The current version is what Bloomerang calls the enhanced Mailchimp
        integration, available since 26 September 2024. If your organization
        connected Mailchimp before that date and hasn&apos;t upgraded, you are on the
        legacy integration, which works differently. Bloomerang lets you upgrade at
        any time from the Integrations page, but mappings you created in the legacy
        version don&apos;t carry over, so plan to rebuild them.
      </p>

      <h2 id="bloomerang-and-mailchimp-are-different-products">
        Bloomerang and Mailchimp are different products
      </h2>
      <p>
        People sometimes search for &ldquo;Bloomerang vs Mailchimp,&rdquo; but the
        two do different jobs. Bloomerang is a donor management CRM: it holds
        constituent records, gifts, funds, campaigns, appeals, interactions and
        engagement data. Mailchimp is an email marketing platform: it designs and
        sends campaigns to an audience and reports on opens and clicks. Bloomerang
        does include its own email tools, covered below, but Mailchimp doesn&apos;t
        hold gift history or donor relationships. Most nonprofits that use both treat
        Bloomerang as the record of who their supporters are and Mailchimp as the
        tool that sends some or all of their marketing email.
      </p>

      <h2 id="how-the-mailchimp-integration-works">
        How the Bloomerang Mailchimp integration works
      </h2>

      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Bloomerang CRM to Mailchimp</th>
            <th>Mailchimp to Bloomerang CRM</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Name, physical address, phone number</td>
            <td>Yes</td>
            <td>No (one way only)</td>
          </tr>
          <tr>
            <td>Primary email address</td>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Email status (subscribed or unsubscribed)</td>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Bloomerang groups (as Mailchimp tags)</td>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Bloomerang email interests (as Mailchimp groups)</td>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Email activity (sends, opens, clicks, unsubscribes)</td>
            <td>Not applicable</td>
            <td>Yes, as interactions on the constituent&apos;s timeline</td>
          </tr>
        </tbody>
      </table>

      <p>
        <strong>What syncs in each direction.</strong> Changes to a synced field, such
        as a new email address, sync in whichever system they were made. Name,
        address and phone changes only travel from Bloomerang to Mailchimp, so update
        those in Bloomerang, not in Mailchimp.
      </p>
      <p>
        Mailchimp email activity appears on each constituent&apos;s Timeline as an
        interaction showing whether the email was sent, opened and clicked, and which
        links were clicked. That activity also feeds Bloomerang&apos;s engagement
        score. Bloomerang doesn&apos;t backdate, so email activity from before you
        switched the integration on won&apos;t appear.
      </p>

      <h3 id="groups-to-tags">Groups to tags, and email interests to groups</h3>
      <p>
        The Mailchimp integration uses two kinds of mapping rule. Understanding the
        difference is most of the setup work.
      </p>
      <ul>
        <li>
          <strong>Bloomerang CRM Group to Mailchimp Tag.</strong> Bloomerang describes
          this as internal segmentation. A group such as Monthly Donors or Gala 2026
          Attendees becomes a tag in Mailchimp that you can target. You can map static
          groups and groups your organization created, but not Donor Groups, which
          Bloomerang manages automatically.
        </li>
        <li>
          <strong>Bloomerang CRM Email Interest to Mailchimp Group.</strong> Bloomerang
          describes this as external segmentation. Email interests are the categories
          of marketing email your supporters subscribe to, such as Newsletter or Event
          Invitations. In Mailchimp, groups are designed for contacts to sort
          themselves by preference, so this mapping keeps supporters&apos; own choices
          aligned in both systems.
        </li>
      </ul>
      <p>
        Each Bloomerang field and each Mailchimp field can appear in only one rule.
        For example, if your <em>Board Members</em> group is mapped to one tag, it
        can&apos;t be used in a second rule. There is no limit on the number of rules.
      </p>
      <p>
        Bloomerang&apos;s documentation says that when it syncs Mailchimp contacts
        covered by your mapping rules, it creates a new constituent if one
        doesn&apos;t already exist. Bloomerang&apos;s help articles don&apos;t say
        exactly how contacts are matched to existing constituents, so clean up
        duplicates in both systems before the first sync.
      </p>

      <h2 id="unsubscribes-and-email-addresses">
        How unsubscribes and email addresses are handled
      </h2>
      <p>
        Unsubscribes sync both ways. If a supporter unsubscribes in Mailchimp,
        Bloomerang records that. If a Mailchimp contact opts out of a Mailchimp group,
        the matching Bloomerang email interest is unsubscribed, and subscribing or
        unsubscribing from a mapped email interest in Bloomerang updates the Mailchimp
        group.
      </p>
      <p>A few email rules are worth knowing before you connect:</p>
      <ul>
        <li>
          <strong>On the first sync, Mailchimp is treated as the source of truth for
          email addresses.</strong> If only one system has an address, that address is
          used. Check that Mailchimp addresses are current before you connect, or
          older addresses could replace newer ones in Bloomerang.
        </li>
        <li>
          <strong>Hard bounces.</strong> If Mailchimp marks an address as a hard bounce
          and Bloomerang has a different valid address, Bloomerang&apos;s address is
          used. If both hold the same address, Bloomerang marks it invalid.
        </li>
        <li>
          <strong>Undeliverable primary addresses.</strong> If a primary address
          becomes undeliverable, the secondary address syncs as the primary.
        </li>
        <li>
          <strong>Archiving an audience.</strong> If you archive a Mailchimp audience
          that contains contacts synced from Bloomerang, those constituents are opted
          out of email in Bloomerang. Move contacts to another audience first.
        </li>
      </ul>

      <h2 id="who-syncs-and-who-doesnt">Who syncs and who doesn&apos;t</h2>
      <p>
        A constituent only syncs to Mailchimp if the record is an individual (not an
        organization), has a valid name and a valid email address, and is Active.
        Inactive and Deceased constituents don&apos;t sync. In the other direction,
        Mailchimp contacts that are inactive or archived don&apos;t sync to
        Bloomerang, and an address marked invalid after a hard bounce blocks the sync.
      </p>
      <p>
        This catches many nonprofits out. Foundations, businesses and churches stored
        as organization records won&apos;t reach Mailchimp through the integration. If
        you email contacts at those organizations, check whether they exist as
        individual records related to the organization.
      </p>

      <h2 id="setting-up-the-mailchimp-integration">
        Setting up the Mailchimp integration
      </h2>
      <p>
        You need your Mailchimp login, the groups and email interests you plan to map
        already set up in Bloomerang, and any groups already set up in the Mailchimp
        audience you&apos;ll use.
      </p>
      <ol>
        <li>In Bloomerang, go to Settings &gt; Integrations &gt; Integrated Partners &gt; Settings.</li>
        <li>In the Email section, select Mailchimp, click Save, and confirm.</li>
        <li>Click Go to Mailchimp, then Connect, log in to Mailchimp and click Allow.</li>
        <li>On the Mailchimp Mappings page, click Add New and choose a mapping type.</li>
        <li>
          Select the Bloomerang group and Mailchimp tag, or the Bloomerang email
          interest and Mailchimp group. You can create a new Mailchimp tag by typing
          its name and clicking Create.
        </li>
        <li>
          Add further rules with Add New. If you have more than one Mailchimp audience,
          click Edit to choose the right one.
        </li>
        <li>
          Click Save and Sync. The first sync can take several minutes or longer,
          depending on how much data you have.
        </li>
      </ol>
      <p>
        When the sync finishes, each mapping shows how many constituents synced and
        the date of the last sync. Constituents created by the integration show
        Mailchimp in their Created field, which makes them easy to find with a
        constituent report filtered by Created By.
      </p>
      <p>
        If you deactivate the integration later, data stops syncing and your mapping
        rules are deleted. Keep a written list of your mappings so you can rebuild
        them.
      </p>

      <h2 id="how-the-constant-contact-integration-works">
        How the Bloomerang Constant Contact integration works
      </h2>
      <p>
        The Constant Contact integration is simpler. You choose one Bloomerang group
        and one Constant Contact list, and Bloomerang syncs that group&apos;s members
        to the list. Email activity from Constant Contact messages comes back to each
        constituent&apos;s timeline in Bloomerang. Bloomerang&apos;s help center lists
        four tracked interactions: Sent, Open, Bounce and Unsubscribe. Data passes
        between the systems about once an hour.
      </p>

      <h3 id="which-constituents-sync-to-constant-contact">
        Which constituents sync to Constant Contact
      </h3>
      <p>
        Only groups your organization manages can sync. Most Bloomerang-managed
        groups can&apos;t, with three exceptions: Volunteer, Board Members and Former
        Board Members. Within the group, a constituent syncs only if they are an
        individual (not an organization), active (not inactive or deceased),
        subscribed (not opted out) and have a valid email address. If several
        constituents in the group share an email address, only one of them syncs.
      </p>

      <h3 id="the-duplicate-risk">The duplicate risk</h3>
      <p>
        Before you connect, Bloomerang compares your Constant Contact list against
        the Bloomerang group. Anyone on the list who isn&apos;t in the group gets a new
        constituent record. If your Constant Contact list already contains supporters
        who exist in Bloomerang but aren&apos;t in the chosen group, you will create
        duplicates. Add every existing supporter who is already on the Constant
        Contact list to the Bloomerang group before you connect.
      </p>

      <h3 id="setting-up-the-constant-contact-integration">
        Setting up the Constant Contact integration
      </h3>
      <ol>
        <li>In Bloomerang, go to Settings &gt; Integrations &gt; Integrated Partners &gt; Settings.</li>
        <li>In the Email section, select Constant Contact, click Save and confirm.</li>
        <li>Click Go to Constant Contact, then Connect to Constant Contact.</li>
        <li>
          Sign in to Constant Contact, allow Bloomerang CRM access, return to
          Bloomerang and click <strong>Next</strong>.
        </li>
        <li>
          Select the Bloomerang group to sync and the Constant Contact list to receive
          its members, then click <strong>Save</strong>.
        </li>
        <li>
          In Constant Contact, open <strong>Contacts &gt; Lists</strong> and check that
          the group&apos;s members appear on the list.
        </li>
      </ol>

      <h2 id="what-bloomerang-doesnt-document-for-constant-contact">
        What Bloomerang doesn&apos;t document for Constant Contact
      </h2>
      <p>
        Bloomerang&apos;s help article doesn&apos;t say which fields beyond the email
        address reach Constant Contact, whether removing someone from the Bloomerang
        group removes them from the list, whether link clicks are recorded, or whether
        an unsubscribe in Constant Contact changes the constituent&apos;s email
        opt-out status in Bloomerang or only appears as an interaction. If any of
        these matters to your process, test with a small group of staff records first,
        or ask Bloomerang support to confirm.
      </p>

      <h2 id="mailchimp-vs-constant-contact">
        Bloomerang Mailchimp vs Constant Contact integration: comparison
      </h2>

      <table>
        <thead>
          <tr>
            <th></th>
            <th>Mailchimp integration</th>
            <th>Constant Contact integration</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sync direction</td>
            <td>
              Both ways for email, email status, groups and email interests; name,
              address and phone from Bloomerang only
            </td>
            <td>
              Group members from Bloomerang to a list; email activity back to
              Bloomerang
            </td>
          </tr>
          <tr>
            <td>Sync frequency</td>
            <td>Every hour, plus manual Sync Now</td>
            <td>About once an hour</td>
          </tr>
          <tr>
            <td>How contacts are organized</td>
            <td>
              Unlimited rules: Bloomerang groups to Mailchimp tags, email interests
              to Mailchimp groups
            </td>
            <td>One Bloomerang group to one Constant Contact list</td>
          </tr>
          <tr>
            <td>Email activity on Bloomerang timelines</td>
            <td>
              Sends, opens, clicks (including which links) and unsubscribe
            </td>
            <td>Sent, open, bounce and unsubscribe</td>
          </tr>
          <tr>
            <td>Unsubscribes</td>
            <td>
              Sync both ways, including email interest to group opt-outs
            </td>
            <td>
              Opted-out constituents don&apos;t sync; effect of a Constant Contact
              unsubscribe on Bloomerang opt-out status isn&apos;t documented
            </td>
          </tr>
          <tr>
            <td>Can create Bloomerang constituents</td>
            <td>
              Yes, for Mailchimp contacts covered by your mappings with no existing
              match
            </td>
            <td>Yes, for list contacts who aren&apos;t in the synced group</td>
          </tr>
          <tr>
            <td>Who syncs</td>
            <td>Active individuals with a valid name and email</td>
            <td>
              Active, subscribed individuals with a valid email; one record per shared
              email
            </td>
          </tr>
          <tr>
            <td>Best suited to</td>
            <td>
              Organizations that segment donors in several ways and want
              supporters&apos; preferences kept aligned
            </td>
            <td>
              Organizations sending to one main list that want email activity on
              donor records
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Neither integration has a published Bloomerang fee in its help documentation
        or on Bloomerang&apos;s integration pages. You do need your own account with
        the email platform, and that subscription is billed separately from
        Bloomerang. Both platforms offer nonprofit pricing: Mailchimp offers verified
        nonprofits 15% off marketing plans, and Constant Contact offers nonprofits 20%
        off a six-month prepayment or 30% off a twelve-month prepayment. Both ask you
        to apply before you buy.
      </p>
      <p>
        Both integrations are chosen from the same Email menu in Bloomerang&apos;s
        Integrated Partners settings, and Bloomerang&apos;s help articles don&apos;t
        describe running both at once. Plan on one connected email platform.
      </p>

      <h2 id="bloomerang-built-in-email">
        Bloomerang&apos;s built-in email: when you may not need either
      </h2>
      <p>
        Before adding another subscription, check whether Bloomerang email covers what
        you need. In Communications &gt; Emails, Bloomerang CRM lets you build emails
        from templates with a design editor, add merge fields based on the email type
        (Constituent, Interaction or Transaction), preview on desktop, mobile and dark
        mode, send test emails and send now or schedule up to a year ahead. Marketing
        emails go only to constituents subscribed to the email interest you choose.
        Each recipient&apos;s timeline records the email, with its tracking statistics.
      </p>
      <p>
        For automated messages such as first-gift acknowledgements or welcome series,
        Bloomerang points users to Journey Automation rather than the mass email tool.
        Free Bloomerang accounts must upgrade before they can create emails.
      </p>
      <p>
        Bloomerang&apos;s own email may be enough if your main email is a newsletter
        and appeals to donors who are already in Bloomerang, and if you want
        everything in one place. An external platform makes more sense if you have a
        large subscriber list who aren&apos;t donors yet, depend on features specific
        to that platform, or have staff who already run Mailchimp or Constant Contact
        well. The decision is often about where your audience lives and who sends the
        email, not just features.
      </p>

      <h2 id="where-zapier-fits">Where Zapier fits with Bloomerang</h2>
      <p>
        Zapier is a separate automation service that connects apps through triggers
        and actions. Bloomerang has a Zapier app with triggers such as New
        Constituent, Updated Constituent, New Transaction and New Interaction, and
        actions such as Create Constituent, Update Constituent, Create Interaction and
        Find or Create Constituent. Zapier lists ready-made templates for Bloomerang
        with both Mailchimp and Constant Contact.
      </p>
      <p>Zapier is useful when:</p>
      <ul>
        <li>
          Your email platform isn&apos;t Mailchimp or Constant Contact and has its own
          Zapier app.
        </li>
        <li>
          You need something the built-in integrations don&apos;t do, such as logging a
          signup from another tool as a Bloomerang interaction.
        </li>
        <li>
          You want a one-off rule, such as adding new constituents to a specific list
          as soon as they&apos;re created.
        </li>
      </ul>
      <p>
        Treat it as a third-party connection, not a native integration. It needs its
        own Zapier account and plan, each Zap has to be built and maintained by you,
        and it won&apos;t give you the timeline email activity and unsubscribe sync
        that the built-in Mailchimp integration provides. Avoid running a Zap that
        sends constituents to Mailchimp or Constant Contact alongside the built-in
        integration for the same audience: two processes writing the same contacts
        makes duplicates and conflicting subscription statuses more likely.
      </p>

      <h2 id="how-to-choose">How to choose the right Bloomerang email setup</h2>
      <p>Start with four questions:</p>
      <ol>
        <li>
          <strong>Where do your subscribers live?</strong> If most of your email list
          is already in Bloomerang as donors and volunteers, Bloomerang email or
          either integration will work. If you have thousands of newsletter
          subscribers who have never given, decide whether you want them all to become
          Bloomerang constituents. With Mailchimp, contacts covered by your mapping
          rules can be created as constituents.
        </li>
        <li>
          <strong>How do you segment?</strong> If you send different emails to monthly
          donors, lapsed donors, event guests and volunteers, Mailchimp&apos;s
          multiple mapping rules fit better. If you send one newsletter to one list,
          Constant Contact&apos;s one-group-to-one-list model is enough.
        </li>
        <li>
          <strong>Do supporters choose what they receive?</strong> If you already use
          Bloomerang email interests for newsletter, events and appeals, the Mailchimp
          email interest to group mapping keeps those choices aligned both ways.
        </li>
        <li>
          <strong>What do you already pay for and know?</strong> Switching platforms
          costs staff time. If your team runs Constant Contact well, the integration
          may be the better answer even with fewer options.
        </li>
      </ol>
      <p>
        <strong>Example (illustrative):</strong> A small animal rescue sends a monthly
        newsletter to about 2,000 people, only half of whom have donated, plus separate
        appeals to monthly donors and event invitations to past gala guests.
        Mailchimp&apos;s integration lets the team map Monthly Donors and Gala Guests
        groups to tags and its Newsletter email interest to a Mailchimp group, so each
        email reaches the right people and unsubscribes reach Bloomerang. The team
        first decides how non-donor subscribers should be held in Bloomerang, because
        contacts covered by the mappings can be created as constituents.
      </p>

      <h2 id="common-mistakes">Common mistakes before switching on a sync</h2>
      <ul>
        <li>
          <strong>Connecting before cleaning duplicates.</strong> Both integrations
          can create new constituents. Merge duplicates in Bloomerang and clean your
          email platform first.
        </li>
        <li>
          <strong>Choosing the wrong Constant Contact group.</strong> Supporters
          already on the list but missing from the group become new records.
        </li>
        <li>
          <strong>Assuming organizations will sync.</strong> Neither integration syncs
          organization records.
        </li>
        <li>
          <strong>Trusting stale Mailchimp addresses.</strong> Mailchimp wins on the
          first sync, so old addresses there can overwrite newer ones.
        </li>
        <li>
          <strong>Updating names and addresses in Mailchimp.</strong> Those fields only
          flow from Bloomerang.
        </li>
        <li>
          <strong>Archiving a Mailchimp audience without moving contacts.</strong>{' '}
          Synced constituents will be opted out in Bloomerang.
        </li>
        <li>
          <strong>Expecting historical email activity.</strong> Only activity after you
          connect appears on timelines.
        </li>
        <li>
          <strong>Deactivating without a record of mappings.</strong> Rules are deleted
          and must be rebuilt.
        </li>
      </ul>

      <h2 id="getting-help">Getting help with your Bloomerang email integration</h2>
      <p>
        Most of the work in a Bloomerang email integration happens before you click
        Save and Sync: deciding which groups and email interests to create, cleaning
        duplicates, agreeing how non-donor subscribers should be held, and testing
        with a small group. The{' '}
        <a href="/blog/bloomerang-setup-guide-small-nonprofits">
          step-by-step Bloomerang setup guide
        </a>{' '}
        covers where email fits among your other setup priorities, and the{' '}
        <a href="/blog/bloomerang-pricing">Bloomerang pricing guide</a> explains what
        Bloomerang itself costs.
      </p>
      <p>
        If you would like help planning or fixing your Bloomerang Mailchimp or
        Constant Contact connection, Sage Kite can review your groups, email interests
        and data before you sync, set up the mappings, and train your team.{' '}
        <a href="/platforms/bloomerang">
          Discuss your Bloomerang email setup with Sage Kite
        </a>
        .
      </p>

      <h2 id="frequently-asked-questions">Frequently asked questions</h2>

      <h3 id="faq-constant-contact">
        Does Bloomerang integrate with Constant Contact?
      </h3>
      <p>
        Yes. Bloomerang CRM has a built-in Constant Contact integration. It syncs the
        members of one Bloomerang group to one Constant Contact list about once an
        hour and records Sent, Open, Bounce and Unsubscribe activity on constituent
        timelines in Bloomerang.
      </p>

      <h3 id="faq-mailchimp-cost-extra">
        Does the Bloomerang Mailchimp integration cost extra?
      </h3>
      <p>
        Bloomerang&apos;s help documentation and integration page don&apos;t list a
        separate fee for the Mailchimp or Constant Contact integration. You do need
        your own Mailchimp or Constant Contact account, which is billed separately.
        Confirm with Bloomerang if your contract or plan is unusual.
      </p>

      <h3 id="faq-mailchimp-unsubscribes">
        Will Mailchimp unsubscribes update Bloomerang?
      </h3>
      <p>
        Yes. Unsubscribes sync from Mailchimp to Bloomerang and from Bloomerang to
        Mailchimp. If a contact opts out of a Mailchimp group that is mapped to a
        Bloomerang email interest, they are unsubscribed from that email interest in
        Bloomerang.
      </p>

      <h3 id="faq-mailchimp-opens-clicks">
        Can I see Mailchimp opens and clicks in Bloomerang?
      </h3>
      <p>
        Yes. Each Mailchimp email appears as an interaction on the constituent&apos;s
        Timeline, showing whether it was sent, opened and clicked, and which links
        were clicked. You can report on it with a constituent report filtered by the
        Mailchimp Mass Email channel. Activity from before you connected doesn&apos;t
        appear.
      </p>

      <h3 id="faq-not-syncing">Why isn&apos;t a constituent syncing to Mailchimp?</h3>
      <p>
        Check that the record is an individual rather than an organization, is Active
        (not Inactive or Deceased), has a valid name and has a valid email address
        that isn&apos;t marked bad. Then check that the constituent is in a mapped
        group or email interest.
      </p>

      <h3 id="faq-both-integrations">
        Can I use Mailchimp and Constant Contact with Bloomerang at the same time?
      </h3>
      <p>
        Both are selected from the same Email menu in Bloomerang&apos;s integration
        settings, and Bloomerang&apos;s help articles don&apos;t describe running both
        together. Plan on one connected email platform, and confirm with Bloomerang if
        you have a specific reason to use two.
      </p>

      <h3 id="faq-zapier">Is Zapier a Bloomerang email integration?</h3>
      <p>
        No. Zapier is a separate automation service with its own account and plans.
        Bloomerang has a Zapier app, so you can connect it to email tools that
        don&apos;t have a built-in Bloomerang integration, but you build and maintain
        those connections yourself.
      </p>

      <p>
        {/* Note: the article's FAQ section in the source has 7 visible Q&As plus
            a trailing FAQ block. Keep the 7 above; the 8th in post.tsx mirrors the
            Mailchimp-cost FAQ as the source's separate FAQ entry. */}
      </p>
    </>
  );
}