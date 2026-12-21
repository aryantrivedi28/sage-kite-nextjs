/**
 * Article body for /blog/bloomerang-quickbooks-integration. Kept in its own
 * file because it is long; post.tsx points `content` at it.
 */
export default function BloomerangQuickBooksIntegrationArticle() {
  return (
    <>
      <p>
        Yes, Bloomerang integrates with QuickBooks, and no third-party connector is
        needed for the documented workflows. What you actually get depends on two
        things: which Bloomerang product you use (Bloomerang CRM or Bloomerang
        Fundraising, formerly Qgiv) and which edition of QuickBooks your finance team
        runs (QuickBooks Online or QuickBooks Desktop).
      </p>
      <p>There are four combinations to tell apart:</p>
      <ul>
        <li>
          <strong>Bloomerang CRM to QuickBooks Online:</strong> a built-in, one-way
          sync that sends gifts into your books.
        </li>
        <li>
          <strong>QuickBooks Online to Bloomerang CRM:</strong> a separate, one-way
          sync that turns QuickBooks sales receipts into Bloomerang donations.
        </li>
        <li>
          <strong>Bloomerang CRM to QuickBooks Desktop:</strong> a manual IIF file
          export, not a live sync.
        </li>
        <li>
          <strong>Bloomerang Fundraising to QuickBooks Online:</strong> a separate
          one-way export with its own settings.
        </li>
      </ul>
      <p>
        This guide explains what each one moves, how to configure the Bloomerang
        QuickBooks integration without sending gifts to the wrong accounts, and how
        to test and troubleshoot the sync before your bookkeeper relies on it.
      </p>

      <h2 id="does-bloomerang-integrate-with-quickbooks">
        Does Bloomerang integrate with QuickBooks?
      </h2>
      <p>
        Yes. Bloomerang has its own built-in QuickBooks connection, and
        Bloomerang&apos;s help documentation covers QuickBooks Online and QuickBooks
        Desktop. You don&apos;t need Zapier, Make or another connector for the
        workflows described in this guide. Those tools exist, but they are separate
        products, not Bloomerang&apos;s integration. (Bloomerang&apos;s built-in
        connections go beyond accounting too; our guide to{' '}
        <a href="/blog/bloomerang-email-integrations">
          Bloomerang&apos;s email integrations
        </a>{' '}
        covers Mailchimp and Constant Contact.)
      </p>
      <p>A few limits apply from the start:</p>
      <ul>
        <li>
          <strong>QuickBooks Online Canada is not supported.</strong> Bloomerang
          states that it does not integrate with the Canadian edition of QuickBooks
          Online.
        </li>
        <li>
          <strong>QuickBooks Desktop works through a manual export.</strong>{' '}
          Bloomerang CRM creates an IIF file that you import into Desktop. There is
          no scheduled or automatic sync for Desktop.
        </li>
        <li>
          <strong>Plan inclusion and cost are not published.</strong>{' '}
          Bloomerang&apos;s pricing page does not say which plans include the
          QuickBooks integration or whether it costs extra. Confirm availability for
          your account with Bloomerang before you plan around it.
        </li>
      </ul>

      <h2 id="which-combination">Which Bloomerang and QuickBooks combination do you have?</h2>
      <p>
        Start here, because the settings, sync timing and limits differ for each
        workflow.
      </p>

      <table>
        <thead>
          <tr>
            <th>Workflow</th>
            <th>Direction</th>
            <th>Method</th>
            <th>Mainly used for</th>
            <th>Key limitations</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bloomerang CRM to QuickBooks Online</td>
            <td>Bloomerang to QuickBooks (Bloomerang is the system of record)</td>
            <td>Built-in sync, automatic or manual</td>
            <td>
              Sending donations, pledge payments, refunds and (with the add-on)
              membership payments into the books
            </td>
            <td>
              Payout and fee details don&apos;t sync as separate fields; recurring
              schedules don&apos;t sync; QuickBooks Online Canada unsupported
            </td>
          </tr>
          <tr>
            <td>QuickBooks Online to Bloomerang CRM</td>
            <td>QuickBooks to Bloomerang (QuickBooks is the system of record)</td>
            <td>Built-in sync, runs automatically once enabled</td>
            <td>
              Recording gifts that arrive through the finance team (for example,
              checks entered as sales receipts) as Bloomerang donations
            </td>
            <td>
              Single-line sales receipts only; no refunds, pledges, recurring or
              membership payments
            </td>
          </tr>
          <tr>
            <td>Bloomerang CRM to QuickBooks Desktop</td>
            <td>Bloomerang to QuickBooks</td>
            <td>Manual IIF file export and import</td>
            <td>Organizations still on QuickBooks Desktop</td>
            <td>No automatic sync; editing the file can stop it importing</td>
          </tr>
          <tr>
            <td>Bloomerang Fundraising to QuickBooks Online</td>
            <td>Bloomerang Fundraising to QuickBooks</td>
            <td>Built-in export, manual or scheduled</td>
            <td>
              Sending online fundraising transactions from Bloomerang Fundraising to
              QuickBooks
            </td>
            <td>
              Separate settings from the CRM; unverified offline transactions
              don&apos;t export
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        The two Bloomerang CRM sync directions are separate one-way integrations. You
        can enable one or both. When both are on, they work side by side, but a
        transaction never travels back through the opposite integration. A gift
        entered in Bloomerang and synced to QuickBooks as a sales receipt does not
        sync back into Bloomerang, because Bloomerang is its system of record.
      </p>
      <p>
        Bloomerang CRM and Bloomerang Fundraising have separate QuickBooks
        integrations. They use different settings, frequencies and terminology.
        Bloomerang warns against connecting QuickBooks through both Bloomerang CRM
        and Bloomerang Fundraising, because doing so creates duplicate data. If your
        organization uses both products, decide with your bookkeeper which one will
        send transactions to QuickBooks before connecting anything.
      </p>
      <p>
        Most nonprofits that keep donor records in Bloomerang CRM and use QuickBooks
        Online will start with the first workflow. The rest of this guide focuses on
        it, then covers the other three.
      </p>

      <h2 id="what-syncs-bloomerang-crm-to-quickbooks-online">
        What syncs between Bloomerang CRM and QuickBooks Online?
      </h2>
      <p>
        Bloomerang CRM sends gift transactions to QuickBooks Online as Sales Receipts
        or as Invoices and Payments, depending on your settings and mapping rules.
        The name, date, payment method and transaction details sync, and transaction
        notes go to the QuickBooks Memo field. Full donor records do not sync.
      </p>

      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Syncs?</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>One-time donations</td>
            <td>Yes</td>
            <td>
              As Sales Receipts or Invoices and Payments; must be dated on or after
              the Sync Start Date
            </td>
          </tr>
          <tr>
            <td>Name, date, payment method, transaction details</td>
            <td>Yes</td>
            <td>Transaction notes go to the QuickBooks Memo field</td>
          </tr>
          <tr>
            <td>Donor as a QuickBooks Customer</td>
            <td>Name only</td>
            <td>
              Name format must match the QuickBooks Display Name; other donor fields
              are not documented as syncing
            </td>
          </tr>
          <tr>
            <td>Fund, campaign, appeal, type, method</td>
            <td>Used for mapping</td>
            <td>
              They decide which Service Item, Class and Deposit To account a gift
              uses; they are not sent as separate fields
            </td>
          </tr>
          <tr>
            <td>Location</td>
            <td>Optional</td>
            <td>Only if you turn on location mapping</td>
          </tr>
          <tr>
            <td>Processing fees</td>
            <td>Optional</td>
            <td>
              Full gift by default; net-of-fees option applies only to transactions
              synced after you save it
            </td>
          </tr>
          <tr>
            <td>Refunds</td>
            <td>Yes</td>
            <td>Offset the amount the original gift synced at</td>
          </tr>
          <tr>
            <td>Pledge write-offs</td>
            <td>Yes</td>
            <td>Immediately or manually, depending on your setting</td>
          </tr>
          <tr>
            <td>Pledges</td>
            <td>Yes, as Invoices and Payments</td>
            <td>Cannot sync as Sales Receipts</td>
          </tr>
          <tr>
            <td>Recurring donation payments</td>
            <td>Yes</td>
            <td>Each payment syncs individually</td>
          </tr>
          <tr>
            <td>Recurring donation schedules</td>
            <td>No</td>
            <td>Never sync</td>
          </tr>
          <tr>
            <td>Membership payments</td>
            <td>Yes, with the add-on</td>
            <td>
              Requires the membership management add-on and a mapping rule for each
              level
            </td>
          </tr>
          <tr>
            <td>In-kind donations</td>
            <td>Amount only</td>
            <td>Fair Market Value does not sync</td>
          </tr>
          <tr>
            <td>$0 transactions</td>
            <td>No</td>
            <td>Automatically set to Do Not Sync</td>
          </tr>
          <tr>
            <td>Payout Date, Payout Id, Fee Amount</td>
            <td>No</td>
            <td>Reconcile with a Bloomerang transaction report instead</td>
          </tr>
          <tr>
            <td>Historical gifts</td>
            <td>Yes, by date</td>
            <td>The Sync Start Date can be in the past</td>
          </tr>
          <tr>
            <td>Batch or grouped deposits</td>
            <td>Not documented</td>
            <td>
              Bloomerang&apos;s articles don&apos;t describe deposit grouping for the
              QuickBooks Online sync
            </td>
          </tr>
        </tbody>
      </table>

      <h3 id="donations-refunds-pledges">Donations, refunds and pledges</h3>
      <p>
        Each donation becomes either a Sales Receipt or an Invoice and Payment in
        QuickBooks Online. You choose the transaction type in Sync Settings: Invoices
        and Payments, Sales Receipts, or a customized mix. Your mapping rules then
        decide which Service Item, Class and Deposit To account each gift uses.
      </p>
      <p>
        Refunds sync at the same amount as the original gift synced at. If the gift
        synced at its full amount, the refund offsets the full amount; if it synced
        net of fees, the refund offsets the net amount. You can set refunds, and
        pledge write-offs, to sync immediately or manually.
      </p>
      <p>
        Pledges behave differently. Because QuickBooks can&apos;t represent a pledge
        as a sales receipt, pledges sync only as Invoices and Payments. Two details
        matter to bookkeepers:
      </p>
      <ul>
        <li>Pledge payments applied to an invoice always sync at the full amount.</li>
        <li>
          A payment keeps the amount it first synced at, even if you change the fee
          setting later.
        </li>
      </ul>
      <p>
        If you choose Sales Receipts only, new pledges are automatically marked Do
        Not Sync.
      </p>

      <h3 id="donor-names-duplicate-customers">
        Donor names and duplicate customers
      </h3>
      <p>
        Bloomerang CRM creates or matches a QuickBooks Customer using the
        donor&apos;s name. You choose one of three name formats in Sync Settings:
        &ldquo;Last, First&rdquo;, &ldquo;Last First&rdquo; or &ldquo;First
        Last&rdquo;. The format must match how Display Names are set up in your
        QuickBooks company, and Bloomerang&apos;s setup article adds that the
        donor&apos;s primary email should match the first email on the QuickBooks
        customer. If the formats don&apos;t line up, QuickBooks ends up with a second
        customer for the same donor.
      </p>
      <p>
        This is not a full contact sync. Bloomerang&apos;s documentation confirms
        that the donor name is used for the QuickBooks Customer. It does not document
        addresses, phone numbers or other constituent fields being copied into
        QuickBooks. If your QuickBooks customer list is already messy, tidy it before
        the first sync. Our guide to{' '}
        <a href="/blog/bloomerang-data-conversion">
          cleaning up data before conversion
        </a>{' '}
        covers the same duplicate-record thinking on the Bloomerang side.
      </p>

      <h3 id="processing-fees-payouts">Processing fees and payouts</h3>
      <p>
        By default, Bloomerang CRM syncs the full gift amount. A setting lets you
        sync the amount net of processing fees instead, so a $100 gift with a $3 fee
        syncs as $97. For split gifts, the fee is divided across funds in proportion
        to each fund&apos;s share.
      </p>
      <p>Three points catch finance teams out:</p>
      <ul>
        <li>
          <strong>The net setting is not retroactive.</strong> It applies only to
          transactions synced after you save it. Earlier transactions keep the full
          amount.
        </li>
        <li>
          <strong>Bloomerang keeps the full amount.</strong> Bloomerang CRM records,
          donor receipts and reports still show the full gift, whatever you send to
          QuickBooks.
        </li>
        <li>
          <strong>Payout details don&apos;t sync.</strong> If you use Bloomerang
          Payments, the Payout Date, Payout Id and Fee Amount are not sent to
          QuickBooks as separate fields.
        </li>
      </ul>
      <p>
        That last point is why the integration alone won&apos;t match your bank
        deposits line by line. A payout usually bundles several gifts minus their
        fees, while QuickBooks receives individual transactions. Your bookkeeper will
        need a separate reconciliation step, which Bloomerang supports through a
        transaction report grouped by payout. The steps are in the testing section
        below. Whether you record gross gifts with a separate fee expense or net
        amounts is an accounting decision to agree with your accountant or bookkeeper.
      </p>

      <h3 id="recurring-membership">
        Recurring donations and membership payments
      </h3>
      <p>
        Each recurring donation payment syncs as its own transaction. The recurring
        schedule itself, meaning the commitment, frequency and future amounts, never
        syncs. QuickBooks only sees payments as they happen. For how Bloomerang
        records the schedule on its side, see{' '}
        <a href="/blog/can-bloomerang-track-recurring-donations">
          how Bloomerang tracks recurring gifts
        </a>
        .
      </p>
      <p>
        Membership payments sync only if your Bloomerang subscription includes the
        membership management add-on. Each membership level needs its own mapping
        rule, set under Manage Sync → Mapping → Membership Mapping, with a Deposit To
        account and optional Service Item, Class and Location. When you add a new
        membership level later, add a rule for it too. Membership payments appear in
        QuickBooks Online as sales receipts.
      </p>

      <h2 id="what-does-not-sync">What does not sync?</h2>
      <p>
        Bloomerang&apos;s documentation says these do not sync from Bloomerang CRM
        to QuickBooks Online:
      </p>
      <ul>
        <li>Recurring donation schedules.</li>
        <li>$0 transactions.</li>
        <li>Payout Date, Payout Id and Fee Amount as separate fields.</li>
        <li>
          Fair Market Value on in-kind donations (the Amount does sync).
        </li>
        <li>
          Transactions whose number matches an existing QuickBooks document number of
          the same type.
        </li>
      </ul>
      <p>
        Separately, some things are not documented either way. Bloomerang&apos;s
        articles do not confirm that donor addresses or other contact fields sync, do
        not describe batch deposit grouping for QuickBooks Online, and do not mention
        grants as a distinct transaction type. Treat these as unconfirmed rather than
        assuming they work.
      </p>

      <h2 id="quickbooks-to-bloomerang">
        Can QuickBooks Online send donations into Bloomerang?
      </h2>
      <p>
        Yes. A separate QuickBooks Online to Bloomerang CRM integration turns
        QuickBooks sales receipts into Bloomerang donations. Some community answers
        say QuickBooks can&apos;t send data into Bloomerang, but Bloomerang documents
        this inbound sync. It is still one-way, not a full two-way sync.
      </p>
      <p>Here is how it works:</p>
      <ul>
        <li>
          <strong>Only single-line sales receipts sync.</strong> Multi-line receipts
          and refunds do not.
        </li>
        <li>
          <strong>Only selected fundraising income accounts are monitored.</strong>{' '}
          You choose which QuickBooks income accounts count as fundraising.
        </li>
        <li>
          <strong>Mapping rules decide the coding.</strong> Each rule matches service
          items (a specific set or All Service Items), with optional Class and
          Location filters, and assigns a Bloomerang Fund (required) plus an optional
          Campaign and Appeal. A receipt that matches no rule does not sync.
        </li>
        <li>
          <strong>QuickBooks customers become constituents.</strong> Bloomerang
          creates a new constituent for each synced donation unless one already
          exists. Bloomerang doesn&apos;t document exactly how it decides that a
          constituent already exists. If a QuickBooks customer has no first or last
          name, Bloomerang creates an Organization constituent using the Display Name.
        </li>
        <li>
          <strong>QuickBooks is the system of record.</strong> Some donation fields
          are locked in Bloomerang, so corrections are made in QuickBooks.
        </li>
        <li>
          <strong>Receipts always arrive as single donations.</strong> They never
          become pledges, pledge payments, recurring donation payments or membership
          payments.
        </li>
      </ul>
      <p>
        This direction suits organizations where some gifts, such as mailed checks,
        are first entered by the finance team. If you already code funds, campaigns
        and appeals carefully in Bloomerang, it helps to{' '}
        <a href="/blog/bloomerang-funds-campaigns-appeals">
          plan your funds, campaigns and appeals
        </a>{' '}
        so the inbound rules use the same structure.
      </p>

      <h2 id="timing-holds-statuses">
        How the Bloomerang and QuickBooks sync works: timing, holds and statuses
      </h2>
      <p>
        Each workflow runs on a different schedule. The Bloomerang CRM outbound sync
        is configurable, the inbound sync runs continuously, and Bloomerang
        Fundraising uses its own export schedule.
      </p>

      <table>
        <thead>
          <tr>
            <th></th>
            <th>Bloomerang CRM to QuickBooks Online</th>
            <th>QuickBooks Online to Bloomerang CRM</th>
            <th>Bloomerang Fundraising to QuickBooks Online</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sync type</td>
            <td>
              Automatic Sync (recommended by Bloomerang) or Manual Sync; Sync Now is
              always available
            </td>
            <td>Automatic once enabled</td>
            <td>Manual or scheduled export</td>
          </tr>
          <tr>
            <td>Frequency</td>
            <td>Daily, Weekly, Monthly or Once</td>
            <td>
              Not stated; Bloomerang says it actively monitors QuickBooks for changes
            </td>
            <td>
              Manual, Every 15 Minutes, Hourly or Daily (Daily runs at a time you
              choose in Eastern Time)
            </td>
          </tr>
          <tr>
            <td>Hold on new transactions</td>
            <td>24 Hour Hold by default, or Allow Immediate Syncing</td>
            <td>None documented</td>
            <td>None documented</td>
          </tr>
        </tbody>
      </table>

      <p>
        <strong>Bloomerang CRM to QuickBooks Online.</strong> New transactions wait 24
        hours by default, giving staff time to correct a gift before it reaches
        QuickBooks. You can switch the New Transaction Sync Hold to Allow Immediate
        Syncing. Automatic syncs use your organization&apos;s time zone in Bloomerang
        CRM.
      </p>
      <p>
        <strong>QuickBooks Online to Bloomerang CRM.</strong> Once enabled, Bloomerang
        monitors your QuickBooks account for new and updated sales receipts.
        Bloomerang does not publish a sync interval.
      </p>
      <p>
        <strong>Bloomerang Fundraising.</strong> Exports run manually or on a
        schedule. Hourly exports are scheduled for 15 minutes past the hour, but
        Bloomerang notes they aren&apos;t guaranteed to run at exactly that time.
      </p>

      <h3 id="sync-statuses">Sync statuses</h3>
      <p>Every Bloomerang CRM transaction carries a QuickBooks status:</p>
      <ul>
        <li>
          <strong>To Be Synced:</strong> waiting to sync. Reasons include no sync
          having run yet, the sync being paused, the 24-hour hold, a date before the
          Sync Start Date, or a duplicate QuickBooks document number.
        </li>
        <li>
          <strong>Sync in Progress:</strong> being sent now. It can&apos;t be edited
          or unlocked.
        </li>
        <li>
          <strong>Synced:</strong> in QuickBooks. It is locked in Bloomerang.
        </li>
        <li>
          <strong>Do Not Sync:</strong> excluded by a mapping rule, by an admin or
          automatically (for example, $0 transactions or pledges dated before the
          Sync Start Date).
        </li>
        <li>
          <strong>Needs Attention:</strong> failed three consecutive sync attempts.
          Bloomerang stops retrying it.
        </li>
      </ul>
      <p>
        Temporary errors don&apos;t count toward the three failures, and a successful
        sync clears earlier failures. While transactions still need attention,
        Bloomerang emails admins a summary every Sunday. You can view the Synced, Do
        Not Sync and Needs Attention reports under Manage Sync → Sync Reports.
      </p>
      <p>
        The inbound QuickBooks Online to Bloomerang CRM integration shows a different
        set of statuses on the Integrations page: Sync Active, Sync Paused or
        Connection Error. A Connection Error means an unexpected connection problem
        occurred; Bloomerang keeps monitoring as long as QuickBooks Online keeps
        sending data.
      </p>

      <h3 id="automatic-pauses">Automatic pauses</h3>
      <p>
        If Automatic Sync is set to Daily, Weekly or Monthly and more than one
        scheduled sync is missed, Bloomerang pauses the sync. This protects against
        duplicates, because someone may have entered the waiting gifts in QuickBooks
        by hand in the meantime. Before resuming, review the waiting transactions,
        mark any that already exist in QuickBooks as Do Not Sync, and then run the
        sync.
      </p>

      <h2 id="what-to-prepare">
        What to prepare before you connect Bloomerang to QuickBooks
      </h2>
      <p>
        Most sync problems are decided before the first sync runs. Work through this
        checklist with both your development and finance teams.
      </p>
      <ol>
        <li>
          <strong>Agree on the account map with your bookkeeper or accountant.</strong>{' '}
          Decide which Service Items, Classes and Deposit To accounts each type of
          gift should use. This is an accounting decision, not just a software
          setting.
        </li>
        <li>
          <strong>Review your Funds, Campaigns and Appeals.</strong> Mapping rules
          match on these values, so inconsistent or duplicate funds lead to
          inconsistent postings.
        </li>
        <li>
          <strong>Check QuickBooks Display Name formats.</strong> Pick the Bloomerang
          name format that matches how customers already appear in QuickBooks.
        </li>
        <li>
          <strong>Decide gross or net.</strong> Choose whether gifts sync at the full
          amount or net of processing fees, knowing the setting isn&apos;t
          retroactive.
        </li>
        <li>
          <strong>Choose a Sync Start Date.</strong> Only transactions dated on or
          after it sync. A past date pulls in historical gifts, so agree on it before
          you save.
        </li>
        <li>
          <strong>Decide whether you need location mapping.</strong> Only turn it on
          if your QuickBooks company actually tracks Locations.
        </li>
        <li>
          <strong>Check Class tracking.</strong> Class tracking is available on
          QuickBooks Online Plus and Advanced, and must be turned on in QuickBooks
          (Settings → Account and settings → Advanced → Categories → Track classes)
          before Bloomerang can map to Classes.
        </li>
      </ol>
      <p>
        If you are still setting Bloomerang up, our{' '}
        <a href="/blog/bloomerang-setup-guide-small-nonprofits">
          Bloomerang setup guide
        </a>{' '}
        covers the groundwork that the integration depends on.
      </p>

      <h2 id="how-to-connect-bloomerang-crm">
        How to connect Bloomerang CRM to QuickBooks Online
      </h2>
      <p>
        These steps follow Bloomerang&apos;s setup documentation for the Bloomerang CRM
        to QuickBooks Online sync. Interface labels can change, so check them against
        the current help article as you go.
      </p>
      <ol>
        <li>
          Connect Bloomerang CRM to your QuickBooks Online company. The integration
          connects to an existing QuickBooks Online company, so set that up first.
        </li>
        <li>
          Open the setup wizard. Go to Settings → Integrations → Integrated Partners →
          Settings.
        </li>
        <li>Select Configure in the Bloomerang CRM to QuickBooks section.</li>
        <li>
          Configure Sync Settings. The next five steps are all part of this screen.
        </li>
        <li>
          Choose the transaction type: Invoices and Payments, Sales Receipts, or a
          customized setup. Remember that pledges need Invoices and Payments.
        </li>
        <li>
          Choose how processing fees are treated: full gift amount (default) or net
          of fees.
        </li>
        <li>
          Choose whether you need location mapping. Selecting &ldquo;Yes, I need
          location mapping&rdquo; adds a Location option to your mapping rules.
        </li>
        <li>
          Set pledge write-offs and refunds to sync immediately or manually.
        </li>
        <li>
          Select the constituent name format that matches your QuickBooks Display
          Names.
        </li>
        <li>
          Configure Mapping Rules. Add custom rules for the gifts that need specific
          accounts (see the next section).
        </li>
        <li>
          Complete the Default Mapping. Choose a Deposit To asset account, which is
          required, plus an optional Service Item and Class.
        </li>
        <li>
          Set the Sync Start Date. Choose the date, day and time from which
          transactions should sync. Past dates are allowed.
        </li>
        <li>
          Choose Automatically Sync or Sync. You can still run a manual sync at any
          time.
        </li>
      </ol>
      <p>
        To change the sync type, frequency, Sync Start Date or New Transaction Sync
        Hold later, go to Settings → Integrations → Integrated Partners → Settings →
        Bloomerang CRM to QuickBooks → Configure → Settings.
      </p>
      <p>
        Bloomerang&apos;s articles don&apos;t document which Bloomerang or QuickBooks
        user roles are required to connect the integration. If the connection fails,
        check with Bloomerang support rather than assuming a permission problem.
      </p>

      <h2 id="building-mapping-rules">
        Building mapping rules that put gifts in the right accounts
      </h2>
      <p>
        Mapping rules tell Bloomerang where each gift should land in QuickBooks. Each
        custom rule matches one or more Funds, Campaigns, Appeals, Types or Methods,
        and sends matching gifts to a Service Item, Class (and Location, if enabled)
        and a required Deposit To asset account.
      </p>
      <p>Four rules of thumb:</p>
      <ul>
        <li>
          <strong>First match wins.</strong> Rules apply from top to bottom, and a
          transaction uses the first rule whose criteria it meets in full. Use the up
          and down arrows to put specific rules above broad ones.
        </li>
        <li>
          <strong>Default Mapping catches everything else.</strong> Any gift that
          matches no custom rule uses the Default Mapping, which needs a valid Deposit
          To asset account. If everything should go to one account, you can skip
          custom rules and use Default Mapping alone.
        </li>
        <li>
          <strong>Do Not Sync is a deliberate choice.</strong> Use it for categories
          that should never reach QuickBooks.
        </li>
        <li>
          <strong>Rule changes don&apos;t rewrite history.</strong> Changing mapping
          rules does not move pledges that have already synced to an invoice.
        </li>
      </ul>
      <p>
        <strong>Illustrative example (not a client configuration):</strong> A food
        bank wants restricted capital campaign gifts in a separate class, event
        revenue under its own service item, and everything else in general donations.
      </p>

      <table>
        <thead>
          <tr>
            <th>Order</th>
            <th>Matches</th>
            <th>Service Item</th>
            <th>Class</th>
            <th>Deposit To</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Fund: Building Fund</td>
            <td>Capital Campaign Gifts</td>
            <td>Restricted</td>
            <td>Undeposited Funds</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Campaign: Spring Gala</td>
            <td>Event Revenue</td>
            <td>Unrestricted</td>
            <td>Undeposited Funds</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Type: In Kind</td>
            <td>(Do Not Sync)</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td>Default</td>
            <td>Everything else</td>
            <td>General Donations</td>
            <td>Unrestricted</td>
            <td>Undeposited Funds</td>
          </tr>
        </tbody>
      </table>

      <p>
        A gift to the Building Fund made at the Spring Gala matches rule 1 first, so
        it posts as a capital campaign gift. If the food bank wanted gala gifts to
        take priority, it would move rule 2 above rule 1. The account and class names
        here are examples only; your bookkeeper decides the real ones.
      </p>

      <h2 id="setting-up-quickbooks-to-bloomerang">
        Setting up the QuickBooks Online to Bloomerang sync
      </h2>
      <p>
        If you also want sales receipts entered in QuickBooks to appear as Bloomerang
        donations:
      </p>
      <ol>
        <li>Go to Settings → Integrations → Integrated Partners → Settings.</li>
        <li>In the QuickBooks to Bloomerang CRM section, select Configure.</li>
        <li>
          Select the Fundraising Accounts (the QuickBooks income accounts that hold
          fundraising receipts).
        </li>
        <li>Select Save.</li>
        <li>Select Add Rule.</li>
        <li>Choose specific Service Items or All Service Items.</li>
        <li>Optionally, add a Class and Location filter.</li>
        <li>Select the Bloomerang Fund.</li>
        <li>Optionally, select a Campaign and Appeal.</li>
        <li>
          Save the rule, add any others, and order them with the arrows (first match
          wins here too).
        </li>
        <li>Select Enable Sync. The Integrations page then shows Sync Active.</li>
      </ol>
      <p>
        To stop the inbound sync, use Manage Sync → Pause Sync. Edits made in
        QuickBooks while the sync is paused don&apos;t sync to existing donations after
        you resume, and receipts created during the pause only sync if they are edited
        again later.
      </p>

      <h2 id="desktop-or-fundraising">
        What if you use QuickBooks Desktop or Bloomerang Fundraising?
      </h2>
      <p>
        <strong>QuickBooks Desktop (from Bloomerang CRM).</strong> Bloomerang CRM
        exports an IIF file of deposit entries, including donations, recurring
        donation payments and pledge payments, grouped by cash account and date. After
        completing the QuickBooks Desktop feature setup:
      </p>
      <ol>
        <li>Go to Reports → QuickBooks Export Options.</li>
        <li>
          Set filters (for example, Created Date = Yesterday for a daily run) and
          grouping options, such as grouping deposits by transaction method as well as
          date.
        </li>
        <li>Select Save and Run to download the file.</li>
        <li>
          In QuickBooks Desktop, go to File → Utilities → Import → IIF Files and open
          the file.
        </li>
      </ol>
      <p>
        Bloomerang warns that editing the IIF file, for example in Excel, may stop
        QuickBooks from importing it. The export also has its own option to export
        amounts after processing fees.
      </p>
      <p>
        <strong>Bloomerang Fundraising (to QuickBooks Online).</strong> This is a
        separate integration with its own settings:
      </p>
      <ol>
        <li>Select the Integrations icon on the left.</li>
        <li>In the Other section, find the QuickBooks Online tile and select Connect.</li>
        <li>
          Connect and authorize with your QuickBooks credentials, then select the
          company if prompted.
        </li>
        <li>
          Configure the General, Export, Name Format, Default Values and Extra Info
          tabs. Account and Item defaults are required; Class is optional but must be
          enabled in QuickBooks first.
        </li>
        <li>Configure the Mappings tab and save.</li>
      </ol>
      <p>
        Maximum Transactions per export defaults to 100, and the Item and Class
        drop-downs currently show only 100 options. For a first export or a large
        backlog, Bloomerang recommends one-week date ranges to avoid API limits.
        Bloomerang also notes that QuickBooks Online now supports only Chromium
        browsers such as Chrome or Edge.
      </p>

      <h2 id="how-to-test-the-first-sync">
        How to test the first sync before you rely on it
      </h2>
      <p>
        Run a controlled first sync and check it with your bookkeeper before switching
        on Automatic Sync. Items marked [Bloomerang docs] follow Bloomerang&apos;s
        documentation; items marked [Good practice] are general recommendations, not
        product requirements.
      </p>
      <ol>
        <li>
          [Good practice] Agree on account, service item and class mappings with your
          bookkeeper before enabling the sync.
        </li>
        <li>
          [Bloomerang docs] Keep the 24 Hour Hold on, so staff can correct new gifts
          before they sync.
        </li>
        <li>
          [Good practice] Use a recent Sync Start Date for the first run instead of a
          distant past date. Widen it only after the results check out.
        </li>
        <li>[Bloomerang docs] Run Sync Now.</li>
        <li>
          [Bloomerang docs] Review the Synced, Do Not Sync and Needs Attention reports
          under Manage Sync → Sync Reports.
        </li>
        <li>[Good practice] Compare a sample of gifts in Bloomerang and QuickBooks.</li>
        <li>
          [Good practice] For each sample, check the amount, date, customer name,
          service item, class and deposit account.
        </li>
        <li>
          [Good practice] Check QuickBooks for duplicate customers created by a
          name-format mismatch.
        </li>
        <li>
          [Bloomerang docs] If you use Bloomerang Payments, build the payout
          reconciliation report (below).
        </li>
        <li>[Bloomerang docs] Switch on Automatic Sync once the results are validated.</li>
      </ol>
      <p>
        <strong>Building the payout reconciliation report in Bloomerang CRM:</strong>
      </p>
      <ol>
        <li>
          Go to Reports → New Report and start a Transaction report from scratch.
        </li>
        <li>Filter QuickBooks Online Status = Synced.</li>
        <li>Add a Payout Date filter for the period you are reconciling.</li>
        <li>Add the Payout Date, Payout Id and Fee Amount columns.</li>
        <li>
          Group the report by Payout Id, which totals the gifts and fees in each
          payout.
        </li>
        <li>Save it, and match each payout group to the corresponding bank deposit in QuickBooks.</li>
      </ol>
      <p>
        This report lives in Bloomerang. None of these payout fields are pushed into
        QuickBooks automatically.
      </p>

      <h2 id="common-problems-and-fixes">
        Common Bloomerang QuickBooks sync problems and how to fix them
      </h2>
      <p>
        Most issues trace back to the hold, the Sync Start Date, mapping order, name
        formats or QuickBooks document numbers.
      </p>

      <table>
        <thead>
          <tr>
            <th>Problem</th>
            <th>Likely documented cause</th>
            <th>How to identify it</th>
            <th>Recommended fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Donation not appearing in QuickBooks</td>
            <td>
              24-hour hold; no sync has run; sync paused; gift dated before Sync Start
              Date
            </td>
            <td>Status is To Be Synced</td>
            <td>
              Wait for the hold or run Sync Now; resume a paused sync; check the Sync
              Start Date
            </td>
          </tr>
          <tr>
            <td>Transaction keeps failing</td>
            <td>
              Duplicate document number, no QuickBooks item mapped, account not found
            </td>
            <td>Needs Attention report; View Error icon</td>
            <td>Fix the cause, then unlock and reset (steps below)</td>
          </tr>
          <tr>
            <td>Wrong account or class</td>
            <td>A broader rule matched first</td>
            <td>Status is Synced but the posting is wrong</td>
            <td>Reorder or edit mapping rules; unlock and re-sync if needed</td>
          </tr>
          <tr>
            <td>Amount differs from the bank deposit</td>
            <td>
              Full amount synced by default; net setting not retroactive; payouts
              bundle several gifts
            </td>
            <td>Compare with the payout reconciliation report</td>
            <td>Reconcile by Payout Id; agree gross vs net with your bookkeeper</td>
          </tr>
          <tr>
            <td>Refund looks wrong</td>
            <td>Refunds sync at the amount the original gift synced at; a refund takes its parent&apos;s status</td>
            <td>Check the parent gift&apos;s status and synced amount</td>
            <td>Make the refund in Bloomerang first, then sync</td>
          </tr>
          <tr>
            <td>Duplicate QuickBooks customers</td>
            <td>Name format doesn&apos;t match QuickBooks Display Names</td>
            <td>Two QuickBooks customers for one donor</td>
            <td>
              Change the name format to match; have your bookkeeper merge duplicates
            </td>
          </tr>
          <tr>
            <td>Sync paused automatically</td>
            <td>
              More than one scheduled Daily, Weekly or Monthly sync was missed
            </td>
            <td>Alert on the QuickBooks Online integration page</td>
            <td>
              Review waiting transactions, mark any already in QuickBooks as Do Not
              Sync, then sync
            </td>
          </tr>
          <tr>
            <td>Re-sync blocked after deleting a QuickBooks transaction</td>
            <td>
              The deleted transaction&apos;s document number still blocks a new one of
              the same type
            </td>
            <td>To Be Synced or Needs Attention with a duplicate document number error</td>
            <td>
              Resolve the document number in QuickBooks with your bookkeeper, then
              re-sync
            </td>
          </tr>
          <tr>
            <td>QuickBooks receipts not reaching Bloomerang</td>
            <td>
              Multi-line receipt; refund; no matching rule; wrong fundraising
              accounts; sync paused
            </td>
            <td>Integrations page status; check the receipt and rules</td>
            <td>
              Fix rules or accounts; resume the sync; edit paused-period receipts in
              QuickBooks so they sync
            </td>
          </tr>
          <tr>
            <td>QuickBooks donors appear as Organizations</td>
            <td>The QuickBooks customer has no first or last name</td>
            <td>Constituent type is Organization</td>
            <td>Change the constituent type to Individual</td>
          </tr>
        </tbody>
      </table>

      <h3 id="clearing-needs-attention">Clearing a Needs Attention transaction</h3>
      <ol>
        <li>
          Open the Needs Attention report from Manage Sync → Sync Reports and find the
          transaction.
        </li>
        <li>Select the View Error icon and read the suggested solution.</li>
        <li>
          Fix the underlying problem, for example in your mapping rules or in
          QuickBooks.
        </li>
        <li>Open the transaction from the constituent&apos;s timeline.</li>
        <li>Select Actions → Edit and Unlock.</li>
        <li>
          Enter a reason, choose to set the QuickBooks status to To Be Synced, and
          select Unlock.
        </li>
        <li>Run Sync Now.</li>
      </ol>
      <p>
        If you unlock a transaction without fixing the cause, it will return to Needs
        Attention after three more failures. If the documented fixes don&apos;t clear
        an error, contact Bloomerang support.
      </p>

      <h2 id="limitations-before-switching-on">
        Limitations to know before you switch on the integration
      </h2>
      <ul>
        <li>QuickBooks Online Canada is not supported.</li>
        <li>
          Bloomerang CRM connects to QuickBooks Desktop only through manual IIF
          exports.
        </li>
        <li>
          Payout Date, Payout Id and Fee Amount don&apos;t sync as separate QuickBooks
          fields.
        </li>
        <li>The net-of-fees setting is not retroactive.</li>
        <li>
          Recurring donation schedules don&apos;t sync; only individual payments do.
        </li>
        <li>
          Changing mapping rules doesn&apos;t move pledges already synced to an
          invoice.
        </li>
        <li>
          Deleting a synced transaction in QuickBooks can leave a document number that
          blocks a re-sync.
        </li>
        <li>
          Connecting QuickBooks through both Bloomerang CRM and Bloomerang Fundraising
          creates duplicate data.
        </li>
      </ul>

      <h2 id="when-should-a-nonprofit-get-help">
        When should a nonprofit get help with the integration?
      </h2>
      <p>
        You can set up the integration yourself if your funds are tidy, your bookkeeper
        has agreed on the account map and you have time to test. Outside help is worth
        considering when:
      </p>
      <ul>
        <li>
          Finance and development teams disagree on how gifts should map to accounts
          and classes.
        </li>
        <li>Needs Attention transactions keep coming back.</li>
        <li>QuickBooks has duplicate customers or document-number conflicts.</li>
        <li>Your organization uses both Bloomerang CRM and Bloomerang Fundraising.</li>
        <li>You are moving from QuickBooks Desktop to QuickBooks Online.</li>
        <li>
          Processing fees and payouts are hard to reconcile against bank deposits.
        </li>
      </ul>
    </>
  );
}
