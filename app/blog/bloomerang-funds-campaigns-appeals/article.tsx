/**
 * Article body for /blog/bloomerang-funds-campaigns-appeals. Kept in its own
 * file because it is long; post.tsx points `content` at it.
 */
export default function BloomerangFundsCampaignsAppealsArticle() {
  return (
    <>
      <p>
        A nonprofit can receive donations every week and still struggle to answer
        a simple question: where did that money come from, and what is it for?
        Most of the time the problem isn&apos;t the software. It is how gifts were
        coded when someone entered them.
      </p>
      <p>
        In Bloomerang, three fields do most of that work: fund, campaign and
        appeal. Used consistently, they tell you what the money supports, which
        fundraising effort raised it and which ask brought it in. Used
        inconsistently, they produce reports nobody quite trusts.
      </p>
      <p>
        This guide explains what each field means in Bloomerang CRM, how they work
        together on a single gift, how to plan a structure before you enter gifts,
        and how to prevent and fix common mistakes. It is not a full setup guide,
        a migration checklist or an accounting lesson. It covers Bloomerang CRM,
        not Bloomerang Fundraising, which is a separate product.
      </p>

      <h2 id="understanding-funds-campaigns-appeals">
        Understanding funds, campaigns and appeals in Bloomerang
      </h2>
      <p>
        In short: a fund shows where a donation will be used, a campaign tracks a
        larger fundraising effort with a target, and an appeal records how the
        donor was asked. According to Bloomerang&apos;s help, all three are fields
        on a transaction.
      </p>

      <h3 id="fund">Fund: what is the money for?</h3>
      <p>
        A fund designates where a donation will be used. Most organizations have
        an unrestricted fund, which can meet any need, plus program-specific
        funds. This is the one field you cannot skip: each transaction must have a
        fund, whether it is a one-time donation, a recurring donation, a
        membership or a pledge.
      </p>
      <p>
        Use funds for purposes your finance team already recognizes. Matching your
        accounting system&apos;s names is a sensible practice (a recommendation,
        not a Bloomerang rule). Illustrative example: Unrestricted, Youth Literacy
        Program.
      </p>

      <h3 id="campaign">Campaign: how is this effort doing?</h3>
      <p>
        A campaign tracks a larger fundraising effort aimed at a target amount,
        such as an annual campaign or a multi-year capital campaign. It has a date
        range, which can be the calendar year, the fiscal year or a custom range
        (end a campaign by changing the range). Campaigns help you measure
        progress, and the Home dashboard has a Campaigns tile for it. Illustrative
        example: 2026 Annual Campaign.
      </p>

      <h3 id="appeal">Appeal: which ask worked?</h3>
      <p>
        An appeal records the method you used to ask. Bloomerang says to make
        appeal names specific, such as the title of a direct mail piece, the name
        and date of an event, or a radio ad (difference article). Illustrative
        example: Year-End Mail 2026.
      </p>
      <p>Here is how the three compare.</p>

      <table>
        <thead>
          <tr>
            <th>Field</th>
            <th>Question it answers</th>
            <th>Required?</th>
            <th>Typical lifespan</th>
            <th>Illustrative example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fund</td>
            <td>What is this money for?</td>
            <td>Yes, on every transaction</td>
            <td>Long-lived. Spans years</td>
            <td>Unrestricted; Youth Literacy Program</td>
          </tr>
          <tr>
            <td>Campaign</td>
            <td>How is this fundraising effort doing?</td>
            <td>No. Bloomerang training says only fund is required</td>
            <td>Defined period, set by date range</td>
            <td>2026 Annual Campaign</td>
          </tr>
          <tr>
            <td>Appeal</td>
            <td>Which ask brought this gift in?</td>
            <td>No, same source</td>
            <td>Often one mailing, event or message</td>
            <td>Year-End Mail 2026</td>
          </tr>
        </tbody>
      </table>

      <h2 id="how-they-work-together">
        How funds, campaigns and appeals work together on one gift
      </h2>
      <p>
        The three fields describe different things, so a single gift can carry all
        of them. Bloomerang&apos;s help describes a campaign as made up of several
        efforts, each of which can be its own appeal. A gift from one of those
        efforts is tagged with that appeal, designated to a fund and counted
        toward the campaign.
      </p>
      <p>
        An illustrative example, not a real account: a food bank runs a year-end
        effort. Three gifts arrive.
      </p>

      <table>
        <thead>
          <tr>
            <th>Gift</th>
            <th>Fund</th>
            <th>Campaign</th>
            <th>Appeal</th>
            <th>What you learn later</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>$100, from the December email</td>
            <td>Hunger Relief Programs</td>
            <td>2026 Year-End Campaign</td>
            <td>December Email 2026</td>
            <td>The email raised money for programs, as part of the campaign</td>
          </tr>
          <tr>
            <td>$250, from the December letter</td>
            <td>Hunger Relief Programs</td>
            <td>2026 Year-End Campaign</td>
            <td>December Letter 2026</td>
            <td>Email and letter can be compared</td>
          </tr>
          <tr>
            <td>
              $500, from a call to a major donor, who asked to support a new
              freezer
            </td>
            <td>Equipment Fund</td>
            <td>2026 Year-End Campaign</td>
            <td>Personal Solicitation 2026</td>
            <td>Counts toward the campaign, but not toward programs</td>
          </tr>
        </tbody>
      </table>

      <p>
        Two gifts share a fund but come from different appeals. Two gifts share a
        campaign but go to different funds. That is the point of keeping the
        fields separate.
      </p>

      <h2 id="how-to-plan-your-coding-structure">
        How to plan your coding structure before entering gifts
      </h2>
      <p>
        Spend an hour on structure before the first gift is coded. It is much
        easier than cleaning up later, and Bloomerang makes cleanup harder than
        you might expect: funds, campaigns and appeals cannot be deleted once
        created, only deactivated.
      </p>
      <ol>
        <li>
          <strong>List your purposes.</strong> These become funds. Involve
          whoever manages your finances, and use names that match your accounting
          system.
        </li>
        <li>
          <strong>List your major fundraising efforts.</strong> These become
          campaigns. Decide the date range for each.
        </li>
        <li>
          <strong>Decide which asks need their own tracking.</strong> These
          become appeals. Make each one specific, and include the year or date.
        </li>
        <li>
          <strong>Write naming rules.</strong> For example: year first, no
          abbreviations, one format for events.
        </li>
        <li>
          <strong>Look for near-duplicates before creating anything new.</strong>{' '}
          &ldquo;Spring Appeal&rdquo; and &ldquo;Spring Mailing&rdquo; will not
          stay distinct in anyone&apos;s head.
        </li>
        <li>
          <strong>Write down who may create a new value.</strong> In Bloomerang,
          administrators set these up, which makes that role the natural owner.
        </li>
        <li>
          <strong>Document the rules in one page</strong> and share it with
          everyone who enters gifts.
        </li>
      </ol>
      <p>
        Don&apos;t create a value for every variation. A separate appeal for each
        of fifty segments gives you fifty lines to compare and no clear answer.
        Create a separate value when you would make a different decision depending
        on its result. That is a professional rule of thumb, not a Bloomerang
        requirement.
      </p>
      <p>
        <strong>Be careful with the default fund.</strong> Bloomerang lets you mark
        one fund as the default for online giving forms and for donations you
        enter directly. A default that is wrong, or set to a fund nobody reviews,
        will quietly miscode gifts. Choose it deliberately.
      </p>

      <h2 id="how-to-code-a-gift">How to code a gift in Bloomerang</h2>
      <p>
        For a one-time donation, Bloomerang&apos;s help lists the fields in this
        order: date, amount, non-deductible portion, fund, campaign, appeal, then
        payment method. The page does not mark which fields are required, so rely
        on the fund rule above.
      </p>

      <table>
        <thead>
          <tr>
            <th>Field</th>
            <th>What you are doing</th>
            <th>Why it matters</th>
            <th>How to choose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fund</td>
            <td>Choosing where the money will be used</td>
            <td>Required. Drives reporting by purpose</td>
            <td>
              Use the donor&apos;s stated purpose. Otherwise follow your policy,
              usually Unrestricted
            </td>
          </tr>
          <tr>
            <td>Campaign</td>
            <td>Choosing the effort that generated the gift</td>
            <td>Lets you compare efforts and track progress</td>
            <td>
              Pick the campaign that was active when the donor was asked. Decide
              in your policy when blank is acceptable
            </td>
          </tr>
          <tr>
            <td>Appeal</td>
            <td>Choosing the specific ask</td>
            <td>Shows which solicitations work</td>
            <td>
              Pick the most specific match. If you cannot tell, agree a standard
              fallback and use it consistently
            </td>
          </tr>
        </tbody>
      </table>

      <h3 id="gift-types-and-inheritance">Gift types and inheritance</h3>
      <p>
        Not every gift is entered the same way. According to the split payments
        article, a pledge payment inherits its fund, campaign and appeal from the
        pledge. A recurring payment inherits them from the recurring schedule, but
        you can change them. This means the coding of a pledge or schedule is set
        once and then repeats, so get it right at the start.
      </p>

      <h3 id="splitting-a-gift">Splitting a gift across purposes</h3>
      <p>
        If one gift needs to go to more than one place, Bloomerang calls it a split
        payment. A payment can have up to 10 parts, and for a standard donation
        each part has its own amount, fund, campaign and appeal. Follow the split
        payments help article for the exact steps.
      </p>
      <p>
        Bloomerang&apos;s help page does not describe how splits appear in
        reports. An older Bloomerang announcement says fund reports use the split
        amounts, not the whole payment. Test it in your own database before relying
        on it.
      </p>
      <p>
        One more practical point. If you enter gifts in batches, check the first
        few records for coding errors before continuing. Defaults and repeated
        entries can carry one wrong code across a whole batch.
      </p>

      <h2 id="practical-gift-coding-examples">
        Practical gift-coding examples
      </h2>
      <p>
        All of these are illustrative. They show a sensible coding decision, not a
        claim about any real organization.
      </p>

      <table>
        <thead>
          <tr>
            <th>Scenario</th>
            <th>Fund</th>
            <th>Campaign</th>
            <th>Appeal</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A donor gives online with no specific purpose</td>
            <td>Unrestricted</td>
            <td>Per your policy (may be blank)</td>
            <td>Online Donation</td>
            <td>The donor set no purpose. Name the appeal after the channel, if you track it</td>
          </tr>
          <tr>
            <td>A donor responds to the year-end mailing</td>
            <td>Unrestricted</td>
            <td>2026 Annual Campaign</td>
            <td>Year-End Mail 2026</td>
            <td>The campaign is the effort, the appeal is the piece the donor received</td>
          </tr>
          <tr>
            <td>A donor writes &ldquo;for the literacy program&rdquo; on a check</td>
            <td>Youth Literacy Program</td>
            <td>The active campaign, if any</td>
            <td>Whatever asked them, or your fallback</td>
            <td>Donor intent decides the fund</td>
          </tr>
          <tr>
            <td>A donor gives at the spring gala</td>
            <td>Per donor intent, usually Unrestricted</td>
            <td>2027 Annual Campaign</td>
            <td>Spring Gala 2027</td>
            <td>
              Bloomerang suggests naming events with name and date. Ticket and
              sponsorship revenue may follow other rules, so check with finance
            </td>
          </tr>
          <tr>
            <td>
              A $1,000 check, with a note to split between the capital campaign
              and the annual fund
            </td>
            <td>Part 1: Building. Part 2: Unrestricted</td>
            <td>Part 1: Capital Campaign. Part 2: Annual Campaign</td>
            <td>The same appeal on both, if it was one ask</td>
            <td>Use a split payment of two parts, so each purpose gets its own amount</td>
          </tr>
        </tbody>
      </table>

      <h2 id="common-gift-coding-mistakes">
        Common Bloomerang gift-coding mistakes
      </h2>
      <p>
        Most of these are process errors, not software defects. The two that are
        product rules are noted.
      </p>

      <table>
        <thead>
          <tr>
            <th>Mistake</th>
            <th>What goes wrong and why</th>
            <th>Reporting impact</th>
            <th>Prevent or correct</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Using fund and campaign interchangeably</td>
            <td>A campaign gets named like a purpose, or a fund like an effort</td>
            <td>Totals by purpose and by effort overlap and cannot be compared</td>
            <td>Write one-line definitions. Fix with Bulk Update, with care</td>
          </tr>
          <tr>
            <td>Too many similar values</td>
            <td>Anyone can add a new one</td>
            <td>Fragmented lines, wrong picks at entry</td>
            <td>
              Check before creating. Deactivate unused ones. Deleting is not
              possible, which is a product rule
            </td>
          </tr>
          <tr>
            <td>Inconsistent naming</td>
            <td>No convention, so &ldquo;Gala 26&rdquo;, &ldquo;2026 Gala&rdquo; and &ldquo;Spring Gala&rdquo;</td>
            <td>The same event appears three times</td>
            <td>Adopt a naming rule. Name appeals specifically, as Bloomerang advises</td>
          </tr>
          <tr>
            <td>Leaving campaign or appeal blank without a rule</td>
            <td>Optional fields get skipped under time pressure</td>
            <td>Gifts vanish from campaign and appeal analysis</td>
            <td>Decide when blank is acceptable. Review for blanks regularly</td>
          </tr>
          <tr>
            <td>Assigning the wrong appeal</td>
            <td>Similar names, or Rapid Gift Entry repeats a code</td>
            <td>Appeal comparisons are misleading</td>
            <td>Check the first records in a batch. Correct with a single edit or Bulk Update</td>
          </tr>
          <tr>
            <td>No clear designation</td>
            <td>A gift is entered with the default fund</td>
            <td>Fund totals are overstated for the default</td>
            <td>Review the default fund. Require a purpose check at entry</td>
          </tr>
          <tr>
            <td>Changing conventions without thinking of history</td>
            <td>New naming starts mid-year</td>
            <td>Year-on-year comparisons break</td>
            <td>Change at a natural boundary. Note the change in the policy</td>
          </tr>
          <tr>
            <td>Expecting meaningful reports from inconsistent data</td>
            <td>The report is only as good as the entries</td>
            <td>Confident-looking numbers that are wrong</td>
            <td>Clean first, then report. Compare to finance totals</td>
          </tr>
        </tbody>
      </table>

      <p>
        <strong>Correcting existing gifts.</strong> For a single gift, open it
        from the constituent&apos;s timeline, edit and save. A processed card or
        EFT payment must be unlinked first, and a gift synced from QuickBooks must
        be edited in QuickBooks. For many gifts, Bloomerang&apos;s Bulk Update
        tool changes the fund, campaign or appeal on filtered transactions. It is
        available to administrators and standard users with the right
        permissions, the new value must already exist, and the update cannot be
        undone. Review the selection before you run it, and keep a record of what
        you changed.
      </p>

      <h2 id="how-to-check-your-coding-structure">
        How to check whether your coding structure is working
      </h2>
      <ol>
        <li>
          Review your list of funds, campaigns and appeals (an administrator task
          in Bloomerang; see the help article for where they are managed). Look
          for duplicates and near-duplicates.
        </li>
        <li>
          Deactivate values you no longer use, so staff cannot pick them for new
          gifts.
        </li>
        <li>Spot-check recent gifts for blank, default or odd coding.</li>
        <li>
          Run a transaction report grouped by fund, which Bloomerang&apos;s help
          recommends for revenue by area. Compare the totals with your finance
          records.
        </li>
        <li>Watch campaign progress on the Home dashboard Campaigns tile.</li>
        <li>
          List the questions your board asks that you cannot answer. Each is a gap
          in the structure.
        </li>
      </ol>
      <p>Here is what to expect from reports, and what to verify.</p>

      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Where it comes from</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>How much was raised for each fund?</td>
            <td>Transaction report grouped by fund</td>
            <td>Documented by Bloomerang</td>
          </tr>
          <tr>
            <td>How is a campaign tracking?</td>
            <td>Home dashboard Campaigns tile</td>
            <td>Documented by Bloomerang</td>
          </tr>
          <tr>
            <td>Which appeal performed best?</td>
            <td>Depends on the report options in your account</td>
            <td>Test it. Export to a spreadsheet if you need more</td>
          </tr>
          <tr>
            <td>Which donors gave to a fund?</td>
            <td>Depends on report and filter options</td>
            <td>Test it before promising a report</td>
          </tr>
        </tbody>
      </table>

      <h2 id="best-practices">Best practices for clean gift coding</h2>
      <ul>
        <li>Keep a one-page coding policy, and update it when the structure changes.</li>
        <li>Use one naming convention, and put the year or date in appeal names.</li>
        <li>Name an owner who approves new values.</li>
        <li>
          Train everyone who enters gifts, including volunteers, and give them the
          policy.
        </li>
        <li>
          Review the structure once or twice a year and deactivate what you no
          longer use.
        </li>
        <li>
          Avoid changing historical coding unless you have a good reason, because
          Bulk Update cannot be undone.
        </li>
        <li>
          Check the quality of the gift data before you rely on a report for a
          board or funder.
        </li>
      </ul>

      <h2 id="when-a-nonprofit-may-need-help">
        When a nonprofit may need help with Bloomerang setup
      </h2>
      <p>
        You may not need outside help. If your structure is small and your team
        agrees on the rules, a one-page policy may be enough. Help becomes useful
        when:
      </p>
      <ul>
        <li>
          you are setting up Bloomerang for the first time and want the structure
          designed before gifts go in,
        </li>
        <li>your existing values are inconsistent or duplicated,</li>
        <li>staff cannot agree on how gifts should be coded,</li>
        <li>
          reports do not answer the questions your leaders are asking, or
        </li>
        <li>you are preparing for data conversion or a restructuring.</li>
      </ul>
      <p>
        Sage Kite is an independent consultancy. We are not an official, certified
        or endorsed Bloomerang partner, and we do not replace Bloomerang&apos;s own
        support or conversion team. Our Bloomerang services cover structure
        design, cleanup and reporting.
      </p>

      <h2 id="frequently-asked-questions">Frequently asked questions</h2>

      <h3 id="faq-difference-fund-campaign-appeal">
        What is the difference between a fund, a campaign and an appeal in
        Bloomerang?
      </h3>
      <p>
        A fund shows where the money will be used. A campaign tracks a larger
        fundraising effort with a target. An appeal records how the donor was
        asked. All three are fields on a transaction.
      </p>

      <h3 id="faq-how-to-code-a-donation">
        How do you code a donation in Bloomerang?
      </h3>
      <p>
        Enter the donation, choose a fund (required), then the campaign and appeal
        that apply, then the other details. Follow your coding policy for blank
        values.
      </p>

      <h3 id="faq-what-is-gift-coding">
        What is gift coding for a nonprofit?
      </h3>
      <p>
        It is tagging each gift with consistent information about its purpose,
        source and ask, so you can analyze fundraising later. In Bloomerang, that
        mainly means fund, campaign and appeal.
      </p>

      <h3 id="faq-more-than-one-fund">
        Can a donation be assigned to more than one fund?
      </h3>
      <p>
        Yes, by entering it as a split payment. A payment can have up to 10 parts,
        each with its own amount and, for a standard donation, its own fund,
        campaign and appeal.
      </p>

      <h3 id="faq-naming-funds-campaigns">
        How should nonprofits name funds and campaigns?
      </h3>
      <p>
        Match fund names to your accounting system, make appeal names specific,
        include the year, and use one format. Bloomerang does not allow duplicate
        names.
      </p>

      <h3 id="faq-why-consistent-coding">
        Why is consistent gift coding important?
      </h3>
      <p>
        Reports can only group what was entered the same way. Inconsistent coding
        splits one effort into several lines and hides gifts from analysis.
      </p>

      <h2 id="conclusion">Conclusion</h2>
      <p>
        Funds, campaigns and appeals do the heavy lifting when someone asks where
        money came from and what it is for. Decide the structure before gifts go
        in, write the rules down, name an owner, and review the values you no
        longer use. A small, consistent structure with a one-page policy will
        answer more questions than a large one nobody agrees on.
      </p>
      <p>
        If your existing values are inconsistent or duplicated, staff cannot agree
        on how gifts should be coded, or your reports do not answer the questions
        your leaders are asking, it is a reasonable point to ask for help. Sage
        Kite is an independent consultancy and is not an official, certified or
        endorsed Bloomerang partner.
      </p>
    </>
  );
}