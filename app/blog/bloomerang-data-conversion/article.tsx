/**
 * Article body for /blog/bloomerang-data-conversion. Kept in its own file
 * because it is long; post.tsx points `content` at it.
 */
export default function BloomerangDataConversionArticle() {
  return (
    <>
      <p>
        Bloomerang data conversion is the managed project in which Bloomerang's
        conversion team maps your legacy donor data, loads it into a test database
        for you to review, and moves it into your live account. It applies when
        data conversion is included in your Bloomerang plan. If it isn't, you
        bring data in yourself through CSV imports, which have strict limits on
        what they can create. Either way, the work that saves the most time
        happens before anything moves: merging duplicates, standardizing names and
        status flags, fixing contact details and tidying how gifts are coded.
      </p>
      <p>
        This guide is for nonprofits moving to Bloomerang from spreadsheets or
        another donor database. It explains which records Bloomerang confirms can
        be converted or imported, what has to be entered by hand, what Bloomerang
        doesn't publish, and what to clean up first so your Bloomerang data
        migration doesn't carry old problems into a new system.
      </p>

      <h2 id="conversion-or-import">
        Conversion or import: what's the difference in Bloomerang?
      </h2>
      <p>
        Bloomerang uses two different routes for getting data in, and they are easy
        to confuse.
      </p>
      <p>
        <strong>Data conversion</strong> is a project run by Bloomerang. According
        to Bloomerang's FAQ, when conversion is included in the plan, a dedicated
        Conversion Project Manager provides hands-on support from beginning to end.
        Bloomerang says the process converts historical donations, interactions and
        constituent records, applies standardized matching logic to reduce
        duplicates, maps and normalizes fields, and validates the converted data in
        a sandbox before go-live. Bloomerang gives a standard conversion timeline of
        12 to 14 weeks and says it has assisted with over 5,000 conversions.
      </p>
      <p>
        <strong>Self-service import</strong> is a tool inside your Bloomerang
        account, under Data Tools &gt; Import. You build a CSV file, map its columns
        to Bloomerang fields, check the preview and run it. Imports can bring in
        constituents, groups, donations, interactions and notes, but not pledges,
        recurring donations, tasks or refunds. Bloomerang describes imports as
        &ldquo;largely irreversible&rdquo;.
      </p>
      <p>
        Most organizations that use conversion will still use imports later, for
        example to load an event attendee list after go-live. So it helps to
        understand both, even if Bloomerang's team is handling the initial move.
      </p>

      <h2 id="your-options">Your options for getting data into Bloomerang</h2>

      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>What it involves</th>
            <th>Usually suits</th>
            <th>Watch for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bloomerang data conversion</td>
            <td>
              Bloomerang's conversion team maps and loads your legacy data. You
              review a test database and log corrections before go-live.
            </td>
            <td>
              Organizations moving from another donor database whose plan includes
              conversion
            </td>
            <td>
              Bloomerang doesn't publish which plans include conversion or whether
              there is a separate fee. Ask before you sign.
            </td>
          </tr>
          <tr>
            <td>Self-service CSV import</td>
            <td>
              Your team prepares CSV files and runs them through Data Tools &gt;
              Import.
            </td>
            <td>
              Small, tidy datasets, often from spreadsheets, or plans without
              conversion
            </td>
            <td>
              Row and file limits, record types that can't be imported, and imports
              that can't easily be undone
            </td>
          </tr>
          <tr>
            <td>Outside help alongside either</td>
            <td>
              An independent consultant cleans and prepares data before conversion,
              checks converted records, or runs imports where conversion isn't in
              the plan.
            </td>
            <td>
              Messy data, limited staff time, or no one in-house who owns the
              database
            </td>
            <td>
              Make sure the work complements Bloomerang's conversion rather than
              duplicating it
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        For a fuller comparison of what Bloomerang's own services cover and what an
        outside consultant adds, see our guide to{' '}
        <a href="/blog/bloomerang-consultant-vs-bloomerang-services">
          choosing between Bloomerang's conversion team or an independent
          consultant
        </a>
        .
      </p>

      <h2 id="what-data-can-move">What data can move to Bloomerang?</h2>
      <p>
        The short answer: Bloomerang confirms that conversion covers constituent
        records, historical donations and interactions, and that recurring
        transactions can be transferred. Self-service imports cover constituents,
        groups, donations, interactions and notes. Pledges, recurring donations,
        tasks and refunds can't be created by import and must be entered manually.
        Bloomerang doesn't publish a complete list of what conversion covers, so
        anything not named below should be confirmed with your Conversion Project
        Manager.
      </p>
      <p>
        The table separates what Bloomerang states from what it doesn't. &ldquo;Not
        published&rdquo; means Bloomerang's public pages and help articles don't say
        either way; it does not mean the record type can't be moved.
      </p>

      <table>
        <thead>
          <tr>
            <th>Record type</th>
            <th>
              Bloomerang conversion (what Bloomerang publishes)
            </th>
            <th>Self-service import</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Individuals and organizations</td>
            <td>Confirmed (&ldquo;constituent records&rdquo;)</td>
            <td>
              Yes. Individuals need first and last name; organizations need
              organization name. Import them in separate files.
            </td>
            <td>Name alone doesn't match an existing record</td>
          </tr>
          <tr>
            <td>Names, record type and status flags</td>
            <td>Reviewed in Bloomerang's conversion name review</td>
            <td>Yes, as constituent fields</td>
            <td>
              Name standardization applied in conversion stops once you go live
            </td>
          </tr>
          <tr>
            <td>Addresses, emails and phones</td>
            <td>Reviewed in Bloomerang's conversion contact review</td>
            <td>
              Yes. Imported address, email and phone data always creates new
              entries and never overwrites existing ones.
            </td>
            <td>Clean before importing into records that already exist</td>
          </tr>
          <tr>
            <td>Birthdates and other personal details</td>
            <td>
              Reviewed in Bloomerang's conversion personal information review
            </td>
            <td>Birthdates can be imported</td>
            <td>
              Imported birthdays can trigger Journey Automation birthday greetings
            </td>
          </tr>
          <tr>
            <td>Households</td>
            <td>Not published as a separate item</td>
            <td>
              Can't be created by import. A household account number can only
              update household name fields or import to the head of household.
            </td>
            <td>
              Plan to build households manually or confirm handling with Bloomerang
            </td>
          </tr>
          <tr>
            <td>Relationships</td>
            <td>Reviewed in Bloomerang's conversion relationships review</td>
            <td>Not listed as an import type</td>
            <td>Relationship roles are set in Settings &gt; Custom Data</td>
          </tr>
          <tr>
            <td>Donations and gift history</td>
            <td>Confirmed (&ldquo;historical donations&rdquo;)</td>
            <td>
              Yes. Date, amount and fund are required. Existing donations can't be
              updated by import.
            </td>
            <td>Reconcile totals against finance records</td>
          </tr>
          <tr>
            <td>Recurring gifts</td>
            <td>
              Bloomerang says it can transfer recurring transactions. How this
              works in practice isn't published.
            </td>
            <td>No. Enter manually.</td>
            <td>
              See{' '}
              <a href="/blog/can-bloomerang-track-recurring-donations">
                how Bloomerang tracks recurring gifts
              </a>
            </td>
          </tr>
          <tr>
            <td>Pledges and pledge payments</td>
            <td>Not published</td>
            <td>No. Enter manually.</td>
            <td>Confirm with your Conversion Project Manager</td>
          </tr>
          <tr>
            <td>Interactions (communication history)</td>
            <td>Confirmed</td>
            <td>
              Yes. Date, subject, purpose and channel are required. Existing
              interactions can't be updated by import.
            </td>
            <td></td>
          </tr>
          <tr>
            <td>Notes</td>
            <td>Not published as a separate item</td>
            <td>Yes. Date and note are required.</td>
            <td></td>
          </tr>
          <tr>
            <td>Groups</td>
            <td>Not published</td>
            <td>Yes. Separate multiple groups with a pipe character ( | ).</td>
            <td></td>
          </tr>
          <tr>
            <td>Custom fields</td>
            <td>
              Bloomerang says it maps and normalizes fields; custom fields aren't
              named specifically
            </td>
            <td>
              Data can be imported into custom fields. Pick-multiple values are
              separated by a pipe.
            </td>
            <td>Set up the fields before you map data to them</td>
          </tr>
          <tr>
            <td>Memberships</td>
            <td>Not published</td>
            <td>Not listed as an import type</td>
            <td>Confirm with Bloomerang</td>
          </tr>
          <tr>
            <td>Tasks</td>
            <td>Not published</td>
            <td>No. Enter manually.</td>
            <td></td>
          </tr>
          <tr>
            <td>Refunds</td>
            <td>Not published</td>
            <td>No. Enter manually.</td>
            <td></td>
          </tr>
          <tr>
            <td>Volunteer activity</td>
            <td>Not published</td>
            <td>Not described as its own import type in the import articles reviewed</td>
            <td>Confirm how hours and activity should be recorded</td>
          </tr>
          <tr>
            <td>Attachments and email history</td>
            <td>Not published</td>
            <td>Not listed as import types</td>
            <td>Keep an archive of anything that doesn't move</td>
          </tr>
        </tbody>
      </table>

      <p>
        Bloomerang also doesn't publish how many years of history a conversion
        covers or which source systems it supports. If you are moving from a
        specific donor database, ask the conversion team directly.
      </p>

      <h2 id="what-to-clean-up-first">What to clean up first, in order</h2>
      <p>
        Clean your data in the old system, or in an exported copy, before anyone
        builds conversion or import files. The order below follows how Bloomerang
        treats incoming data: it matches records on account number or name plus
        contact details, it adds imported contact details rather than replacing
        them, it applies name standardization only during conversion, and duplicate
        merges after go-live are permanent. Problems fixed early don't come back as
        review rounds later.
      </p>

      <h3 id="cleanup-1-duplicates">1. Duplicates and joint records</h3>
      <p>
        <strong>Why it matters in Bloomerang:</strong> Bloomerang's import matches a
        record by account number, or by name plus an email address, standardized
        street address or the last seven digits of a phone number. Name alone won't
        match. Two versions of the same donor with different emails will come in as
        two constituents. After go-live, merging them is possible, but Bloomerang
        states that merges are permanent and can't be undone.
      </p>
      <p>
        <strong>What to do:</strong> find duplicates by email, address and phone,
        not just by name. Decide which record survives and move its gift history
        across in the old system. Decide how joint records (&ldquo;Mr. and
        Mrs.&rdquo; or &ldquo;The Smith Family&rdquo;) should be split into
        individuals, and note which ones belong together so you can build households
        later.
      </p>

      <h3 id="cleanup-2-names">2. Names, record types and status flags</h3>
      <p>
        <strong>Why it matters in Bloomerang:</strong> Bloomerang's conversion
        review asks you to check each record's header name, whether it is an
        Individual or an Organization, its Inactive or Deceased flags, and its
        Informal, Formal, Envelope and Recognition names. Bloomerang notes that this
        standardization &ldquo;will NOT continue once your database is live&rdquo;.
        After that, new records follow the default name formats.
      </p>
      <p>
        <strong>What to do:</strong> move titles, suffixes and nicknames into their
        own columns. Flag deceased donors in the old system now, so they don't
        receive appeals or automated greetings in Bloomerang. Check that businesses,
        foundations and churches are marked as organizations, not as people with a
        company name in the last-name field.
      </p>

      <h3 id="cleanup-3-contact">3. Addresses, emails and phone numbers</h3>
      <p>
        <strong>Why it matters in Bloomerang:</strong> imported address, email and
        phone data always creates a new entry and never overwrites what is already
        there. If you import the same donor twice with slightly different addresses,
        they end up with two addresses. When a file has more than one column of the
        same type, the last column is marked primary. During conversion, addresses
        marked incomplete or bad are flagged &ldquo;Bad Address&rdquo;, and
        international records need their country set.
      </p>
      <p>
        <strong>What to do:</strong> remove or mark known bad addresses, decide what
        to do with former addresses (Bloomerang suggests discussing these with your
        Project Manager), check that email and phone types are consistent, and add
        the country to every international record.
      </p>

      <h3 id="cleanup-4-households">4. Households and relationships</h3>
      <p>
        <strong>Why it matters in Bloomerang:</strong> households can't be created
        by import, and relationships aren't an import type. If your conversion
        doesn't cover them, someone will build them by hand. Bloomerang's
        relationships review asks you to check relationship roles in Settings &gt;
        Custom Data before checking relationships on test records.
      </p>
      <p>
        <strong>What to do:</strong> list the household groupings and relationships
        that matter for fundraising, such as spouses, board members linked to their
        employers, and family foundations. Agree on a short, consistent set of
        relationship roles. If the list is long, prioritize major donors and active
        households.
      </p>

      <h3 id="cleanup-5-coding">5. Fund, campaign and appeal coding</h3>
      <p>
        <strong>Why it matters in Bloomerang:</strong> every imported donation needs
        a fund, and Bloomerang recommends including campaign and appeal information
        in the donation file before importing. Existing donations can't be updated
        through an import, so wrong coding is slow to fix afterward.
      </p>
      <p>
        <strong>What to do:</strong> list every fund, campaign and appeal code used
        in the old system, merge near-duplicates (&ldquo;Annual Fund&rdquo;,
        &ldquo;Annual Fund 2024&rdquo;, &ldquo;AF&rdquo;), and decide how old codes
        map to your new structure. Our guide to{' '}
        <a href="/blog/bloomerang-funds-campaigns-appeals">
          setting up funds, campaigns and appeals
        </a>{' '}
        explains how these three fields work together in Bloomerang.
      </p>

      <h3 id="cleanup-6-recurring">6. Recurring gifts and pledge status</h3>
      <p>
        <strong>Why it matters in Bloomerang:</strong> recurring donations, pledges
        and pledge payments can't be created by import. Bloomerang says its
        conversion can transfer recurring transactions, but it doesn't publish the
        details, so treat each active schedule as something to confirm.
      </p>
      <p>
        <strong>What to do:</strong> build a list of active recurring donors with
        amount, frequency, fund and next payment date. Close out schedules that have
        stopped paying but still show as active. Do the same for open pledges, with
        balances that match your finance records.
      </p>

      <h3 id="cleanup-7-custom-fields">7. Custom fields and free-text notes</h3>
      <p>
        <strong>Why it matters in Bloomerang:</strong> custom fields need to exist
        before data can be mapped to them, and pick-multiple values must be
        pipe-separated. Free text that has drifted into the wrong place, such as
        notes stored in an address line or a placeholder like
        &ldquo;none@none.com&rdquo; in the email field, will be imported as real
        data.
      </p>
      <p>
        <strong>What to do:</strong> list every custom field in the old system and
        decide whether to keep it, merge it with another field, move its content
        into notes, or archive it. Search for placeholder values and clear them.
        Review long free-text fields for information that should become structured
        data or be left behind.
      </p>

      <h3 id="cleanup-8-archive">8. Old and lapsed records you may archive</h3>
      <p>
        <strong>Why it matters:</strong> a guide co-published by Bloomerang and
        Third Sector Labs puts it this way: &ldquo;Your new CRM represents your
        fundraising future, not your reporting past.&rdquo; Every record you move
        has to be cleaned, mapped and checked.
      </p>
      <p>
        <strong>What to do:</strong> decide whether to bring over records with no
        gifts or contact for many years, test records and event-only contacts.
        Anything you leave behind should go into a dated archive file, not be
        deleted.
      </p>

      <h2 id="decisions-before-you-export">Decisions to make before you export</h2>
      <ul>
        <li>
          <strong>How much history to bring.</strong> Bloomerang doesn't publish a
          limit on years of history for conversion. Decide what you actually report
          on, and confirm what the conversion will cover.
        </li>
        <li>
          <strong>Lapsed and deceased donors.</strong> Decide whether they move as
          inactive records or stay in the archive.
        </li>
        <li>
          <strong>What gets archived.</strong> Keep a full backup of the old
          database and a separate file of records you chose not to migrate.
        </li>
        <li>
          <strong>Who signs off.</strong> Name one person who owns decisions about
          duplicates, coding and what to leave behind, so questions don't stall.
        </li>
        <li>
          <strong>An untouched master copy.</strong> Clean a copy of the export,
          never the only one.
        </li>
        <li>
          <strong>How you will judge success.</strong> For example: record counts
          match, gift totals by year and fund match finance records, and a sample of
          major donor records look right.
        </li>
      </ul>

      <h2 id="how-to-prepare-import-files">How to prepare Bloomerang import files</h2>
      <p>
        If you are importing yourself, or preparing files for later imports, these
        are the rules Bloomerang's help centre sets out for import files.
      </p>

      <table>
        <thead>
          <tr>
            <th>Bloomerang import rule</th>
            <th>What it means for your files</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>CSV files only</td>
            <td>Save spreadsheets as .CSV before importing</td>
          </tr>
          <tr>
            <td>Up to 10,000 rows and 2 MB per file</td>
            <td>Split larger files, for example by gift year</td>
          </tr>
          <tr>
            <td>Individuals and organizations are imported separately</td>
            <td>Build two constituent files</td>
          </tr>
          <tr>
            <td>
              Matching uses account number, or name plus email, standardized street
              address or last seven digits of a phone number
            </td>
            <td>Include account numbers wherever you are adding to existing records</td>
          </tr>
          <tr>
            <td>Address, email and phone data always creates new entries</td>
            <td>Don't re-import contact details for records that already have them</td>
          </tr>
          <tr>
            <td>
              One column per address, email and phone type; the last column of a
              type is marked primary
            </td>
            <td>Put the preferred address, email or phone in the last column of that type</td>
          </tr>
          <tr>
            <td>Phone columns should be Text type</td>
            <td>Format phone columns as text, especially for international numbers</td>
          </tr>
          <tr>
            <td>Multiple groups and pick-multiple custom field values use a pipe ( | )</td>
            <td>Example: Board|Volunteers</td>
          </tr>
          <tr>
            <td>Donations need date, amount and fund</td>
            <td>Include campaign and appeal in the same file</td>
          </tr>
          <tr>
            <td>Imports are largely irreversible</td>
            <td>Bloomerang recommends a test file of the first five rows</td>
          </tr>
        </tbody>
      </table>

      <ol>
        <li>
          Export from the old system into your untouched master copy, then work on a
          duplicate.
        </li>
        <li>Apply the cleanup steps above.</li>
        <li>
          Split names into separate first, last, title and suffix columns, and split
          addresses into street, city, state, postal code and country.
        </li>
        <li>
          Create separate individual and organization files, then donation,
          interaction and note files that reference each constituent by account
          number.
        </li>
        <li>
          Name your column headers close to the Bloomerang field names you will map
          to, so mapping is quicker and easier to check.
        </li>
        <li>
          Check row counts and file sizes against the limits, and split where
          needed.
        </li>
      </ol>

      <h2 id="field-mapping">Field mapping and data relationships</h2>
      <p>
        A mapping document is a simple table that lists every field in your old
        system, the Bloomerang field it will go to, and any change needed on the
        way. It is the single most useful record of a migration, because it explains
        later why data looks the way it does.
      </p>

      <table>
        <thead>
          <tr>
            <th>Legacy field (example)</th>
            <th>Bloomerang destination</th>
            <th>Change needed</th>
            <th>Decision owner</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Salutation</td>
            <td>Informal name</td>
            <td>Standardize format</td>
            <td>Development lead</td>
          </tr>
          <tr>
            <td>Gift type code &ldquo;AF&rdquo;</td>
            <td>Fund</td>
            <td>Map to agreed fund name</td>
            <td>Finance lead</td>
          </tr>
          <tr>
            <td>Mailing list flags</td>
            <td>Groups</td>
            <td>Combine into pipe-separated values</td>
            <td>Database owner</td>
          </tr>
          <tr>
            <td>&ldquo;Comments&rdquo; field</td>
            <td>Notes</td>
            <td>Review for sensitive or outdated content</td>
            <td>Development lead</td>
          </tr>
          <tr>
            <td>Legacy &ldquo;Region&rdquo; field</td>
            <td>None</td>
            <td>Archive; not used in reporting</td>
            <td>Executive director</td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>
          This mapping table is an illustrative example with sample fields, not a
          record of a real migration.
        </em>
      </p>
      <p>
        Set up custom fields and relationship roles in Bloomerang before you map
        data to them. For fields that don't have an obvious home, choose one of
        three options: map them to a custom field if you will report on them, move
        their content into notes if it is only reference information, or archive
        them.
      </p>

      <h2 id="testing-and-checks">Testing and post-conversion checks</h2>

      <h3 id="reviewing-converted-data">Reviewing a converted test database</h3>
      <p>
        If Bloomerang is converting your data, you will review test records before
        go-live. Bloomerang's help centre has review articles for four areas:
        constituent names and basic information, contact information, personal
        information, and relationships. Each asks you to log problems on a
        Revisions Needed List, with the record ID, what is wrong and what it should
        show. As Bloomerang notes, &ldquo;We can only convert information that
        exists in your legacy database,&rdquo; so check missing data against the old
        system before logging it.
      </p>

      <table>
        <thead>
          <tr>
            <th>Account #</th>
            <th>Review area</th>
            <th>What's wrong</th>
            <th>What it should show</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1001</td>
            <td>Names</td>
            <td>Envelope name shows &ldquo;Mr. Jane Sample&rdquo;</td>
            <td>&ldquo;Ms. Jane Sample&rdquo;</td>
          </tr>
          <tr>
            <td>1002</td>
            <td>Contact information</td>
            <td>Former address marked primary</td>
            <td>Current address marked primary</td>
          </tr>
          <tr>
            <td>1003</td>
            <td>Personal information</td>
            <td>Birthdate missing</td>
            <td>Check old system; birthdate recorded there</td>
          </tr>
          <tr>
            <td>1004</td>
            <td>Relationships</td>
            <td>Spouse relationship not linked</td>
            <td>Linked to account 1005 with spouse role</td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>Sample Revisions Needed List with demo records for illustration only.</em>
      </p>
      <p>
        Bloomerang's published review articles cover these four areas. Gifts,
        recurring schedules, custom fields and notes have no published review guide,
        so add your own checks for them.
      </p>

      <h3 id="testing-import">Testing a self-service import</h3>
      <p>
        Run a test file of the first five rows, as Bloomerang recommends. Open each
        imported record and confirm the name, contact details, groups and custom
        fields landed where you expected. Only then run the full file. The Verify
        Your Information page shows what an import will do before it runs, so read
        it every time.
      </p>

      <h3 id="reconciling">Reconciling gift totals</h3>
      <p>
        Compare gift totals by year and by fund in Bloomerang against your finance
        records or the old system's reports. Then spot-check a handful of major
        donors and recurring donors record by record. Differences found now are much
        easier to trace than after months of new entries.
      </p>

      <h3 id="checking-journeys">Checking Journey Automation before go-live</h3>
      <p>
        This is the most common unpleasant surprise in a Bloomerang data migration.
        According to Bloomerang, imported constituents can qualify for a Happy
        Birthday automation on their next birthdate, and a donation dated within the
        last 30 days can qualify a constituent for a donation automation. Imported or
        converted data could therefore send greetings or acknowledgements that
        donors already received from your old system.
      </p>
      <p>
        Before importing birthdays or recent gifts, review which Journey Automations
        are active and decide with your team how to handle them. Confirm with
        Bloomerang how automations apply during and after conversion.
      </p>

      <h2 id="what-needs-manual-work">What usually needs manual work or extra help</h2>
      <ul>
        <li>
          Pledges, pledge payments, recurring donations, tasks and refunds, which
          can't be created by import.
        </li>
        <li>Households, which can't be created by import.</li>
        <li>Relationships that the conversion doesn't cover.</li>
        <li>
          Corrections to donations and interactions, which can't be updated through
          an import once they are in.
        </li>
        <li>Messy free text that needs a person to read and decide.</li>
        <li>
          Duplicates found after go-live. Bloomerang flags possible duplicates by
          matching name and contact details or the same email. Merging moves contact
          details, timeline, relationships, groups, memberships and more into the
          record you keep, and it can't be undone. Organizations on Bloomerang's
          Intelligent Giving Platform use the Data Health Hub for this instead.
        </li>
      </ul>

      <h2 id="pre-migration-checklist">Printable pre-migration checklist</h2>

      <h3 id="checklist-before-export">Before you export</h3>
      <ul>
        <li>Full backup of the old database saved and dated</li>
        <li>Decision owner named</li>
        <li>Years of history and archive rules agreed</li>
        <li>Plan inclusion of data conversion confirmed with Bloomerang</li>
      </ul>

      <h3 id="checklist-cleanup">Cleanup</h3>
      <ul>
        <li>Duplicates merged in the old system</li>
        <li>Joint records split and household groupings listed</li>
        <li>Individuals and organizations correctly typed</li>
        <li>Deceased and inactive donors flagged</li>
        <li>Bad and former addresses resolved; countries added</li>
        <li>Fund, campaign and appeal codes consolidated</li>
        <li>Active recurring gifts and open pledges listed and reconciled</li>
        <li>Custom fields reviewed; placeholder values cleared</li>
      </ul>

      <h3 id="checklist-file-prep">File preparation (for imports)</h3>
      <ul>
        <li>Files saved as CSV, under 10,000 rows and 2 MB</li>
        <li>Separate individual and organization files</li>
        <li>Names and addresses split into separate columns</li>
        <li>Phone columns formatted as text</li>
        <li>Groups and pick-multiple values pipe-separated</li>
        <li>Mapping document complete</li>
      </ul>

      <h3 id="checklist-testing">Testing and go-live</h3>
      <ul>
        <li>
          Test records reviewed and Revisions Needed List logged (conversion) or
          five-row test run (import)
        </li>
        <li>Gift totals reconciled by year and fund</li>
        <li>Major and recurring donors spot-checked</li>
        <li>
          Active Journey Automations reviewed before birthdays and recent gifts
          arrive
        </li>
        <li>
          Manual entry planned for pledges, recurring donations, tasks, refunds and
          households
        </li>
        <li>Archive file of records not migrated saved</li>
      </ul>

      <h2 id="frequently-asked-questions">
        Frequently asked questions about Bloomerang data conversion
      </h2>

      <h3 id="faq-conversion-cost">Does Bloomerang charge for data conversion?</h3>
      <p>
        Bloomerang doesn't publish which plans include data conversion or whether it
        carries a separate fee. Its pricing page lists onboarding and data
        conversion among its resources but gives no conversion price. Ask your
        Bloomerang representative before signing. Our{' '}
        <a href="/blog/bloomerang-pricing">Bloomerang pricing</a> guide covers what
        Bloomerang does and doesn't publish about costs.
      </p>

      <h3 id="faq-conversion-time">How long does Bloomerang data conversion take?</h3>
      <p>
        Bloomerang gives a standard conversion timeline of 12 to 14 weeks, and says
        most nonprofits are up and running in as little as five weeks. How long your
        project takes also depends on how much cleanup and review your team does. The{' '}
        <a href="/blog/bloomerang-implementation-timeline">
          full Bloomerang implementation timeline
        </a>{' '}
        explains how conversion fits with the other stages.
      </p>

      <h3 id="faq-self-import">Can I import data into Bloomerang myself?</h3>
      <p>
        Yes. Data Tools &gt; Import accepts CSV files of up to 10,000 rows and 2 MB
        for constituents, groups, donations, interactions and notes. Pledges,
        recurring donations, tasks and refunds must be entered manually, and
        households can't be created by import.
      </p>

      <h3 id="faq-thank-you-emails">Will importing old gifts send thank-you emails?</h3>
      <p>
        It can. Bloomerang says a donation imported with a date in the last 30 days
        can qualify a constituent for a donation automation, and imported birthdays
        can trigger a birthday automation. Review active Journey Automations before
        importing.
      </p>

      <h3 id="faq-undo">Can I undo a Bloomerang import or a duplicate merge?</h3>
      <p>
        Not easily. Bloomerang describes imports as largely irreversible and states
        that merges are permanent. Test with a few rows first, and keep a backup of
        the old data.
      </p>

      <h3 id="faq-source-systems">Which databases can Bloomerang convert from?</h3>
      <p>
        Bloomerang doesn't publish a list of supported source systems. If you are
        moving from another donor database or from spreadsheets, ask the conversion
        team what they can take and in what format.
      </p>

      <h2 id="getting-help">
        Getting help with your Bloomerang data migration
      </h2>
      <p>
        A clean Bloomerang data conversion comes down to three things: knowing which
        route your data takes, cleaning it in the right order before it moves, and
        checking it properly before go-live. If your data needs work before it
        reaches Bloomerang's conversion team, or conversion isn't part of your plan,
        Sage Kite can help prepare and clean your records, check converted data, and
        run imports. Every project is scoped to what your data actually needs. Learn
        more about our{' '}
        <a href="/platforms/bloomerang">Bloomerang migration and cleanup help</a>.
      </p>
    </>
  );
}