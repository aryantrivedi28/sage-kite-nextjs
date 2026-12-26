/**
 * Article body for /blog/bloomerang-thank-you-emails-receipts. Kept in its own
 * file because it is long; post.tsx points `content` at it.
 */
export default function BloomerangThankYouEmailsReceiptsArticle() {
  return (
    <>
      <p>
        Bloomerang thank you emails and Bloomerang tax receipts can both go out
        automatically, but they are separate messages with separate triggers and
        settings. Receipts follow a processed online payment, while thank-you wait
        until you publish an automation in Journey Automation, and some gifts still
        need a person.
      </p>
      <ul>
        <li>
          <strong>Automatic:</strong> Bloomerang CRM forms send a confirmation email
          after an online gift. Bloomerang Fundraising sends its own receipts.
        </li>
        <li>
          <strong>Needs setup:</strong> automated thank-you emails, custom wording
          and, in older CRM accounts, receipts for recurring and other scheduled
          payments.
        </li>
        <li>
          <strong>Needs staff:</strong> receipts for cash, check and in-kind gifts,
          thank-yous to organizations, letters, donors without an email address, and
          year-end statements.
        </li>
      </ul>
      <p>
        This guide covers two products. Bloomerang CRM is the donor database, with its
        own online giving forms. Bloomerang Fundraising, formerly Qgiv, is the online
        fundraising product. Each has its own email settings, so changing a receipt in
        one does nothing in the other. If you are still building your account, start
        with the full Bloomerang setup steps.
      </p>
      <p>
        <em>
          Last checked: December 24, 2026. We checked these details against
          Bloomerang&apos;s help articles, not in a live account, and menu labels can
          differ between account layouts.
        </em>
      </p>

      <h2 id="which-emails-donor-receives">
        Which Bloomerang Emails Does a Donor Receive?
      </h2>
      <p>
        A Bloomerang CRM donor can receive three kinds of email about a gift: a form
        confirmation, an online payment confirmation receipt and an acknowledgement.
        Bloomerang describes them as different messages with different triggers.
      </p>

      <table>
        <thead>
          <tr>
            <th>Bloomerang CRM email</th>
            <th>What triggers it</th>
            <th>Is it automatic?</th>
            <th>Purpose setting</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Form confirmation email</td>
            <td>A supporter submits a CRM giving or event form</td>
            <td>Yes, a default version is sent</td>
            <td>
              Receipt by default; a custom email can be Receipt or Acknowledgement
            </td>
          </tr>
          <tr>
            <td>Online payment confirmation receipt</td>
            <td>
              The CRM processes a scheduled payment, or staff process a one-time
              card, EFT or digital wallet payment
            </td>
            <td>Yes, when Automatic Receipting is on</td>
            <td>Receipt</td>
          </tr>
          <tr>
            <td>Acknowledgement</td>
            <td>
              A published automation, a scheduled email, or staff sending an email or
              letter
            </td>
            <td>Only after setup</td>
            <td>Acknowledgement</td>
          </tr>
        </tbody>
      </table>

      <p>
        A receipt tells the donor the payment went through. An acknowledgement is the
        thank-you. For a one-time gift on a CRM form, the form confirmation also serves
        as the payment receipt, so the donor should not expect a second one.
      </p>
      <p>
        Purpose is the setting that separates them inside Bloomerang CRM. Sending an
        email with the Acknowledgement purpose marks the gift as acknowledged. Sending
        one with the Receipt purpose does not, which is why a gift can be received and
        still appear on your list of people to thank.
      </p>

      <h2 id="one-gift-two-emails">One gift, two separate emails in Bloomerang CRM</h2>
      <p>
        The receipt follows the payment. The thank-you follows the gift record.
      </p>

      <table>
        <thead>
          <tr>
            <th>Lane</th>
            <th>What happens</th>
            <th>Outcome</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Receipt lane</td>
            <td>
              Online payment (card, EFT or digital wallet) → Confirmation or receipt
              (form email or payment receipt)
            </td>
            <td>Receipt sent; gift is not marked as acknowledged</td>
          </tr>
          <tr>
            <td>Thank-you lane (needs a published automation)</td>
            <td>
              Gift recorded (entered, imported or synced) → 24-hour hold (fix errors,
              merge duplicates) → Eligibility check (active individual, dated in last
              30 days, fits filters)
            </td>
            <td>Thank-you sent; gift is marked as acknowledged</td>
          </tr>
          <tr>
            <td>Staff follow-up</td>
            <td>
              Letter, scheduled email or phone call for organizations, donors without
              an email address, and gifts outside the automation rules
            </td>
            <td>Manual completion</td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>
          Applies to Bloomerang CRM. Bloomerang Fundraising sends its own receipts.
          Based on Bloomerang help articles checked December 24, 2026.
        </em>
      </p>

      <p>
        In Bloomerang CRM, the receipt and the thank-you are triggered separately.
      </p>

      <h2 id="crm-vs-fundraising">How Bloomerang CRM and Bloomerang Fundraising differ</h2>

      <table>
        <thead>
          <tr>
            <th>Situation</th>
            <th>Bloomerang CRM</th>
            <th>Bloomerang Fundraising</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Online gift</td>
            <td>Form confirmation email</td>
            <td>Its own Standard Donation receipt, enabled by default</td>
          </tr>
          <tr>
            <td>Each later recurring payment</td>
            <td>Payment receipt, if Automatic Receipting is on</td>
            <td>Recurring Donation Billed receipt</td>
          </tr>
          <tr>
            <td>Automated thank-you</td>
            <td>Journey Automation, sent separately from the receipt</td>
            <td>Thank-you wording can go inside the receipt</td>
          </tr>
          <tr>
            <td>Failed recurring payment</td>
            <td>Staff are alerted; no donor email is documented</td>
            <td>Donor receives a Decline/Error email</td>
          </tr>
          <tr>
            <td>Refund</td>
            <td>No refund receipt</td>
            <td>Refund receipt available</td>
          </tr>
          <tr>
            <td>Resend a receipt</td>
            <td>No resend button documented; a sent copy can be viewed</td>
            <td>Re-send Email Receipt button</td>
          </tr>
          <tr>
            <td>Year-end statement</td>
            <td>Prior-Year Giving Statement</td>
            <td>Not confirmed in the pages we reviewed</td>
          </tr>
        </tbody>
      </table>

      <p>
        Two other names cause confusion. Bloomerang Volunteer has email automations
        for shifts, signups, welcomes and birthdays, and its documentation does not
        mention donation receipts. Kindful has separate settings and a separate help
        site, so its instructions do not apply here.
      </p>

      <h2 id="automatic-thank-you-emails">
        Does Bloomerang Automatically Send Thank-You Emails?
      </h2>
      <p>
        Yes, Bloomerang CRM automatically sends thank-you emails once you publish a
        donation automation in Journey Automation. It waits 24 hours after a gift is
        created, checks whether the donor qualifies, and then sends your email. Without
        an automation or a scheduled email, an online donor gets only the confirmation
        or receipt.
      </p>
      <p>
        The 24-hour hold is there to give staff time to correct a gift or merge a
        duplicate donor before anything goes out. Changes made during the hold count.
        It also means that a thank-you missing on the same afternoon is not a fault.
      </p>
      <p>
        Journey Automation in Bloomerang works forward from the moment you publish. It
        will not go back and thank donors whose gifts came before that.
      </p>

      <h3 id="first-recurring-next">
        First gifts, new recurring gifts and next gifts
      </h3>
      <p>
        Bloomerang&apos;s acknowledgement quickstart builds three automations, each
        with its own entry source (the event that lets a donor in):
      </p>
      <ul>
        <li>
          <strong>First Ever Donation:</strong> the donor&apos;s first payment to you.
        </li>
        <li>
          <strong>Initial Recurring Donation:</strong> the first payment on a new
          recurring schedule.
        </li>
        <li>
          <strong>Next Donation:</strong> qualifying payments after those, including
          later recurring payments.
        </li>
      </ul>
      <p>
        The standard license includes three running automations, so this setup uses
        all of them. If you also want a birthday or lapsed-donor journey, you need to
        pause something or ask about the unlimited upgrade. The pages we reviewed do
        not give its price.
      </p>
      <p>
        First Ever Donation takes priority over every other donation automation. In
        practice, someone whose very first gift is a monthly one should get your
        first-gift email, not your new-monthly-donor email. Write the first-gift
        message so it suits both.
      </p>
      <p>
        You can filter donation automations by amount, fund, campaign and appeal. Next
        Donation can also filter by donation type. That lets you thank a $1,000 donor
        differently from a $25 donor, or send building-fund donors their own message.
        Filters only work if gifts are coded consistently, so settle your fund,
        campaign and appeal coding first.
      </p>

      <h3 id="which-donors-left-out">Which donors and gifts are left out?</h3>
      <p>
        Donation automations accept online, manually entered, imported and synced
        gifts. They leave out:
      </p>
      <ul>
        <li>
          <strong>Organizations.</strong> Only individual constituents
          (Bloomerang&apos;s word for the people and organizations in your database)
          can enter.
        </li>
        <li>Inactive and deceased constituents.</li>
        <li>
          Gifts dated more than 30 days ago. A check entered late with its original
          date can miss the window.
        </li>
        <li>Gifts that do not match your filters.</li>
      </ul>
      <p>
        The 30-day rule matters when you are importing past gifts into Bloomerang. Old
        gifts will not trigger a thank-you, but recent ones can, even if your previous
        system already sent one.
      </p>
      <p>
        <strong>Not confirmed:</strong> Bloomerang&apos;s documentation does not say
        what an automation does with an eligible donor who has no email address, or
        whether a gift already marked as acknowledged is kept out. Test both before you
        depend on either.
      </p>

      <h2 id="receipts-online-gifts">
        How Do Bloomerang Donation Receipts Work for Online Gifts?
      </h2>
      <p>
        Bloomerang sends donation receipts for online gifts, but which receipt goes out
        depends on where the gift was made.
      </p>
      <p>
        On a Bloomerang CRM form, the form&apos;s confirmation email goes out after the
        supporter submits it. For a one-time gift, that email is the Bloomerang
        donation receipt. You can keep the default or select a custom email for each
        form.
      </p>
      <p>
        For payments processed inside the CRM, the online payment confirmation receipt
        covers card, EFT (bank transfer) and saved digital wallet payments. These
        include later recurring payments, pledge payments and one-time gifts that staff
        process. This feature is on by default only for accounts created on or after
        November 7, 2024. In an older account, check that someone turned it on.
      </p>
      <p>
        The default payment receipt shows the date processed, the amount including any
        fees, the payment type, the processor and the last four digits of the card or
        bank account. The amount charged is not always the tax-deductible amount. If a
        $100 event payment included a $25 dinner, staff should record the $25 as
        non-deductible. Acknowledgement emails and letters can then show the total,
        non-deductible and deductible amounts.
      </p>
      <p>
        On a Bloomerang Fundraising form, Fundraising sends the receipt. Standard
        donation forms share a set of organization-wide receipts, and individual forms
        can have their own versions. Peer-to-peer and auction emails are configured
        separately.
      </p>

      <h2 id="what-monthly-donors-receive">What Do Monthly Donors Receive?</h2>
      <p>
        A monthly donor in Bloomerang CRM can receive a receipt for each payment and,
        depending on one filter, a thank-you for each payment as well.
      </p>
      <p>
        <strong>When the gift is set up.</strong> The form confirmation shows the first
        payment date, amount and frequency. After the hold, the donor can receive a
        thank-you from First Ever Donation or Initial Recurring Donation.
      </p>
      <p>
        <strong>At each later payment.</strong> The donor receives a payment receipt if
        Automatic Receipting is on. The payment can also enter Next Donation, because
        the quickstart keeps every donation type selected, including Recurring Payment.
      </p>
      <p>
        Here is what that means over a year, using a made-up donor who gives $25 a
        month:
      </p>

      <table>
        <thead>
          <tr>
            <th>Next Donation setting</th>
            <th>Receipts</th>
            <th>Thank-yous</th>
            <th>Approximate total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Recurring Payment selected</td>
            <td>12</td>
            <td>12</td>
            <td>24 emails</td>
          </tr>
          <tr>
            <td>Recurring Payment cleared</td>
            <td>12</td>
            <td>1</td>
            <td>13 emails</td>
          </tr>
        </tbody>
      </table>

      <p>
        Neither setting is wrong. Some nonprofits want to say thank you every month. If
        that feels like too much, clear Recurring Payment and plan a less frequent
        touch, such as an impact update. Bloomerang suggests a scheduled email for
        acknowledging a recurring schedule as a whole. Decide on purpose, because the
        quickstart decides for you if you don&apos;t.
      </p>
      <p>
        Bloomerang&apos;s articles disagree about the first payment. One says the form
        confirmation covers the first recurring payment. Another says a donor whose
        first payment is on the same day gets two emails, one for the schedule and one
        for the payment. Set up a small recurring gift that starts today and count what
        arrives.
      </p>
      <p>
        <strong>When a payment fails.</strong> Bloomerang CRM notifies staff, and its
        documentation does not describe an email to the donor. Bloomerang Fundraising
        does email the donor when a recurring payment is declined. If your recurring
        gifts run in the CRM, plan for staff to make contact. Our recurring gifts guide
        covers tracking failed and missed recurring gifts.
      </p>

      <h2 id="checks-cash-in-kind">
        What Happens With Checks, Cash and In-Kind Gifts?
      </h2>
      <p>
        Bloomerang CRM does not send an automatic receipt for cash, check, in-kind or
        third-party payments. An individual donor can still receive an automated
        thank-you, because a manually entered gift can qualify for a donation
        automation.
      </p>
      <p>
        So recording a check and thanking the donor are two separate jobs. When staff
        add a single gift, they can send an email or generate a letter as they save it,
        but the option is set to No unless they change it. If your automations are
        running, leave the email option at No for individual donors. Otherwise the
        donor may get one thank-you now and another after the hold.
      </p>
      <p>
        In-kind gifts need extra care. Bloomerang in kind donations count as $0 in
        donation automations, and they can still qualify. A donor who gave you a
        printer could receive an email thanking them for a &ldquo;donation&rdquo; that
        never mentions it, and a minimum-amount filter would leave them out completely.
        A separate thank-you that describes the item is usually better.
      </p>
      <p>
        Organizations cannot enter donation automations. Use a scheduled email, an
        individual email or a letter for business and foundation gifts.
      </p>
      <p>
        Donors without an email address need a letter or a phone call. We found nothing
        in Bloomerang&apos;s documentation to suggest that an automation switches to a
        letter by itself. Bloomerang letters can be generated one at a time, as a
        letter batch or through Batch Gift Entry.
      </p>
      <p>
        Batch Gift Entry is newer. Since December 4, 2026, staff can generate letters,
        send acknowledgement emails and mark gifts as acknowledged when they submit a
        batch. The same duplicate risk applies if an automation also covers those
        donors.
      </p>

      <h2 id="automate-vs-staff">
        What Can Bloomerang Automate and What Still Needs Staff?
      </h2>
      <p>
        Use this table to compare what should happen for each type of gift with what
        your donors receive today. &ldquo;Automation&rdquo; means a published donation
        automation in Bloomerang CRM.
      </p>

      <table>
        <thead>
          <tr>
            <th>Giving situation</th>
            <th>Receipt</th>
            <th>Thank-you</th>
            <th>What staff do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>One-time gift, CRM form</td>
            <td>Automatic: form confirmation</td>
            <td>Requires setup: automation</td>
            <td>Configure and test</td>
          </tr>
          <tr>
            <td>New recurring gift, CRM form</td>
            <td>
              Automatic: form confirmation; same-day first payments need a test
            </td>
            <td>Requires setup: automation</td>
            <td>Test the first payment</td>
          </tr>
          <tr>
            <td>Later recurring payment, CRM</td>
            <td>Automatic if Automatic Receipting is on</td>
            <td>
              Requires setup: Next Donation, unless Recurring Payment is cleared
            </td>
            <td>Choose the frequency; follow up on failures</td>
          </tr>
          <tr>
            <td>Online gift, Fundraising form</td>
            <td>Automatic: Fundraising sends it</td>
            <td>
              Requires setup: automation can run after the gift syncs to the CRM
            </td>
            <td>Keep the two messages distinct</td>
          </tr>
          <tr>
            <td>Cash or check, individual</td>
            <td>Manual in the CRM</td>
            <td>
              Requires setup: automation, if dated within 30 days
            </td>
            <td>Enter gifts promptly; send a receipt or letter if needed</td>
          </tr>
          <tr>
            <td>In-kind gift</td>
            <td>Manual in the CRM</td>
            <td>Can qualify at $0</td>
            <td>Send a message that describes the item</td>
          </tr>
          <tr>
            <td>Gift from an organization</td>
            <td>Depends on how it was paid</td>
            <td>Manual or scheduled; excluded from automations</td>
            <td>Assign an owner</td>
          </tr>
          <tr>
            <td>Gift on another platform</td>
            <td>Normally sent by that platform</td>
            <td>Possible after the gift syncs</td>
            <td>Decide which system thanks the donor</td>
          </tr>
          <tr>
            <td>Donor without email</td>
            <td>No email receipt</td>
            <td>Automation behavior not confirmed</td>
            <td>Letter or phone call</td>
          </tr>
          <tr>
            <td>Year-end statement, CRM</td>
            <td>Staff send or schedule it</td>
            <td>Separate from thank-you automations</td>
            <td>Set recipients, review skipped donors</td>
          </tr>
        </tbody>
      </table>

      <h2 id="setup-customize-acknowledgements">
        How to Set Up and Customize Bloomerang Acknowledgements
      </h2>
      <p>
        Set the purposes first, then the automations, then the receipts. In the CRM,
        Standard users need the Communications permissions to work with emails,
        automations and letters.
      </p>

      <h3 id="choose-email-purpose">Choose the right email purpose</h3>
      <p>
        Before you publish anything, open every email used as a form confirmation and
        check its Purpose:
      </p>
      <ul>
        <li>Use Receipt for form confirmations and payment receipts.</li>
        <li>Use Acknowledgement for thank-you emails only.</li>
      </ul>
      <p>
        If Journey Automation sends your thank-yous, Bloomerang advises setting custom
        form confirmations to Receipt so donors get one acknowledgement, not two.
      </p>
      <p>
        Keep the content different too. Bloomerang recommends putting the date and
        amount in receipts only. A thank-you that repeats &ldquo;$50 on March
        3&rdquo; can make a donor think they were charged twice. Save the thank-you for
        what the gift makes possible.
      </p>
      <p>To use a custom confirmation on a giving or event form:</p>
      <ol>
        <li>Create an email with the type Transaction.</li>
        <li>On the Details tab, set Purpose to Receipt.</li>
        <li>
          Open the form and choose your email in the Confirmation Email list. Only
          Receipt and Acknowledgement emails appear there.
        </li>
        <li>Save the form.</li>
      </ol>

      <h3 id="publish-automations">Publish thank-you automations in Journey Automation</h3>
      <ol>
        <li>
          Go to Communications &gt; Journey Automation and click New Automation. Name
          it and click Save.
        </li>
        <li>
          Click Choose an Entry Source. Under Donor Lifecycle &gt; Current Donors,
          select First Ever Donation and click Save.
        </li>
        <li>
          Click Add Step, then Send Email, then New Email. Choose a Bloomerang email
          template or copy an existing email.
        </li>
        <li>Set Purpose to Acknowledgement and Type to Constituent or Transaction.</li>
        <li>Click Save And, then Go to Journey Automation.</li>
        <li>Click Publish. A draft does nothing until you do.</li>
        <li>
          Repeat for Initial Recurring Donation and Next Donation. For Next Donation,
          decide whether Recurring Payment stays selected.
        </li>
      </ol>
      <p>
        Then turn off any scheduled acknowledgement emails the automations replace.
        Keep the ones that cover organizations.
      </p>

      <h3 id="enable-payment-receipts">Enable and customize payment receipts</h3>
      <p>
        These steps apply to card, EFT and digital wallet payments processed through
        Bloomerang CRM. They do not cover cash, checks or gifts processed elsewhere.
      </p>
      <ol>
        <li>
          Click Payments, then Payment Confirmation. If you do not see it, open the
          Payments Settings tab.
        </li>
        <li>Switch the toggle to Automatic Receipting On.</li>
        <li>
          For each receipt type, keep Bloomerang Default or choose a custom email with
          the Receipt purpose.
        </li>
        <li>Click Save.</li>
      </ol>
      <p>
        You can set the subject, From Name and From Email on a custom email. Test
        emails do not fill in merge fields (the placeholders for donor details), so use
        the preview and then make a small real gift to see the finished message.
      </p>

      <h3 id="customize-fundraising-receipts">
        Customize Bloomerang Fundraising receipts
      </h3>
      <p>These settings are in Bloomerang Fundraising, not the CRM:</p>
      <ul>
        <li>
          <strong>All standard donation forms:</strong> open the organization-level
          Fundraising menu, select Receipts, then Edit Receipt.
        </li>
        <li>
          <strong>One form:</strong> open the form and select Receipts.
        </li>
        <li>
          <strong>Peer-to-peer:</strong> open the campaign&apos;s Share Campaign
          section, then System Emails.
        </li>
      </ul>
      <p>
        Each receipt has a default and up to 10 custom versions. You can personalize
        them with tags such as %FirstName%, %Amount%, %Date% and %Restrict% (the fund).
        %DeductAmount% is available on event receipts. These tags belong to
        Fundraising, so do not paste them into CRM emails.
      </p>

      <h3 id="find-unacknowledged-gifts">Find gifts nobody has acknowledged</h3>
      <p>
        In a CRM transaction report, add the Acknowledgement Status filter and select
        No. For soft credits (recognition for a gift someone else paid), also filter
        Type to Soft Credit. Give one person this report every week. It will show
        organizations, late-entered checks and anything else the automations did not
        cover.
      </p>

      <h2 id="year-end-tax-receipts">
        Bloomerang Year-End Tax Receipts and Giving Statements
      </h2>
      <p>
        Bloomerang year end tax receipts are a separate job from thank-you automation.
        Each January, staff email a Prior-Year Giving Statement (also called a tax
        summary) from Bloomerang CRM, then mail letters to the donors that email could
        not reach.
      </p>
      <p>
        A donation receipt covers one payment. A giving statement summarizes a
        household&apos;s giving for the previous year. To email the statements:
      </p>
      <ol>
        <li>
          Go to Settings &gt; Organization &gt; Giving Statement. Add your logo and
          EIN, and decide whether to include soft credits and volunteer hours, which
          are on by default.
        </li>
        <li>
          Create an email with Purpose set to Receipt and Type set to Constituent.
        </li>
        <li>Insert the Prior-Year Giving Statement merge field.</li>
        <li>
          Under Recipients, change the filter from Constituent to Household. Include
          households with transactions dated during last year.
        </li>
        <li>Preview the email and review the recipients, including anyone skipped.</li>
        <li>Click Send, then Send Now or Schedule for Later.</li>
      </ol>
      <p>Watch for these four things:</p>
      <ul>
        <li>
          <strong>One statement per household.</strong> Only the head of household
          receives it, and it covers the whole household&apos;s giving.
        </li>
        <li>
          <strong>The link stays current.</strong> The emailed link always shows the
          latest data. A PDF that staff download is a snapshot.
        </li>
        <li>
          <strong>Some donors are skipped.</strong> Bloomerang skips donors without a
          valid email address. Its mailing guide also lists people whose email
          interests do not match, including some who unsubscribed. Check the skipped
          list and send those donors a letter.
        </li>
        <li>
          <strong>The standard letter report has a minimum.</strong> The Year-End Tax
          Report (Revenue) template includes households that gave at least $250 and
          leaves out in-kind and refunded gifts. A skipped donor who gave $100 will not
          be in it, so use the guide&apos;s separate steps for skipped recipients.
        </li>
      </ul>
      <p>
        In-kind gifts need their own letter. In the current instructions, one step
        names the revenue report where the in-kind report appears to be intended. Check
        which report is selected before you print.
      </p>

      <h3 id="tax-wording">What Bloomerang does not decide for you: tax wording</h3>
      <p>
        Bloomerang can send the message, but your nonprofit is responsible for what it
        says. The IRS says a donor needs a written acknowledgment to deduct a single
        contribution of $250 or more. It should include:
      </p>
      <ul>
        <li>your organization&apos;s name</li>
        <li>
          the amount of cash, or a description (not a value) of donated property
        </li>
        <li>
          whether you gave any goods or services in return, with a good-faith estimate
          of their value if you did
        </li>
      </ul>
      <p>
        IRS Publication 1771 says email is acceptable and one annual summary can cover
        several gifts. It also requires a written disclosure when a donor pays more
        than $75 partly as a gift and partly for goods or services, such as a gala
        ticket.
      </p>
      <p>
        The CRM&apos;s default payment receipt, as documented, does not list a
        goods-or-services statement among its contents. Do not assume that the default
        covers every gift. Ask a qualified tax or legal adviser to confirm your
        wording. This section is general information, not tax advice.
      </p>

      <h2 id="duplicate-or-missing-emails">
        Why Do Donors Receive Duplicate or Missing Emails?
      </h2>
      <p>
        Duplicates usually mean two settings, or two settings, are both thanking the
        donor. Missing emails usually mean everyone assumed something else was doing
        it.
      </p>
      <p>
        Five overlaps can produce more than one message for a single gift:
      </p>
      <ol>
        <li>
          A form confirmation is set to Acknowledgement while an automation also sends
          one.
        </li>
        <li>A scheduled, batch or manual email runs alongside an automation.</li>
        <li>
          Bloomerang Fundraising sends a receipt that reads like a thank-you, and then
          the CRM sends another.
        </li>
        <li>
          An outside platform thanks the donor, and the synced gift enters a CRM
          automation.
        </li>
        <li>
          A new recurring gift produces a schedule confirmation and a first-payment
          receipt.
        </li>
      </ol>
      <p>A receipt plus one thank-you is normal. Two thank-yous are not.</p>

      <h3 id="outside-platforms">When Fundraising or an external platform also emails the donor</h3>
      <p>
        The platform that takes the gift normally sends the receipt. Once the gift
        syncs to Bloomerang CRM, it can also qualify for a CRM thank-you.
      </p>
      <ul>
        <li>
          <strong>Bloomerang Fundraising:</strong> treat its email as the receipt and
          let the CRM send the thank-you. We found no statement on whether the sync
          marks gifts as acknowledged.
        </li>
        <li>
          <strong>Givebutter:</strong> sends automatic receipts. Its Default
          Acknowledgment Status controls how synced gifts are marked in Bloomerang.
        </li>
        <li>
          <strong>Fundraise Up:</strong> sends its own supporter emails, most of which
          can be turned off. It has an optional setting to mark donations as
          acknowledged.
        </li>
        <li>
          <strong>Donorbox:</strong> sends receipts by default and connects to
          Bloomerang through Zapier, a separate connector.
        </li>
        <li>
          <strong>Eventbrite:</strong> sends an order confirmation that serves as a
          receipt. A CRM thank-you becomes possible only if your Zapier connection
          creates a donation in Bloomerang.
        </li>
      </ul>
      <p>
        Do not rely on the acknowledged setting alone. Marking a synced gift as
        acknowledged updates its status in Bloomerang. Bloomerang does not say that
        this keeps the gift out of Journey Automation.
      </p>
      <p>
        A simple rule works better. For each giving channel, name one system that sends
        the receipt and one system that sends the thank-you. If an outside platform
        owns both, review whether those gifts should reach your automations at all.
        Filtering by fund, campaign or appeal can narrow what gets in, but the filters
        choose what to include. The channel therefore needs its own coding, and you
        still need to test it.
      </p>
      <p>
        Newsletters are a separate matter. Connecting Mailchimp or Constant Contact
        handles marketing email, not the receipts and acknowledgements covered here.
      </p>

      <h2 id="common-problems">Common Bloomerang receipt and thank-you problems</h2>
      <p>
        Unless the table says Fundraising, these checks apply to Bloomerang CRM.
      </p>

      <table>
        <thead>
          <tr>
            <th>Problem</th>
            <th>Likely causes</th>
            <th>What to check</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>No thank-you yet</td>
            <td>The 24-hour hold has not ended</td>
            <td>When the gift was created, not only its date</td>
          </tr>
          <tr>
            <td>No thank-you at all</td>
            <td>
              The automation is a draft or paused, or the gift did not qualify
            </td>
            <td>Automation status, account type, gift date and filters</td>
          </tr>
          <tr>
            <td>Receipt but no thank-you</td>
            <td>
              They are separate, and no automation or scheduled email covers this gift
            </td>
            <td>Journey Automation and scheduled emails</td>
          </tr>
          <tr>
            <td>Two thank-yous</td>
            <td>
              An automation plus a manual, batch, scheduled or outside email
            </td>
            <td>
              The donor&apos;s timeline, form confirmation purposes and the other
              platform
            </td>
          </tr>
          <tr>
            <td>Too many emails to a monthly donor</td>
            <td>Next Donation includes recurring payments</td>
            <td>The donation type filter</td>
          </tr>
          <tr>
            <td>No receipt for a recurring payment</td>
            <td>
              Automatic Receipting is off, or the payment failed; in Fundraising, the
              receipt is disabled for that donor
            </td>
            <td>Receipt settings and payment status</td>
          </tr>
          <tr>
            <td>No receipt for a check or cash gift</td>
            <td>Expected in the CRM</td>
            <td>Send an email or letter</td>
          </tr>
          <tr>
            <td>Amount looks wrong</td>
            <td>
              The default receipt includes fees and may differ from the deductible
              amount
            </td>
            <td>The gift&apos;s amount and non-deductible fields</td>
          </tr>
          <tr>
            <td>Email bounced or was dropped</td>
            <td>Invalid address, full inbox or sender setup</td>
            <td>
              The email&apos;s Tracking tab, the donor&apos;s address, and your
              domain&apos;s SPF and DKIM records
            </td>
          </tr>
          <tr>
            <td>Cannot find a past receipt</td>
            <td>It is stored as an interaction</td>
            <td>The donor&apos;s Timeline, filtered to interactions</td>
          </tr>
          <tr>
            <td>Acknowledgement list is empty on a form</td>
            <td>No email with the right purpose exists</td>
            <td>
              Create a Transaction email with the Acknowledgement purpose
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Bloomerang drops bounced addresses from future mailings. It does not say
        whether that also stops receipts, so correct a bad address as soon as you see
        it.
      </p>

      <h2 id="test-workflow">Test your workflow before relying on it</h2>
      <p>Allow at least two days, because of the 24-hour hold.</p>
      <p>
        <strong>Before you start</strong>
      </p>
      <ul>
        <li>
          List every giving channel, with one receipt owner and one thank-you owner for
          each.
        </li>
        <li>
          Turn off old scheduled acknowledgement emails that your automations replace.
        </li>
      </ul>
      <p>
        <strong>Make the test gifts</strong>
      </p>
      <ul>
        <li>Give a small real amount through each live form.</li>
        <li>Start a small recurring gift today.</li>
        <li>Enter a check gift dated today for an individual, then one for an organization.</li>
        <li>Sync one gift from each outside platform.</li>
      </ul>
      <p>
        <strong>Check the results</strong>
      </p>
      <ul>
        <li>Write down every email that arrives, and when.</li>
        <li>Wait more than 24 hours before judging the thank-yous.</li>
        <li>Read the merge fields in the real emails.</li>
        <li>Check each gift&apos;s acknowledgement status and the donor&apos;s timeline.</li>
        <li>Look for a second thank-you on each synced gift.</li>
      </ul>
      <p>
        <strong>Clean up</strong>
      </p>
      <ul>
        <li>Refund or remove the test gifts, and cancel the test recurring schedule.</li>
        <li>Reverse any accounting entries if you are syncing gifts to QuickBooks.</li>
      </ul>
      <p>
        This confirms how your settings behave today. Test again after you add a form,
        a platform or an automation.
      </p>

      <h2 id="when-to-get-help">
        When Should You Get Help With Your Bloomerang Acknowledgement Setup?
      </h2>
      <p>
        You can probably set this up yourself if you have one CRM form, only a few
        offline gifts and no outside platforms. Bloomerang&apos;s quickstart covers the
        three automations, and its support team can help with product questions. Our
        comparison explains what Bloomerang&apos;s own services cover.
      </p>
      <p>An outside review is more useful when:</p>
      <ul>
        <li>gifts arrive through several forms or platforms</li>
        <li>donors report duplicate or missing emails and the cause is not clear</li>
        <li>staff are unsure whether the CRM or Fundraising sent a message</li>
        <li>monthly donors get more, or fewer, emails than you intended</li>
        <li>
          check acknowledgements depend on one person and keep falling behind
        </li>
        <li>duplicate records make returning donors look like first-time donors</li>
      </ul>
      <p>
        Sage Kite provides Bloomerang setup and support for nonprofits, including
        acknowledgements, receipts, year-end statements and Journey Automation. Work is
        quoted by scope, and fixing a single workflow is a perfectly good reason to get
        in touch.
      </p>
      <p>
        Not sure which Bloomerang email your donors are getting? Tell us how gifts
        reach you and what donors receive today. Sage Kite can review your
        acknowledgement and receipt setup, configure it and test it with your team.
      </p>
      <p>
        <a href="/platforms/bloomerang">Discuss your Bloomerang setup</a>
      </p>

      <h2 id="frequently-asked-questions">Frequently Asked Questions</h2>

      <h3 id="faq-unsubscribe-receipts">
        Do donors who unsubscribe still receive Bloomerang receipts?
      </h3>
      <p>
        Generally, yes. Bloomerang CRM says constituents who unsubscribe from marketing
        interests continue to receive transaction emails, meaning emails with the
        Acknowledgement, Receipt or Pledge purpose. Year-end statements need a closer
        look, because Bloomerang&apos;s mailing guide says some unsubscribed donors can
        be skipped.
      </p>

      <h3 id="faq-resend-receipt">How do I resend a Bloomerang receipt?</h3>
      <p>
        In Bloomerang Fundraising, go to Reporting and open the Transactions report. Set
        the range to All, find the gift, click its transaction ID and select Re-send
        Email Receipt. The donor needs an email address on file. Bloomerang CRM does
        not document a resend button. You can open the sent receipt from the
        donor&apos;s timeline and download a copy to send yourself.
      </p>

      <h3 id="faq-refunded-donation">
        Does Bloomerang send a receipt for a refunded donation?
      </h3>
      <p>
        Bloomerang CRM does not send a refund receipt, so staff should tell the donor.
        Bloomerang Fundraising has a Refund receipt for when a refund is processed.
        Refunding a gift in the CRM also removes the donor from the automation that the
        gift triggered.
      </p>
    </>
  );
}