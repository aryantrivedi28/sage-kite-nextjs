/**
 * Article body for /blog/bloomerang-integrations-overview. Kept in its own file
 * because it is long; post.tsx points `content` at it.
 */
export default function BloomerangIntegrationsOverviewArticle() {
  return (
    <>
      <p>
        Bloomerang integrations fall into five groups: connections built into
        Bloomerang, connections built by another software company, third-party
        connectors such as Zapier, custom work on the Bloomerang API, and manual file
        transfers. Which ones you can use depends on whether you have Bloomerang CRM,
        Bloomerang Fundraising or Bloomerang Volunteer, because each product connects
        to different tools.
      </p>
      <p>
        Knowing that a connection exists is only the start. Two tools can both
        &ldquo;integrate with Bloomerang&rdquo; while one sends full gift records
        every 15 minutes and the other only adds one group of people to an email
        list. This guide shows who built each connection, what data moves, in which
        direction and how often, and what to do when nothing connects directly.
      </p>
      <p>
        <em>
          Details checked: December 24, 2026. Bloomerang updated its QuickBooks sync
          three times in November and December 2026, so confirm the linked help
          article before you set anything up.
        </em>
      </p>

      <h2 id="which-product-you-have">
        First, check which Bloomerang product you have
      </h2>
      <p>
        A connection documented for one Bloomerang product does not automatically
        work in another. Many integration lists mix the three together.
      </p>

      <table>
        <thead>
          <tr>
            <th>Bloomerang product</th>
            <th>What it does</th>
            <th>What it means for integrations</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bloomerang CRM</td>
            <td>Donor and constituent management</td>
            <td>
              Has its own built-in connections, vendor-built connections, a Zapier app
              and an API
            </td>
          </tr>
          <tr>
            <td>Bloomerang Fundraising (formerly Qgiv)</td>
            <td>
              Online giving and fundraising, including events and peer-to-peer
            </td>
            <td>
              Has a separate integration list and a separate Zapier connection, and
              sends its data to the CRM
            </td>
          </tr>
          <tr>
            <td>Bloomerang Volunteer</td>
            <td>Volunteer management; a paid add-on for CRM users</td>
            <td>Shares volunteer records with the CRM and sends hours to it</td>
          </tr>
        </tbody>
      </table>

      <h2 id="what-integrations-supported">
        What Integrations Does Bloomerang Support?
      </h2>
      <p>
        Bloomerang CRM has built-in connections for QuickBooks, Aplos, Mailchimp,
        Constant Contact, DonorSearch and address updates through TrueGivers. It also
        connects to Bloomerang Fundraising and Bloomerang Volunteer. Other tools reach
        it through a connection their own vendor maintains (such as Givebutter),
        through Zapier, or through custom work on the API.
      </p>
      <p>
        The table uses five labels throughout this guide: built-in (set up inside
        Bloomerang), vendor-built (run by the other company), connector (a third-party
        service such as Zapier), API/custom and manual. &ldquo;CRM&rdquo; means
        Bloomerang CRM.
      </p>

      <table>
        <thead>
          <tr>
            <th>Tool</th>
            <th>Bloomerang product</th>
            <th>Connection type</th>
            <th>What moves</th>
            <th>Direction</th>
            <th>Timing</th>
            <th>Main limitation</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>QuickBooks Online (sync 1)</td>
            <td>CRM</td>
            <td>Built-in</td>
            <td>
              Gifts, pledges as invoices, payments, refunds, donor name
            </td>
            <td>CRM to QuickBooks</td>
            <td>Daily, weekly, monthly or once; 24-hour hold by default</td>
            <td>
              No recurring schedules, payout fields or $0 gifts; no QuickBooks Online
              Canada
            </td>
          </tr>
          <tr>
            <td>QuickBooks Online (sync 2)</td>
            <td>CRM</td>
            <td>Built-in, separate from sync 1</td>
            <td>Sales receipts, recorded as donations</td>
            <td>QuickBooks to CRM</td>
            <td>Automatic; interval not published</td>
            <td>Only receipts that match your mapping rules</td>
          </tr>
          <tr>
            <td>QuickBooks Desktop</td>
            <td>CRM</td>
            <td>Manual file (IIF)</td>
            <td>Donations, recurring payments, pledge payments</td>
            <td>CRM to QuickBooks</td>
            <td>When staff export and import</td>
            <td>Not a live sync; no pledge entries</td>
          </tr>
          <tr>
            <td>Aplos</td>
            <td>CRM</td>
            <td>Built-in</td>
            <td>
              Date, amount, fund, method, check number, constituent type, transaction
              type
            </td>
            <td>CRM to Aplos</td>
            <td>When a gift is entered</td>
            <td>No individual donor names; no in-kind gifts</td>
          </tr>
          <tr>
            <td>Mailchimp</td>
            <td>CRM</td>
            <td>Built-in</td>
            <td>
              Contact details, email status, groups, email interests, email activity
            </td>
            <td>Two-way for some fields only</td>
            <td>Hourly, or on demand</td>
            <td>Individuals only; no back-dated activity</td>
          </tr>
          <tr>
            <td>Constant Contact</td>
            <td>CRM</td>
            <td>Built-in</td>
            <td>One group&apos;s members; email activity</td>
            <td>Members out, activity back</td>
            <td>About hourly</td>
            <td>Can create duplicate constituents</td>
          </tr>
          <tr>
            <td>DonorSearch</td>
            <td>CRM</td>
            <td>Built-in; paid add-ons available</td>
            <td>
              Generosity score; 13 wealth markers with the paid Batch Screen
            </td>
            <td>Into CRM</td>
            <td>New records within 24 hours, then every six months</td>
            <td>Free score covers individuals matched by name and US address</td>
          </tr>
          <tr>
            <td>TrueGivers (NCOA)</td>
            <td>CRM</td>
            <td>Built-in</td>
            <td>Address changes, deceased status</td>
            <td>Into CRM</td>
            <td>Nightly</td>
            <td>Individuals with US addresses only</td>
          </tr>
          <tr>
            <td>Bloomerang Fundraising</td>
            <td>Fundraising to CRM</td>
            <td>Built-in product connection</td>
            <td>
              Donations, events, peer-to-peer gifts, recurring schedules
            </td>
            <td>Into CRM only</td>
            <td>Manual, daily, hourly or every 15 minutes</td>
            <td>100 transactions per export by default; needs a default fund</td>
          </tr>
          <tr>
            <td>Bloomerang Volunteer</td>
            <td>Volunteer and CRM</td>
            <td>Built-in product connection</td>
            <td>Volunteer records and hours</td>
            <td>Hours into CRM only; see the note below on records</td>
            <td>Automatic or manual; interval not published</td>
            <td>Paid add-on; tied to one user&apos;s API key</td>
          </tr>
          <tr>
            <td>Daxko Operations</td>
            <td>CRM</td>
            <td>Vendor-built (Daxko)</td>
            <td>Transactions linked to member records</td>
            <td>CRM to Daxko</td>
            <td>Interval not published</td>
            <td>One-way; requested through Daxko with an API key</td>
          </tr>
          <tr>
            <td>Givebutter</td>
            <td>CRM</td>
            <td>Vendor-built (Givebutter)</td>
            <td>
              Donations, tickets, peer-to-peer credits, recurring gifts
            </td>
            <td>Into CRM</td>
            <td>Automatic after mapping; interval not published</td>
            <td>Unmapped campaigns and custom fields do not sync</td>
          </tr>
          <tr>
            <td>Fundraise Up</td>
            <td>CRM</td>
            <td>Vendor-built (Fundraise Up)</td>
            <td>
              Donations, recurring gifts, pledges, contact and consent details
            </td>
            <td>Into CRM</td>
            <td>Real time once switched on</td>
            <td>Both accounts must use the same currency</td>
          </tr>
          <tr>
            <td>Donorbox</td>
            <td>CRM</td>
            <td>Connector (Zapier)</td>
            <td>Donor and gift information; field list not confirmed</td>
            <td>Into CRM</td>
            <td>Depends on the Zap</td>
            <td>Needs Donorbox&apos;s paid Zapier add-on</td>
          </tr>
          <tr>
            <td>Eventbrite</td>
            <td>CRM</td>
            <td>Connector (Zapier template)</td>
            <td>
              Attendee, order amount, fund, campaign, appeal, note
            </td>
            <td>Into CRM</td>
            <td>Depends on the Zap</td>
            <td>Donation template skips free orders</td>
          </tr>
          <tr>
            <td>Google Sheets batch entry</td>
            <td>CRM</td>
            <td>Bloomerang add-on; staff-run</td>
            <td>Gifts, custom fields, soft credits</td>
            <td>Into CRM</td>
            <td>When staff submit a batch</td>
            <td>
              Will not load if a transaction custom field has over 500 active values
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Bloomerang&apos;s integrations page also names Dataro, Amilia and Verified
        First. It describes what they do but gives little detail about how data
        moves, so ask for the field list, direction and timing before you rely on
        them.
      </p>

      <h2 id="which-way-data-moves">Which way does the data move?</h2>
      <p>
        <em>
          Four connected systems, based on Bloomerang help documentation, December
          2026
        </em>
      </p>

      <table>
        <thead>
          <tr>
            <th>System</th>
            <th>Direction</th>
            <th>What moves</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bloomerang Fundraising (online giving, formerly Qgiv)</td>
            <td>One way into Bloomerang CRM</td>
            <td>
              Donations, events, peer-to-peer gifts, recurring schedules
            </td>
          </tr>
          <tr>
            <td>Mailchimp (email campaigns)</td>
            <td>Two-way for some fields only</td>
            <td>
              Name, address, phone to Mailchimp only; email, status, groups, interests
              both ways; email activity back to Bloomerang
            </td>
          </tr>
          <tr>
            <td>QuickBooks Online (accounting)</td>
            <td>Two separate one-way syncs</td>
            <td>
              Sync 1: gifts, payments, refunds to QuickBooks; Sync 2: matching sales
              receipts become donations
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>
          How data moves between Bloomerang CRM and three commonly connected systems.
        </em>
      </p>

      <h2 id="built-in-crm-integrations">Bloomerang CRM Integrations</h2>
      <p>
        The built-in Bloomerang CRM integrations do three different jobs. QuickBooks
        and Aplos send gifts to accounting. Mailchimp and Constant Contact share
        contacts with an email tool. DonorSearch and TrueGivers add information to
        existing records.
      </p>
      <p>
        That third group is easy to overlook because nobody has to move the data.
        Once switched on, TrueGivers uses National Change of Address (NCOA) data to
        update addresses and mark deceased constituents overnight, and Bloomerang says
        this processing is part of the standard CRM subscription. The free DonorSearch
        score depends on a name and US address matching a public record, so
        incomplete addresses mean fewer scores.
      </p>

      <h2 id="fundraising-and-volunteer-connections">
        Bloomerang Fundraising and Volunteer Connections
      </h2>
      <p>
        Bloomerang Fundraising sends data to the CRM, and nothing comes back. Correct
        a donor&apos;s address in the CRM and this connection will not update
        Fundraising. A default fund is required, because transactions will not
        transfer without one. Custom fields can transfer, but if the CRM field is a
        list, the incoming value must match an option exactly (capitalization aside)
        or the transaction does not export. Organizations that joined with both
        products on or after July 23, 2026 have this connection switched on already.
      </p>
      <p>
        Bloomerang Volunteer sends hours to the CRM, never the other way. Hours appear
        as a read-only interaction on the constituent&apos;s timeline. The position on
        volunteer records is less clear. One help article says constituents in the
        Bloomerang-created Volunteer group also sync to Volunteer, while another
        describes data moving only to the CRM and says imported CRM data does not
        reach Volunteer. Test one record in each direction before you decide where
        staff should edit volunteer details.
      </p>
      <p>
        Bloomerang Fundraising also has its own integration list, including Campaign
        Monitor, Emma, Klaviyo, Salesforce, Raiser&apos;s Edge and Virtuous. Those
        apply to Fundraising. Do not assume they connect to Bloomerang CRM.
      </p>

      <h2 id="are-integrations-two-way">Are Bloomerang Integrations Two-Way?</h2>
      <p>
        Mostly not. Most Bloomerang integrations move data in one direction. Mailchimp
        syncs some fields both ways, and QuickBooks Online uses two separate one-way
        syncs that do not pass the same transaction back and forth.
      </p>
      <p>
        Direction decides where your staff should make corrections. In a one-way
        sync, a change made in the receiving system either stays there unnoticed or
        gets overwritten. Write down the &ldquo;edit it here&rdquo; system for every
        connection and tell everyone who touches the data.
      </p>

      <h2 id="email-integrations">Bloomerang Email Integrations</h2>
      <p>
        Bloomerang CRM has two built-in email integrations, Mailchimp and Constant
        Contact. Neither help article mentions giving history or custom fields, so do
        not plan donor segments that depend on those reaching your email tool. For
        setup steps and a full comparison, read our guide to{' '}
        <a href="/blog/bloomerang-email-integrations">
          Bloomerang&apos;s Mailchimp and Constant Contact options
        </a>
        .
      </p>

      <h3 id="mailchimp-integration">Bloomerang Mailchimp Integration</h3>
      <p>
        Yes, Bloomerang CRM integrates with Mailchimp, and it syncs every hour.
        Bloomerang groups become Mailchimp tags, and email interests become Mailchimp
        groups. Email address, subscription status, groups and interests move both
        ways. Name, postal address and phone number go to Mailchimp only.
      </p>
      <p>
        Two details matter before the first sync. Mailchimp is treated as the correct
        source for email addresses that first time, so old addresses there can
        replace newer ones in Bloomerang. Also, the Donor Groups that Bloomerang
        manages automatically cannot be mapped; use groups you created.
      </p>

      <h3 id="constant-contact-integration">
        Bloomerang Constant Contact Integration
      </h3>
      <p>
        Yes, Bloomerang CRM integrates with Constant Contact by linking one Bloomerang
        group to one list. Members go out about once an hour, and sent, open, bounce
        and unsubscribe activity comes back to the constituent&apos;s timeline.
      </p>
      <p>
        Watch for duplicates. Anyone on the Constant Contact list who is not in the
        linked Bloomerang group is created as a new constituent, even if they already
        have a record. Add every existing constituent on that list to the group
        before you connect.
      </p>

      <h2 id="accounting-integrations">
        Bloomerang Accounting Integrations
      </h2>
      <p>
        For accounting, Bloomerang CRM connects directly to QuickBooks Online and
        Aplos, and exports files for QuickBooks Desktop. All of them carry
        transactions, not full donor profiles, and none replaces your monthly
        reconciliation.
      </p>

      <h3 id="quickbooks-integration">Bloomerang QuickBooks Integration</h3>
      <p>
        The QuickBooks Online connection is two separate one-way syncs. The first
        sends CRM gifts to QuickBooks as sales receipts, or as invoices and payments,
        on a schedule you choose. The second turns matching QuickBooks sales receipts
        into Bloomerang donations. A gift that starts in Bloomerang does not come back
        through the second route.
      </p>
      <p>
        Recent changes affect month-end. Since December 17, 2026, you can send gifts
        net of processing fees, although the option is off by default. A transaction
        that fails three times in a row is marked Needs Attention and is not retried,
        and the whole sync pauses if more than one scheduled run is missed.
      </p>
      <p>
        QuickBooks Desktop works differently: staff export an IIF file from Bloomerang
        and import it into QuickBooks by hand. Our separate guide explains{' '}
        <a href="/blog/bloomerang-quickbooks-integration">
          how the Bloomerang QuickBooks sync works
        </a>
        , including mapping rules and testing.
      </p>

      <h3 id="bloomerang-and-aplos">Bloomerang and Aplos</h3>
      <p>
        Aplos receives gifts one way, as they are entered, imported or submitted
        online. Individual names are not sent. Entries appear under generic
        contributor names such as &ldquo;Bloomerang Individual,&rdquo; so finance staff
        who need to see who gave must look in Bloomerang.
      </p>
      <p>
        Make corrections in Bloomerang too. Saving a linked gift there overwrites what
        was changed in Aplos. Gifts dated before you connected are not sent
        automatically; you send them one at a time or ask Bloomerang support about a
        data service. In-kind gifts are excluded.
      </p>

      <h3 id="sage-intacct-xero-netsuite">
        What About Sage Intacct, Xero and NetSuite?
      </h3>
      <p>
        We found no Bloomerang-built connection for Sage Intacct, Xero or NetSuite in
        the documentation we checked. What exists comes from third parties:
      </p>
      <ul>
        <li>
          <strong>Sage Intacct:</strong> DataBlend, a separate company, advertises a
          Bloomerang connection that posts gifts and fees to Sage Intacct. Zapier also
          has a pairing. Ask DataBlend for its field list, direction and cost.
        </li>
        <li>
          <strong>Xero and NetSuite:</strong> Zapier lists pairings with both,
          including NetSuite. A pairing shows that both apps have a Zapier connection.
          It does not show that your fund coding, refunds or pledges will arrive
          correctly.
        </li>
      </ul>
      <p>
        With any of these, ask your finance lead to define a correct entry for a
        restricted gift, a refund and a split gift. Test all three before going live.
      </p>

      <h2 id="fundraising-donation-integrations">
        Fundraising and Donation Platform Integrations
      </h2>
      <p>
        Donation platforms generally send gifts into Bloomerang CRM and take nothing
        back. The real differences are who maintains the connection, how campaigns map
        to your funds, and what happens to recurring gifts.
      </p>

      <h3 id="bloomerang-fundraising-integration">
        Bloomerang Fundraising
      </h3>
      <p>
        If you already use Bloomerang Fundraising, its own connection is the first
        route to check. It can run as often as every 15 minutes. If staff also enter
        checks, cash or matching gifts directly in the CRM, use the Exclude Offline
        &amp; Matching Donations option so those gifts do not arrive twice.
      </p>

      <h3 id="givebutter">Givebutter</h3>
      <p>
        Givebutter built and maintains its Bloomerang integration. Donations, tickets,
        peer-to-peer credits and recurring gifts go one way into Bloomerang. Each
        Givebutter campaign must be mapped to a Bloomerang fund, and an unmapped
        campaign sends nothing, which is an easy way to &ldquo;lose&rdquo; gifts after
        launching a new page.
      </p>
      <p>
        Custom fields and correspondence are not included. Past gifts need a separate
        historical sync for each campaign, and running one after staff have typed in
        the same gifts can create duplicates. Givebutter requires a version 1.0
        Bloomerang API key; a version 2.0 key will not work.
      </p>

      <h3 id="fundraise-up">Fundraise Up</h3>
      <p>
        Fundraise Up also maintains its own one-way connection, covering successful
        donations, recurring plans, pledges, supporter details and consent
        preferences. The sync starts paused so you can choose settings first, then
        runs in real time. You need administrator access on both sides and a default
        fund.
      </p>
      <p>
        Some recurring plans look different in Bloomerang. Daily plans arrive as
        one-time donations, and every-four-weeks plans become monthly. If the two
        accounts use different currencies, amounts are recorded incorrectly.
      </p>

      <h3 id="donorbox-and-others">Donorbox and Other Donation Tools</h3>
      <p>
        Donorbox connects through Zapier, not through a direct sync. Its page says
        donor and gift information is sent but does not publish a field list, so test
        fund, campaign and recurring details yourself.
      </p>
      <p>
        Payment processors are a separate question. Bloomerang CRM works with
        Bloomerang Payments, Stripe and Authorize.Net, though US customers who joined
        on or after February 10, 2026 must use Bloomerang Payments. Connecting Stripe
        as your processor lets Bloomerang forms take payments. Treat Stripe payments
        collected elsewhere as a separate import or Zapier task. PayPal and Venmo are
        available as an add-on for one-time gifts, but not in every account.
      </p>

      <h2 id="website-forms-event-integrations">
        Website Forms and Event Integrations
      </h2>
      <p>
        Bloomerang giving forms can sit on almost any website that accepts embedded
        code. Event tools usually need Zapier, and their registrations may not arrive
        as registrations.
      </p>

      <h3 id="embedding-giving-forms">
        Embedding Bloomerang Giving Forms on Your Website
      </h3>
      <p>
        You do not need a WordPress or Squarespace integration to take gifts on your
        site. Bloomerang CRM generates a code snippet for each giving form, and links
        to instructions for WordPress, Wix, Squarespace and Webflow. Gifts made
        through the form are added to the CRM automatically.
      </p>
      <p>
        The form connects to Bloomerang; the website builder does not. A Squarespace
        contact form, newsletter signup or shop order on the same page will not reach
        Bloomerang unless you build a separate route, usually with Zapier.
      </p>

      <h3 id="eventbrite-event-workflows">
        Eventbrite and Other Event Workflows
      </h3>
      <p>
        Eventbrite connects through Zapier templates. The order template finds or
        creates the constituent, then records a donation with the fund, campaign and
        appeal you choose. It filters out free orders, so guests with free tickets
        will not appear through that Zap.
      </p>
      <p>
        Separate templates record registrations and check-ins as interactions, not
        event registration records. If you report on attendance, decide first whether
        an interaction is enough. If you need registrations linked to the gift, look
        at the events tools in Bloomerang Fundraising.
      </p>
      <p>
        Think about ticket income too. The template records the gross order amount as
        a donation, but part of a ticket price may not be a charitable gift. Agree on
        the coding and receipting with your finance lead before you turn it on.
      </p>

      <h2 id="zapier-with-bloomerang">
        Using Zapier With Bloomerang: What Can You Automate?
      </h2>
      <p>
        Bloomerang has a Zapier app that can start a workflow when a constituent, gift,
        interaction or task is added in Bloomerang CRM, and can create or update
        supported records. Zapier is a separate service. Your team builds each
        workflow (a &ldquo;Zap&rdquo;) and has to monitor it.
      </p>
      <p>
        A trigger is the event that starts a Zap. An action is what happens next. These
        are the Bloomerang CRM triggers and actions listed when we checked:
      </p>

      <table>
        <thead>
          <tr>
            <th>Triggers (something happens in Bloomerang CRM)</th>
            <th>Actions (Zapier does something in Bloomerang CRM)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              New Constituent; Updated Constituent; New or Updated Constituent
            </td>
            <td>
              Create Constituent; Update Constituent; Find Constituent; Find or Create
              Constituent
            </td>
          </tr>
          <tr>
            <td>New Transaction; New Transaction Payment</td>
            <td>Create Donation (up to 10 line items)</td>
          </tr>
          <tr>
            <td>New Interaction; New Task</td>
            <td>
              Create Interaction; Create Task; Assign Relationship Manager
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Good uses are small and event-driven: create a follow-up task when a large
        gift arrives, log a form response as an interaction, or notify a colleague
        about a new constituent. Connections built with Zapier for Bloomerang are less
        suited to loading years of history or keeping accounting in balance.
      </p>
      <p>
        <strong>Limits to know before you build</strong>
      </p>
      <ul>
        <li>
          <strong>It is not instant.</strong> Zapier&apos;s Salesforce pairing page
          shows all seven Bloomerang triggers as polling, meaning Zapier checks for
          new data at intervals. The Free plan checks every 15 minutes.
        </li>
        <li>
          <strong>The Free plan is tight.</strong> It allows 100 tasks a month and
          Zaps with one trigger and one action. Finding a constituent and then
          creating a gift takes more steps, so expect to need a paid plan.
        </li>
        <li>
          <strong>Count every action.</strong> Bloomerang&apos;s help article says a
          completed Zap uses one task. Zapier says each action step counts separately.
          Budget using Zapier&apos;s explanation.
        </li>
        <li>
          <strong>Corrections do not follow.</strong> No update-donation or delete
          action is listed. A refund or edit in the other tool has to be made in
          Bloomerang by hand.
        </li>
      </ul>

      <h2 id="avoid-duplicate-donors">How to avoid creating duplicate donors</h2>
      <p>
        Always search before you create. Bloomerang recommends using Find Constituent
        before Create Constituent, so a returning donor&apos;s gift lands on their
        existing record. This reduces duplicates but does not remove the risk.
        &ldquo;Liz Brown&rdquo; with a new email address may still not match
        &ldquo;Elizabeth Brown,&rdquo; so review new constituents created by Zaps
        every week at first.
      </p>
      <p>
        Bloomerang Fundraising has its own Zapier connection. Its documented trigger
        is New Transaction, and Bloomerang recommends limiting each API key to a
        single form.
      </p>

      <h2 id="does-bloomerang-have-an-api">Does Bloomerang Have an API?</h2>
      <p>
        Yes. Bloomerang offers a REST API for server-to-server connections and
        Bloomerang.js for custom web forms. An API (application programming interface)
        is a way for one program to read or write data in another. You will need a
        developer to build the connection and to keep it running.
      </p>
      <p>
        Before you ask for a quote, make sure whoever is responsible understands these
        points:
      </p>
      <ul>
        <li>
          <strong>Access:</strong> an administrator creates a private key, or the
          connection uses OAuth, which grants access without sharing the key.
          Bloomerang recommends OAuth when a third party needs access.
        </li>
        <li>
          <strong>Key ownership:</strong> each key belongs to one administrator.
          Deactivate that person&apos;s account and their keys stop working, along
          with every tool that uses them.
        </li>
        <li>
          <strong>Public forms:</strong> the REST API must not be used in an online
          donation form, because that would expose the private key.
        </li>
        <li>
          <strong>Payments:</strong> the REST API records gifts but does not collect
          the money. Payment has to be processed first.
        </li>
        <li>
          <strong>Versions:</strong> Bloomerang marks version 1 as deprecated, meaning
          it no longer receives updates, yet some connections still rely on it. New
          work should use the current version.
        </li>
      </ul>
      <p>
        Some things are not confirmed. The public pages we checked do not state a
        rate limit, mention webhooks (automatic notifications when a record changes)
        or describe a test environment. Ask Bloomerang about all three, and have your
        developer check the current API reference for the exact records you need. API
        access does not mean every record or workflow can be synchronized.
      </p>

      <h2 id="what-data-syncs">What Data Do Bloomerang Integrations Actually Sync?</h2>
      <p>
        Bloomerang integrations sync different data depending on the tool. Donations
        are widely supported, while custom fields, recurring schedules and consent
        details vary. A field that moves in one integration may not move in another.
      </p>

      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Which connections handle it</th>
            <th>Direction</th>
            <th>Automatic or manual</th>
            <th>Watch for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Donor contact details</td>
            <td>Mailchimp; Fundraising; Fundraise Up; Givebutter</td>
            <td>
              Mostly out to Mailchimp (email both ways); into CRM from donation tools
            </td>
            <td>Automatic</td>
            <td>
              QuickBooks receives the donor name only as far as documented; Aplos gets
              no individual names
            </td>
          </tr>
          <tr>
            <td>Donations</td>
            <td>
              QuickBooks, Aplos, Fundraising, Givebutter, Fundraise Up, Zapier
            </td>
            <td>Out to accounting; into CRM from donation tools</td>
            <td>Automatic; manual for QuickBooks Desktop</td>
            <td>
              Giving history to Mailchimp or Constant Contact is not confirmed
            </td>
          </tr>
          <tr>
            <td>Recurring donations</td>
            <td>
              Fundraising, Givebutter, Fundraise Up; payments only to QuickBooks and
              Aplos
            </td>
            <td>Into CRM; payments out to accounting</td>
            <td>Automatic</td>
            <td>Recurring schedules never sync to QuickBooks</td>
          </tr>
          <tr>
            <td>Pledges</td>
            <td>Fundraise Up; QuickBooks Online as invoices</td>
            <td>Into CRM; out to QuickBooks</td>
            <td>Automatic</td>
            <td>Aplos receives pledge payments, not the pledge</td>
          </tr>
          <tr>
            <td>Funds, campaigns, appeals</td>
            <td>Accounting and donation tools</td>
            <td>Used as mapping in both directions</td>
            <td>Set up by staff</td>
            <td>Unmapped gifts may stop or fall into a default fund</td>
          </tr>
          <tr>
            <td>Groups and email interests</td>
            <td>Mailchimp; one group to Constant Contact</td>
            <td>Both ways with Mailchimp</td>
            <td>Automatic</td>
            <td>Bloomerang&apos;s automatic Donor Groups cannot be mapped</td>
          </tr>
          <tr>
            <td>Unsubscribes and consent</td>
            <td>Mailchimp; Constant Contact activity; Fundraise Up consent</td>
            <td>Both ways with Mailchimp; otherwise into CRM</td>
            <td>Automatic</td>
            <td>For Constant Contact, only unsubscribe activity is documented</td>
          </tr>
          <tr>
            <td>Email activity</td>
            <td>Mailchimp, Constant Contact</td>
            <td>Into CRM</td>
            <td>Automatic</td>
            <td>Mailchimp activity from before you connected is not included</td>
          </tr>
          <tr>
            <td>Refunds</td>
            <td>QuickBooks Online, Aplos</td>
            <td>Out to accounting</td>
            <td>Automatic or manual</td>
            <td>No Zapier action updates or deletes a donation</td>
          </tr>
          <tr>
            <td>Processing fees and payouts</td>
            <td>QuickBooks Online</td>
            <td>Out: net amount only</td>
            <td>Optional setting</td>
            <td>Fee amount, payout date and payout ID do not sync</td>
          </tr>
          <tr>
            <td>Volunteer details and hours</td>
            <td>Bloomerang Volunteer</td>
            <td>Hours into CRM only</td>
            <td>Automatic or manual</td>
            <td>Hours are read-only in the CRM</td>
          </tr>
          <tr>
            <td>Event attendance</td>
            <td>Fundraising events; Eventbrite through Zapier</td>
            <td>Into CRM</td>
            <td>Automatic or manual</td>
            <td>Eventbrite attendance becomes an interaction</td>
          </tr>
          <tr>
            <td>Custom fields</td>
            <td>Fundraising; Google Sheets batch entry</td>
            <td>Into CRM</td>
            <td>Automatic; staff-run for Sheets</td>
            <td>
              Not included with Givebutter; not confirmed for Mailchimp or Constant
              Contact
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Read marketing phrases such as &ldquo;syncs your donor data&rdquo; with this
        table in mind. The connection&apos;s help article should name the fields. If
        it does not, treat the field as unconfirmed until you have tested it.
      </p>

      <h2 id="which-method-should-you-use">
        Built-In Integration, Connector, API or Manual Import: Which Should You Use?
      </h2>
      <p>
        Start with a built-in or vendor-built connection if it carries the fields you
        need. Use Zapier for simple, event-driven tasks. Use a file import for
        occasional updates. Consider a custom build only when those routes fail a real
        requirement.
      </p>

      <table>
        <thead>
          <tr>
            <th>Method</th>
            <th>Best for</th>
            <th>Advantages</th>
            <th>Limitations</th>
            <th>Maintenance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Built-in</td>
            <td>Common email and accounting tools</td>
            <td>Documented by Bloomerang; no extra connector</td>
            <td>Fixed fields; often one-way</td>
            <td>Bloomerang maintains the connection; you maintain mappings</td>
          </tr>
          <tr>
            <td>Vendor-built</td>
            <td>A donation or membership platform you already use</td>
            <td>Designed around that tool&apos;s data</td>
            <td>
              Bloomerang may not be able to fix it; may need an older API key
            </td>
            <td>The other vendor, plus your mappings</td>
          </tr>
          <tr>
            <td>Connector (Zapier)</td>
            <td>One record at a time, moderate volume</td>
            <td>No code; many apps</td>
            <td>Subscription cost, polling delay, duplicates if badly built</td>
            <td>Your team</td>
          </tr>
          <tr>
            <td>API/custom</td>
            <td>High volume, complex rules, unusual systems</td>
            <td>Built around your exact needs</td>
            <td>Developer cost, security duties, updates</td>
            <td>Your developer, for as long as you use it</td>
          </tr>
          <tr>
            <td>Manual import or export</td>
            <td>One-off loads and infrequent updates</td>
            <td>No connector; staff review the data first</td>
            <td>File limits; excluded record types; hard to undo</td>
            <td>Your staff, every time</td>
          </tr>
        </tbody>
      </table>

      <p>
        More automation is not always better. A small nonprofit with clean records and
        one person watching the sync may need only a single built-in connection. For a
        tool that produces 20 records a month, a reviewed file can be safer than a Zap
        nobody checks.
      </p>

      <h2 id="when-no-direct-integration">
        What to Do When There Is No Direct Bloomerang Integration
      </h2>
      <p>
        Work through four options in order: the other vendor&apos;s own connection, a
        connector such as Zapier, a scheduled import, and finally a custom build. Stop
        at the first one that carries the fields you need reliably.
      </p>
      <ol>
        <li>
          <strong>Check the other vendor first.</strong> Search its help center for
          &ldquo;Bloomerang.&rdquo; Givebutter and Fundraise Up both publish clear
          documentation. Ask which Bloomerang product it supports, which fields move
          and who fixes a failure.
        </li>
        <li>
          <strong>Check whether a connector supports the workflow.</strong> Finding
          both apps on Zapier is not enough. Confirm that the exact trigger, action
          and fields you need are listed, then test with sample records.
        </li>
        <li>
          <strong>Consider a scheduled import or export.</strong> If the data is used
          weekly or monthly, a file may be all you need. Name one person to do it and
          keep each file.
        </li>
        <li>
          <strong>Assess a custom API connection.</strong> Do this only if the volume
          or rules justify it and you have a budget for maintenance.
        </li>
      </ol>

      <table>
        <thead>
          <tr>
            <th>Tool</th>
            <th>What we could verify</th>
            <th>Route to investigate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Salesforce</td>
            <td>
              Bloomerang Fundraising exports one way to Salesforce. For Bloomerang
              CRM, we found a Zapier pairing only
            </td>
            <td>
              Fundraising: the documented export. CRM: Zapier, or a custom connection
            </td>
          </tr>
          <tr>
            <td>HubSpot</td>
            <td>A Zapier pairing only; no ready-made template listed</td>
            <td>Zapier, or a custom connection for more complex rules</td>
          </tr>
          <tr>
            <td>Sage Intacct</td>
            <td>DataBlend, a third-party connection, and a Zapier pairing</td>
            <td>Third-party connector; confirm fields with the vendor</td>
          </tr>
          <tr>
            <td>Square</td>
            <td>A Zapier pairing only</td>
            <td>Zapier, or a manual import for low volumes</td>
          </tr>
        </tbody>
      </table>

      <p>
        We checked listings and documentation for these routes and did not test them
        in a live account. For a Bloomerang HubSpot integration in particular, decide
        which system owns contact details before anything is switched on, because both
        are designed to hold them.
      </p>

      <h2 id="manual-import-workaround">
        When a manual import is the right workaround
      </h2>
      <p>
        A Bloomerang data import suits one-off loads and occasional updates of
        constituents, one-time gifts and interactions. Each CSV file can hold up to
        10,000 rows and 2 MB. You cannot import pledges, recurring donations, split
        donations, tasks or refunds this way; those are entered by hand.
      </p>
      <p>
        Bloomerang matches an imported row to an existing constituent by account
        number, or by name plus an email address, street address or the last seven
        digits of a phone number. It recommends testing the first five rows, and warns
        that imports are largely irreversible. Our{' '}
        <a href="/blog/bloomerang-data-conversion">data conversion guide</a> covers
        preparing Bloomerang data for import.
      </p>

      <h2 id="common-integration-problems">
        Common Bloomerang Integration Problems and How to Fix Them
      </h2>
      <p>
        Most integration problems trace back to unclear ownership, incomplete mapping
        or two routes carrying the same data. The risks below apply to connected
        systems generally. They are not a list of Bloomerang software faults.
      </p>
      <p>
        <strong>Avoid the double connection.</strong> Do not connect QuickBooks or
        Mailchimp to both Bloomerang CRM and Bloomerang Fundraising. Bloomerang says
        that doing so will create duplicate data. If you use both products, its advice
        is to use the CRM&apos;s connection.
      </p>
    </>
  );
}