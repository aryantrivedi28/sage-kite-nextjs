/**
 * Article body for /blog/mindbody-data-migration-checklist. Kept in its own
 * file because it is long; post.tsx points `content` at it.
 */
export default function MindbodyDataMigrationChecklistArticle() {
  return (
    <>
      <p>
        <em>
          Last checked December 24, 2026, against Mindbody&apos;s US support
          articles, pricing page and Terms of Service. Mindbody can change its
          conversion rules, so confirm your own scope with your onboarding
          specialist.
        </em>
      </p>
      <p>
        A Mindbody data migration can bring over client records, account credit, gift
        card balances and visit history. With enough records, it can also bring over
        remaining class-pack sessions, upcoming appointments and autopay schedules.
        Services, pricing options, staff and schedules need to be set up by hand, and
        past sales history does not transfer at all.
      </p>
      <p>
        If you are preparing to switch to Mindbody, one rule matters more than any
        other: request the data conversion before your Mindbody site goes live.
        Mindbody&apos;s conversion guidance says the service is not available to sites
        that are already live.
      </p>
      <p>
        Size matters too. Mindbody asks for at least 200 records for each standard
        data type and at least 400 for each type that has to be mapped to your new
        setup. Many smaller studios will convert some of their data and enter the rest
        by hand.
      </p>
      <p>
        This guide is for owners and managers of US fitness studios, yoga and Pilates
        studios, gyms, salons and spas. It covers what you can move, what you need to
        rebuild, how to protect recurring billing, how to check the imported data, and
        what to confirm before you open on the new system.
      </p>

      <h2 id="what-to-know-before-you-switch">
        What to know before you switch to Mindbody
      </h2>
      <p>
        Five points shape the whole project. Settle them before you export anything.
      </p>
      <ol>
        <li>
          <strong>The conversion window closes when you go live.</strong> Mindbody
          says you can request the service only during your initial training with your
          onboarding representative. Raise it on the first call, even if your data
          isn&apos;t ready.
          <p>
            Ask what counts as &ldquo;live&rdquo; as well. Mindbody&apos;s Going Live
            article uses the term broadly. It includes processing payments, booking
            client services on your business site and letting clients see your
            schedule online. Before you take a first sale or publish a schedule, ask
            your specialist to confirm in writing which step would end your access to
            conversion.
          </p>
        </li>
        <li>
          <strong>Minimums apply to each data type, not to your business as a whole.</strong>{' '}
          Standard types need 200 records each and mapped types need 400 each.
          <p>
            <strong>Example:</strong> a studio has 350 clients and 90 active class
            packs. The client records pass the 200-record standard minimum. The class
            packs fall short of the 400-record mapped minimum, so the studio should
            plan to enter those 90 balances by hand.
          </p>
        </li>
        <li>
          <strong>Getting the data out is your job.</strong> Mindbody&apos;s Terms of
          Service (section 3.1) make the customer responsible for obtaining data from
          the previous provider. Mindbody can only convert what your old system will
          release in a usable format.
        </li>
        <li>
          <strong>Get the cost in writing.</strong> Mindbody&apos;s own pages differ on
          fees for a Mindbody data transfer. Its imported data article refers to
          &ldquo;free software conversion services.&rdquo; Its pricing page says fees
          may apply to data transfer and that custom data conversion is priced
          separately. Ask for a written quote that lists each data type you expect to
          move.
        </li>
        <li>
          <strong>Don&apos;t cancel the old platform yet.</strong> You will need it to
          check balances, look up history and correct mistakes after the import. Read
          your contract now for notice periods, renewal dates and export fees, so that
          you can plan an overlap on purpose instead of paying for one by accident.
        </li>
      </ol>

      <h2 id="what-data-can-you-transfer">
        What data can you transfer to Mindbody?
      </h2>
      <p>
        Mindbody can convert client contact details, account credit, gift card
        balances, visit history, formula notes, retail products and family
        relationships as standard data. It can also map remaining sessions, future
        appointments and autopay schedules. Saved cards and bank details are possible
        only under strict conditions.
      </p>
      <p>Each item in a Mindbody data import falls into one of these groups:</p>
      <ul>
        <li>
          <strong>Standard:</strong> Mindbody imports it if you have at least 200
          records of that type.
        </li>
        <li>
          <strong>Mapped:</strong> Mindbody matches your old items to the new ones you
          have set up. This needs at least 400 records of that type.
        </li>
        <li>
          <strong>Manual:</strong> you or your team set it up or enter it by hand.
        </li>
        <li>
          <strong>Not converted:</strong> Mindbody says it does not import it.
        </li>
        <li>
          <strong>Not confirmed:</strong> we found no official statement either way,
          so ask before you rely on it.
        </li>
      </ul>
      <p>
        The table below covers what Mindbody lists as convertible. Manual,
        not-converted and unconfirmed items are in the next section.
      </p>

      <table>
        <thead>
          <tr>
            <th>Data type</th>
            <th>Status</th>
            <th>Requirements and limits</th>
            <th>What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Client names and contact details</td>
            <td>Standard</td>
            <td>
              First name, last name and country are required. One email address per
              client.
            </td>
            <td>Fix missing names, countries and emails first</td>
          </tr>
          <tr>
            <td>Client notes, staff alerts, emergency contacts</td>
            <td>Standard</td>
            <td>Up to three note columns, merged into one field</td>
            <td>Review long or sensitive notes before export</td>
          </tr>
          <tr>
            <td>Family relationships</td>
            <td>Standard</td>
            <td>Mindbody gives parent and child as an example</td>
            <td>List linked accounts and check them after import</td>
          </tr>
          <tr>
            <td>Salon formula notes</td>
            <td>Standard</td>
            <td>
              Listed separately from SOAP notes, which do not convert
            </td>
            <td>Check a sample of regular clients</td>
          </tr>
          <tr>
            <td>Account credit</td>
            <td>Standard</td>
            <td>
              Listed as account credit balances. Treatment of money owed is not
              confirmed.
            </td>
            <td>Ask how negative balances are handled</td>
          </tr>
          <tr>
            <td>Gift card balances</td>
            <td>Standard</td>
            <td>Each card needs a unique number and a remaining balance</td>
            <td>Compare the total with your old system</td>
          </tr>
          <tr>
            <td>Past visit history</td>
            <td>Standard</td>
            <td>Shows on client profiles, not in reports</td>
            <td>Archive attendance reports</td>
          </tr>
          <tr>
            <td>Retail products and stock counts</td>
            <td>Standard</td>
            <td>
              Description required. Barcode, cost, price and stock are optional.
            </td>
            <td>Count stock close to launch</td>
          </tr>
          <tr>
            <td>Saved cards and bank details</td>
            <td>Standard, conditional</td>
            <td>
              Needs unencrypted data that the old provider agrees to release
            </td>
            <td>See the payments section below</td>
          </tr>
          <tr>
            <td>Remaining class or appointment sessions</td>
            <td>Mapped</td>
            <td>
              Needs client ID, active date, balance and an expiration date or
              duration
            </td>
            <td>Check balances against recent visits</td>
          </tr>
          <tr>
            <td>Upcoming appointments</td>
            <td>Mapped</td>
            <td>
              Mindbody must be fully set up first. Staff names must match exactly.
            </td>
            <td>Finish setup, then map</td>
          </tr>
          <tr>
            <td>Contracts and autopay schedules</td>
            <td>Mapped</td>
            <td>Separate from importing the card itself</td>
            <td>List every member&apos;s next billing date and amount</td>
          </tr>
          <tr>
            <td>Active memberships</td>
            <td>Mapped, confirm scope</td>
            <td>
              In Mindbody&apos;s FAQ, but not in its process article
            </td>
            <td>Ask for written confirmation</td>
          </tr>
          <tr>
            <td>Upcoming class bookings</td>
            <td>Mapped, confirm scope</td>
            <td>
              The FAQ lists &ldquo;future classes&rdquo; without field details
            </td>
            <td>Plan to rebook by hand unless confirmed</td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>
          Sources: Mindbody&apos;s conversion request FAQ, onboarding conversion
          process and imported data article.
        </em>
      </p>

      <h3 id="client-records">Client records and contact details</h3>
      <p>
        Client records are the most straightforward part of the move. A Mindbody
        client import needs a first name, last name and country for every person.
        Mindbody can also bring over:
      </p>
      <ul>
        <li>One email address, plus home, mobile and work phone numbers</li>
        <li>Street address, city, state and postal code</li>
        <li>Birth date, in US or European format</li>
        <li>Emergency contact name, relationship and phone number</li>
        <li>
          General notes, from up to three columns that merge into one field on the
          client profile
        </li>
        <li>
          Staff alerts, stored in a field called &ldquo;Medic alert&rdquo; that
          clients cannot see on the Mindbody consumer site
        </li>
        <li>An ID or barcode number, imported as the client&apos;s RSSID</li>
        <li>Family relationships and salon formula notes</li>
      </ul>
      <p>
        The most important column is the client ID. Remaining sessions, visits and
        appointments arrive in separate files, and Mindbody uses the ID to attach each
        one to the right person. If Maria Lopez is client 1042 in the contact file and
        client M-1042 in the class-pack file, her sessions have no reliable match. Use
        one unique ID per client and keep it identical in every file.
      </p>
      <p>
        A complete Mindbody client data migration is more than the contact list,
        though. The import creates the profile. The balances, bookings and billing
        attached to that profile each follow their own rules.
      </p>

      <h3 id="memberships-and-class-packs">Memberships and class packs</h3>
      <p>
        Mindbody can convert the unused balance on a class pack, but it does not
        recreate the product you sold. You build your pricing options and contracts in
        Mindbody first.
      </p>
      <p>
        It helps to know how Mindbody uses the terms. A pricing option is what gives a
        client access to a service, such as a drop-in, a 10-class pack or a month of
        unlimited classes. A contract is the agreement that bills a client on a
        schedule through autopay. What your old platform calls a
        &ldquo;membership&rdquo; may need one or both.
      </p>
      <p>
        Remaining sessions are what the client has left to use. Example: a client
        bought a 10-class pack and has attended four classes. The balance to bring
        over is six sessions, along with the date the pack became active and its
        expiration date. If your file has no expiration date or duration, Mindbody
        asks for one it can apply to all imported items, so fill in the real dates if
        clients bought under different terms.
      </p>
      <p>
        <strong>Active memberships need a direct question.</strong> Mindbody&apos;s
        July 2026 FAQ lists memberships as a mapped type, but its September 2026
        process article lists only future appointments, remaining sessions and autopay
        contracts. Ask your specialist which of your memberships will convert, and in
        what form.
      </p>
      <p>
        <strong>If you have fewer than 400 records, plan on manual entry.</strong>{' '}
        Mindbody&apos;s documented method is to create the matching pricing option and
        a payment method with a name such as &ldquo;Old Software,&rdquo; then record
        the earlier sale with its original date and the sessions that remain. That
        article mentions an import for 200 or more records, while the conversion
        articles set the minimum for remaining sessions at 400. If you fall between the
        two, ask.
      </p>
      <p>
        Introductory offers also need to be set up as pricing options. We found no
        confirmation that Mindbody can import who has already used one, so save that
        list if you limit intro offers to new clients.
      </p>

      <h3 id="bookings-and-attendance">Bookings and attendance history</h3>
      <p>
        Upcoming appointments can be mapped into Mindbody once your account is fully
        configured. Upcoming class bookings may be possible, but the scope needs
        confirming.
      </p>
      <p>
        <strong>Appointments.</strong> Mindbody matches each old appointment to a
        service category and appointment type in your new setup, then places it on the
        provider&apos;s schedule. The provider&apos;s name must match your Mindbody
        staff list exactly. &ldquo;Jen Park&rdquo; in the file will not match
        &ldquo;Jennifer Park&rdquo; in Mindbody.
      </p>
      <p>
        <strong>Classes.</strong> You create the class schedule yourself.
        Mindbody&apos;s FAQ lists &ldquo;future classes&rdquo; as a mapped type but
        gives no field details, so ask whether that includes individual client
        bookings. If you can&apos;t get confirmation, plan to rebook clients by hand
        for at least the first two weeks.
      </p>
      <p>
        <strong>Attendance history.</strong> Past visits can appear on client
        profiles, which helps staff see how long someone has been coming. They will
        not feed your Mindbody reports. Each visit needs a start and end time, although
        Mindbody accepts a generic time if you don&apos;t have the real one.
      </p>
      <p>
        <strong>Waitlists, cancellations and no-shows.</strong> The available
        documentation does not confirm whether these convert. Contact waitlisted
        clients directly, and archive cancellation and no-show records if you use them
        to apply your policies.
      </p>

      <h3 id="staff-services-settings">Staff, services and business settings</h3>
      <p>
        Plan to set these up by hand. They do not appear in Mindbody&apos;s list of
        convertible data:
      </p>
      <ul>
        <li>Services, classes and service categories</li>
        <li>Staff profiles, locations and resources such as rooms</li>
        <li>Class schedules and appointment availability</li>
        <li>Booking windows, cancellation rules and late-cancel policies</li>
      </ul>
      <p>
        Treat this as a configuration project, not a file import. It is also a good
        time to leave old problems behind. If your system has 14 pricing options and
        staff only sell five of them, build the five.
      </p>

      <h3 id="what-mindbody-does-not-import">
        What Mindbody does not import
      </h3>
      <p>
        Mindbody says it does not convert historical sales records, SOAP notes or
        videos, and its Data Services team cannot opt clients in to marketing messages
        during a conversion. Several other items are not mentioned in its
        documentation, which means they are unconfirmed, not impossible.
      </p>

      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Status</th>
            <th>What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sales and payment history</td>
            <td>Not converted</td>
            <td>
              Export full reports for accounting, tax and year-on-year comparison
            </td>
          </tr>
          <tr>
            <td>SOAP notes</td>
            <td>Not converted</td>
            <td>
              Keep a secure archive that meets your record-keeping obligations
            </td>
          </tr>
          <tr>
            <td>Videos</td>
            <td>Not converted</td>
            <td>Save the original files outside the old platform</td>
          </tr>
          <tr>
            <td>Marketing consent</td>
            <td>Not converted</td>
            <td>Keep proof of past consent and plan a new opt-in campaign</td>
          </tr>
          <tr>
            <td>Services, classes, pricing options and membership types</td>
            <td>Manual</td>
            <td>Build them in Mindbody before any mapping</td>
          </tr>
          <tr>
            <td>
              Staff, locations, resources, schedules and booking rules
            </td>
            <td>Manual</td>
            <td>Document the current setup, then rebuild what you still need</td>
          </tr>
          <tr>
            <td>Introductory offers</td>
            <td>Manual</td>
            <td>
              Recreate them, and archive the list of clients who have used one
            </td>
          </tr>
          <tr>
            <td>Custom fields, tags and client types</td>
            <td>Not confirmed</td>
            <td>
              Ask Mindbody. A general note may hold the few details staff rely on.
            </td>
          </tr>
          <tr>
            <td>Active or inactive client status</td>
            <td>Not confirmed</td>
            <td>Ask how inactive clients will appear</td>
          </tr>
          <tr>
            <td>Signed waivers</td>
            <td>Not confirmed</td>
            <td>Keep signed copies and ask whether clients need to sign again</td>
          </tr>
          <tr>
            <td>Photos and documents</td>
            <td>Not confirmed</td>
            <td>Download and archive them</td>
          </tr>
          <tr>
            <td>Waitlists, cancellations and no-shows</td>
            <td>Not confirmed</td>
            <td>Contact waitlisted clients and archive the rest</td>
          </tr>
          <tr>
            <td>Refund records and invoices</td>
            <td>Not confirmed</td>
            <td>Treat them as sales history and archive them</td>
          </tr>
        </tbody>
      </table>

      <p>
        Waivers deserve particular care. Mindbody&apos;s switching playbook mentions
        waivers and purchase history among the data that can move, but the support
        articles do not list waivers and say plainly that historical sales records are
        not converted. Follow the support articles unless your specialist confirms
        otherwise in writing.
      </p>
      <p>
        The practical result is that your Mindbody reports start fresh. In your first
        January on the new system, you won&apos;t be able to run last January&apos;s
        revenue in Mindbody for comparison. Save those reports before you lose access.
        For how long to keep financial, health or consent records, check the rules that
        apply to your business or ask your accountant or attorney.
      </p>

      <h2 id="recurring-payments-and-saved-cards">
        What happens to recurring payments and saved cards?
      </h2>
      <p>
        Recurring billing does not move as one item. A single autopay member involves
        three separate things, and each has its own rule:
      </p>
      <ol>
        <li>
          <strong>Historical financial records.</strong> These are the payments the
          member has already made. Mindbody does not convert them.
        </li>
        <li>
          <strong>Payment credentials.</strong> This is the card or bank account on
          file. It can move only if your old provider releases the data in a usable
          form.
        </li>
        <li>
          <strong>The contract and autopay schedule.</strong> This is what the member
          agreed to pay, and when. It is a mapped conversion with a 400-record
          minimum, or a manual rebuild.
        </li>
      </ol>
      <p>
        So a member&apos;s card could arrive without a billing schedule, or a schedule
        could be ready with no card to charge. Check both for every recurring member.
      </p>

      <h3 id="can-saved-cards-be-moved">Can saved cards be moved to Mindbody?</h3>
      <p>
        Sometimes. Mindbody lists stored card and bank details as convertible, but
        says it needs unencrypted data from your previous provider and that not every
        provider is willing or able to supply it. Where the data is available,
        Mindbody provides a secure FTP upload so that it isn&apos;t sent by email.
      </p>
      <p>
        <strong>Protect card data.</strong> Never export, email or store full card
        numbers in an ordinary spreadsheet. Ask your old provider, its payment
        processor and Mindbody to agree on a secure transfer route between them, and
        avoid having the file pass through your studio&apos;s computers or inboxes.
      </p>
      <p>Three questions will usually settle whether your cards can move:</p>
      <ul>
        <li>
          <strong>To your old provider:</strong> Will you release stored card and bank
          data to our new processor, how is it protected, and is there a fee?
        </li>
        <li>
          <strong>To your old processor:</strong> What does the receiving company need
          to prove? As one example, Stripe sends card data only to a processor that
          meets PCI DSS Level 1, the strictest validation level in the card
          industry&apos;s security standard. It encrypts the file with the receiving
          processor&apos;s PGP key and leaves subscriptions out of the export.
        </li>
        <li>
          <strong>To Mindbody:</strong> Can you accept an encrypted transfer directly
          from our processor into our new payments account?
        </li>
      </ul>
      <p>
        The last question matters because Mindbody&apos;s article describes only the
        unencrypted route. We found no confirmation of a direct processor-to-processor
        alternative. The available documentation also doesn&apos;t confirm that payment
        tokens, the reference codes some systems store in place of card numbers, can
        be transferred.
      </p>
      <p>
        If the cards can&apos;t move, ask members to add a payment method to their new
        account before their first Mindbody billing date. Keep a list of who
        hasn&apos;t done it, and start with the members who bill first.
      </p>

      <h3 id="move-autopay-members">
        How to move autopay members without double billing
      </h3>
      <p>
        Give every member one last billing date in the old system and one first billing
        date in Mindbody, and stop the old schedule before you start the new one.
        Double charges happen when both systems hold an active schedule for the same
        person.
      </p>
      <p>
        <strong>Example:</strong> a member pays $129 on the 15th of each month and your
        switch is planned for March 1. February 15 is the last charge in the old
        system. March 15 is the first charge in Mindbody. The old schedule is ended
        after the February payment clears and before the Mindbody autopay is switched
        on.
      </p>
      <p>
        Put every recurring member in one list with their contract name, amount, last
        old-system date, first Mindbody date and payment method status. That list
        becomes your billing control sheet through launch. It should never contain card
        numbers.
      </p>
      <p>
        If you have fewer than 400 autopay schedules, Mindbody documents a manual
        method for contracts. In outline:
      </p>
      <ol>
        <li>Create the contract in Mindbody.</li>
        <li>
          Create an &ldquo;Old Software&rdquo; payment method for sales that were
          already paid elsewhere.
        </li>
        <li>
          Resell the contract with the member&apos;s original start date, putting
          today&apos;s total on the Old Software method and choosing the real payment
          method for future autopays.
        </li>
        <li>
          Open the member&apos;s autopay schedule and remove the payments they have
          already made. In Mindbody&apos;s example, a client who has paid for three
          months of a 12-month contract has the first three scheduled autopays removed.
        </li>
      </ol>
      <p>
        Step 4 is the one that prevents double billing. If the original start date is
        in the past and nobody removes the paid installments, the schedule still
        includes them.
      </p>
      <p>
        Two agreements may also need attention. Mindbody says that if the contract
        terms differ in any way, the client should agree to the new terms and confirm a
        new start date. For bank payments, its ACH guidance calls for a signed
        authorization on file. Don&apos;t assume that an authorization collected under
        your old system still covers the new setup. Ask your processor or attorney.
      </p>
      <p>
        You will also need a merchant account before any autopay can run. Our guide to{' '}
        <a href="/blog/mindbody-payments-processing-fees">
          Mindbody payments and processing fees
        </a>{' '}
        covers how processing works and what it costs.
      </p>

      <h2 id="prepare-current-platform">
        Prepare your current platform for the move
      </h2>
      <p>
        Start by finding out what your current software will actually give you. A
        client list that downloads cleanly tells you nothing about whether memberships,
        bookings or billing data will come out too, or whether Mindbody will accept
        them.
      </p>

      <h3 id="what-you-can-export">
        What you can export from common studio platforms
      </h3>
      <p>
        Most studio platforms can export client lists and reports, but permissions,
        formats and fees vary. This table shows what each provider&apos;s published
        material says.
      </p>

      <table>
        <thead>
          <tr>
            <th>Moving from</th>
            <th>Documented export</th>
            <th>Watch for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>WellnessLiving</td>
            <td>Reports to CSV, Excel or PDF</td>
            <td>
              Staff need the export permission. Customized reports include only the
              columns you selected.
            </td>
          </tr>
          <tr>
            <td>Vagaro</td>
            <td>Customer list to Excel or PDF</td>
            <td>
              Only the owner can export it. Vagaro advises exporting before you cancel.
            </td>
          </tr>
          <tr>
            <td>Zen Planner</td>
            <td>
              Terms from its parent company, Daxko, section 5(h), describe an export in
              an industry-standard format after termination
            </td>
            <td>
              The export carries a fee and depends on all fees due being paid. Check
              your own agreement for notice and early-termination charges.
            </td>
          </tr>
          <tr>
            <td>Mariana Tek</td>
            <td>
              A list of reports to run when leaving, covering customers, memberships,
              credits, reservations, gift cards and recurring fees
            </td>
            <td>The page does not mention card transfer</td>
          </tr>
          <tr>
            <td>Pike13</td>
            <td>Report data to Excel or CSV</td>
            <td>Financial reports are limited to owners and staff they authorize</td>
          </tr>
          <tr>
            <td>Glofox</td>
            <td>Client list to CSV</td>
            <td>Filters depend on your package</td>
          </tr>
          <tr>
            <td>ClubReady</td>
            <td>Active Members report to CSV, Excel or PDF</td>
            <td>Needs an admin login or reporting permissions</td>
          </tr>
          <tr>
            <td>Spreadsheets</td>
            <td>Already in or near an accepted format</td>
            <td>
              Often have no unique client ID, which sessions, visits and appointments
              depend on
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        We didn&apos;t find a confirmed direct migration integration between Mindbody
        and any of these platforms. We also couldn&apos;t confirm membership, booking
        and financial exports for every one. Being able to export a file does not mean
        Mindbody can import it.
      </p>
      <p>
        Ask your current provider for three things in writing: a full list of the data
        they will release, the format it comes in, and any fee or deadline that applies
        once you give notice. If you only have PDF reports, ask for CSV or Excel. PDF
        is not on Mindbody&apos;s list of accepted formats.
      </p>

      <h3 id="clean-up-data">Clean up your data before the export</h3>
      <p>
        Clean your data in the old system, before the export. Mistakes that travel into
        Mindbody are harder to spot there, because everything looks new.
      </p>
      <p>
        <strong>What Mindbody&apos;s guidance asks for</strong>
      </p>
      <ul>
        <li>First name, last name and country for every client</li>
        <li>One email address per client</li>
        <li>
          A client ID that matches across the client, session, visit and appointment
          files
        </li>
        <li>Start and end times for past visits</li>
        <li>An expiration date or duration for remaining sessions</li>
        <li>Staff names that match your Mindbody setup exactly</li>
        <li>Incomplete or inaccurate data left out of the conversion</li>
      </ul>
      <p>
        <strong>What we recommend on top of that</strong>
      </p>
      <ul>
        <li>Merge duplicate clients and keep one ID for each person.</li>
        <li>
          Correct missing or invalid emails and phone numbers, starting with active
          clients. Email matters most, because clients will need it to access their new
          account.
        </li>
        <li>
          Standardize names so that &ldquo;Liz&rdquo; and &ldquo;Elizabeth&rdquo;
          don&apos;t become two people.
        </li>
        <li>
          Leave out lapsed memberships and expired packs, but keep an archived copy.
        </li>
        <li>
          Check session balances against recent visits. A pack that shows six sessions
          should agree with the client&apos;s last few check-ins.
        </li>
        <li>
          Map old membership names to new ones. If &ldquo;Unlimited,&rdquo;
          &ldquo;Unlimited 2023&rdquo; and &ldquo;Unlimited Founders&rdquo; now give
          the same access, decide which single Mindbody pricing option or contract
          replaces them, and note anyone whose price differs.
        </li>
        <li>
          Resolve duplicate payment records in the old system instead of importing
          them.
        </li>
        <li>Skip former staff and retired services when you rebuild.</li>
        <li>
          Keep evidence of marketing consent and plan the opt-in campaign now. Mindbody
          provides email templates for it.
        </li>
        <li>
          Review long or sensitive notes and carry over only what staff still need.
        </li>
      </ul>
      <p>
        Good Mindbody data cleanup at this stage is mostly about deciding what not to
        bring. If you already have a Mindbody site and need to tidy that instead, our{' '}
        <a href="/blog/mindbody-account-cleanup-checklist">
          checklist shows how to clean up a live Mindbody account
        </a>
        .
      </p>

      <h2 id="how-the-process-works">
        How the Mindbody data migration process works
      </h2>
      <p>
        Mindbody calls this process a &ldquo;conversion,&rdquo; so use that word when
        you speak to its team. The order matters, because mapped data can only be
        matched to a setup that already exists:
      </p>
      <ol>
        <li>
          Count your records by type and decide what to convert, enter by hand or
          archive.
        </li>
        <li>
          Request the conversion on your first onboarding call, and get the scope and
          any fees in writing.
        </li>
        <li>Configure Mindbody.</li>
        <li>Set up payment processing and agree on the route for saved cards.</li>
        <li>Clean and map your data, then send it as a single data set.</li>
        <li>Log every change made after the export.</li>
        <li>Check the import against your old system.</li>
        <li>
          Enter the logged changes, train your team, go live and watch the first
          billing run.
        </li>
      </ol>

      <table>
        <thead>
          <tr>
            <th>Step</th>
            <th>What happens</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1. Count and plan</td>
            <td>Records by type: convert, enter by hand or archive</td>
          </tr>
          <tr>
            <td>2. Request conversion</td>
            <td>On the first onboarding call, before the site is live</td>
          </tr>
          <tr>
            <td>3. Configure Mindbody</td>
            <td>Services, pricing options, contracts, staff, schedules</td>
          </tr>
          <tr>
            <td>4. Set up payments</td>
            <td>Processing account and a secure route for saved cards</td>
          </tr>
          <tr>
            <td>5. Clean, map, send</td>
            <td>One data set in Mindbody&apos;s import template</td>
          </tr>
          <tr>
            <td>6. Log every change</td>
            <td>Anything after the export must be entered by hand</td>
          </tr>
          <tr>
            <td>7. Check the import</td>
            <td>Totals first, then sample accounts and all autopays</td>
          </tr>
          <tr>
            <td>8. Go live</td>
            <td>Enter logged changes, train staff, watch the first billing run</td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>
          Mindbody data migration: from export to go-live. Highlighted: the two steps
          with the least room for a late start.
        </em>
      </p>

      <h3 id="configure-mindbody-first">Configure Mindbody first</h3>
      <p>
        Complete your Mindbody account setup before you send appointment data.
        Mindbody says the software must be completely set up before it imports future
        appointments, because each one has to match a service category, an appointment
        type and a staff member that already exist.
      </p>
      <p>
        A sensible build order is locations, staff, service categories, services,
        pricing options, contracts, then schedules and availability. Contracts come
        after pricing options because a contract bills for the pricing options inside
        it. Our guide explains how to{' '}
        <a href="/blog/mindbody-memberships-class-packs-contracts">
          set up memberships and class packs
        </a>{' '}
        so that your old products have somewhere to land.
      </p>
      <p>
        While you build, keep a mapping sheet with two columns: the old name and the
        new name. You will need it for memberships, appointment types and staff.
      </p>

      <h3 id="send-data-log-changes">Send your data and log every change</h3>
      <p>
        After you request a Mindbody data conversion, Mindbody emails you information
        about the process and a data import template. You then submit one data set and
        answer the Data Services team&apos;s questions before the import runs. Because
        it is a single submission, check the files first: count the rows, confirm that
        IDs match across files and look for blank required fields.
      </p>
      <p>
        The data you send is a snapshot. Mindbody says updates made after it receives
        your data are not included and must be entered manually once your site is
        running. Your studio will keep selling, booking and teaching in the meantime,
        so the file is out of date from the day you send it.
      </p>
      <p>Start a change log the moment you export, and record:</p>
      <ul>
        <li>New clients and changed contact details</li>
        <li>New sales, including class packs and gift cards</li>
        <li>Visits and attendance, especially those that use up a session</li>
        <li>Membership starts, freezes, upgrades and cancellations</li>
        <li>New, moved or canceled appointments</li>
        <li>Failed payments, refunds and billing changes</li>
      </ul>
      <p>
        <strong>Example:</strong> a client has six sessions left when you export on
        Monday. She attends on Tuesday and Thursday. The import shows six, but the
        correct balance is four. Without a log, the studio gives away two classes and
        nobody notices.
      </p>
      <p>
        You can shorten the log with a short data freeze, a period when you stop
        non-essential changes such as membership edits and new gift card designs. Few
        studios can stop selling altogether, so keep the log going even during a
        freeze.
      </p>

      <h3 id="check-imported-data">Check the imported data</h3>
      <p>
        Don&apos;t assume that a Mindbody import is correct because it finished.
        Compare the old system with the new one in two passes.
      </p>
      <p>
        <strong>Pass one: totals.</strong> Compare the number of clients, active class
        packs, upcoming appointments and autopay schedules, plus the total value of
        account credit and gift cards. If you sent 1,240 clients and see 1,212, find
        the missing 28 before you go further.
      </p>
      <p>
        <strong>Pass two: individual accounts.</strong> Open a sample of client
        profiles side by side. Pick the awkward ones, not the easy ones:
      </p>
      <ul>
        <li>A parent with two linked children</li>
        <li>A client with a part-used pack, and one whose pack has just expired</li>
        <li>A client with account credit, and one who owes money</li>
        <li>A gift card holder</li>
        <li>A frozen member</li>
        <li>A client with appointments booked with two different providers</li>
      </ul>
      <p>
        Check profile details, family links, remaining sessions, expiration dates,
        balances, bookings, autopay amounts and, where they were transferred, payment
        methods. For recurring billing, don&apos;t sample. Check every autopay member
        against your billing control sheet.
      </p>
      <p>
        Remember that converted balances don&apos;t show up in most Mindbody reports.
        Check gift cards at the Point of Sale screen, and check credit and remaining
        sessions on the client&apos;s Account Details screen. If something looks wrong,
        contact your data conversion specialist immediately, as Mindbody advises.
      </p>

      <h2 id="how-long-does-it-take">How long does moving to Mindbody take?</h2>
      <p>
        Mindbody says a full move typically takes about 30 days for a single location.
        The data conversion itself is only one part of that. A basic conversion takes 3
        to 5 business days once its scope is confirmed.
      </p>

      <table>
        <thead>
          <tr>
            <th>Stage</th>
            <th>Published timing</th>
            <th>Source and limits</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Whole move, one location</td>
            <td>Typically about 30 days</td>
            <td>
              Mindbody&apos;s 2026 switching playbook. Several locations may need
              longer.
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}