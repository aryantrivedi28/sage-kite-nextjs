/**
 * Article body for /blog/bloomerang-canada-outside-us. Kept in its own file
 * because it is long; post.tsx points `content` at it.
 */
export default function BloomerangCanadaOutsideUsArticle() {
  return (
    <>
      <p>
        <em>
          Last checked against Bloomerang&apos;s help center, Payments terms,
          privacy policy and GDPR statement on 3 December 2026. Bloomerang changed
          its payment rules in February 2026, so confirm anything time-sensitive
          with Bloomerang before you buy.
        </em>
      </p>
      <p>
        Yes, Bloomerang can be used in Canada, but not every feature works the
        same way there. Bloomerang&apos;s own help center and privacy policy cover
        Canadian organizations, Canadian donation forms can take payments in
        Canadian dollars, and there is official guidance for building a Canada
        Revenue Agency (CRA) donation receipt. Any organization outside the United
        States, including in Canada, must connect Stripe or Authorize.net instead
        of using Bloomerang Payments.
      </p>
      <p>
        For the UK, Australia and other countries, Bloomerang does not publish a
        list of supported countries and does not say whether it accepts customers
        there. That does not mean it refuses them. It means you need a written
        answer from Bloomerang before you commit.
      </p>
      <p>
        This guide separates three things that are easy to mix up: whether you can
        use Bloomerang CRM in your country, which Bloomerang features work there,
        and what Bloomerang simply has not published. Each point is labeled as
        confirmed (stated on an official Bloomerang page), inference (a conclusion
        drawn from two or more official statements) or not published (no official
        statement found).
      </p>

      <h2 id="can-you-use-bloomerang-outside-the-us">
        Can you use Bloomerang outside the United States?
      </h2>
      <p>
        Bloomerang CRM can be used by organizations outside the United States, but
        Bloomerang publishes no list of countries where it sells, and several of
        its payment features are limited to US organizations.
      </p>
      <p>It helps to think about availability in two layers:</p>
      <ol>
        <li>
          <strong>The CRM itself.</strong> Donor records, gift entry,
          acknowledgements, reporting and the rest of Bloomerang CRM are cloud
          software. Bloomerang&apos;s help articles explicitly address
          &ldquo;organizations outside of the United States, including Canada and
          other countries&rdquo;, which confirms that non-US organizations use the
          product. <strong>Confirmed.</strong>
        </li>
        <li>
          <strong>Country-dependent features.</strong> Payment processing,
          payouts, digital wallets, donation form currency, tax receipting and
          privacy compliance all depend on where your organization is based. These
          are where the real differences sit.
        </li>
      </ol>
      <p>
        A separate question is where your donors live. Since 2016, Bloomerang&apos;s
        online forms have accepted donations from donors outside the United
        States. Forms include a Country field, and when a donor picks a country
        other than the US or Canada, the City, State and Postal Code fields are
        removed so the full international address can go into the Address block.{' '}
        <strong>Confirmed</strong> (Bloomerang announcement, August 2016). That is
        about donors, not about which countries Bloomerang sells to.
      </p>

      <h2 id="bloomerang-in-canada">
        Bloomerang in Canada: what is officially confirmed
      </h2>
      <p>
        Canada is the only country outside the US that Bloomerang addresses
        directly in its documentation. Four things are confirmed.
      </p>

      <h3 id="cad-donation-forms">
        CAD donation forms with a Canadian Stripe account
      </h3>
      <p>
        Bloomerang&apos;s help article on adding Stripe says that if you select
        Canada in your organization settings and you have a Canadian Stripe
        account, your online forms use Canadian dollars (CAD), &ldquo;not United
        States dollars (USD) converted to CAD.&rdquo; <strong>Confirmed.</strong>
      </p>
      <p>
        Both conditions matter. A Canadian charity that connects a US Stripe
        account, or leaves its organization country set to the United States,
        should not expect CAD forms. Bloomerang&apos;s help content does not say
        whether Authorize.net produces CAD forms. <strong>Not published.</strong>
      </p>

      <h3 id="cra-receipt-templates">
        CRA official donation receipt templates
      </h3>
      <p>
        Bloomerang has a help article, &ldquo;Create an Official Donation Receipt
        for Canada&rdquo;, that walks through building CRA receipts as letters
        (Communications &gt; Letters &gt; New, with the purpose set to
        Acknowledgement). <strong>Confirmed.</strong> It covers:
      </p>
      <ul>
        <li>
          Your organization&apos;s name, address and CRA registration number
        </li>
        <li>An &ldquo;Issued From&rdquo; line with your city and province</li>
        <li>The date of issue, using a merge field for today&apos;s date</li>
        <li>
          Date of donation, gift amount, the advantage (mapped to the
          Non-Deductible Amount field) and the eligible amount (mapped to the
          Deductible Amount field)
        </li>
        <li>An authorized signature inserted as an image</li>
        <li>
          The name and website address of the Canada Revenue Agency, which CRA
          requires on every official receipt
        </li>
        <li>
          A separate letter for in-kind gifts, using the in-kind fair market value
          and description, plus the appraiser&apos;s details where applicable
        </li>
      </ul>
      <p>
        Bloomerang also notes that monetary and in-kind gifts need separate
        letters.
      </p>
      <p>
        <strong>One detail to check before you go live.</strong> CRA requires
        every official receipt to carry &ldquo;a unique serial number.&rdquo;
        Bloomerang&apos;s template maps the receipt number to the constituent&apos;s
        Account Number merge field. An account number identifies the donor, not the
        individual receipt, so a donor who receives more than one receipt could be
        sent the same number twice. That is our inference from the two official
        pages, not a statement from Bloomerang. Ask Bloomerang how its Canadian
        customers generate unique receipt serial numbers, and have your accountant
        review your receipt template against CRA&apos;s checklist.
      </p>
      <p>
        The help article describes a letter template. It does not say that
        receipts are emailed automatically or numbered sequentially by the system.{' '}
        <strong>Not published.</strong>
      </p>

      <h3 id="pipeda-in-privacy-policy">PIPEDA in the privacy policy</h3>
      <p>
        Bloomerang&apos;s privacy policy (effective 23 November 2026) says it has
        been adopted to comply with US state, US federal and Canadian privacy laws,
        including, as applicable, the Personal Information Protection and
        Electronic Documents Act (PIPEDA). <strong>Confirmed.</strong>
      </p>
      <p>
        This covers how Bloomerang handles personal information under its own
        policy. It does not replace your organization&apos;s own obligations under
        PIPEDA or provincial privacy law, which remain yours.
      </p>

      <h3 id="canadian-payments-processors">
        Canadian payments go through Stripe or Authorize.net
      </h3>
      <p>
        Canadian organizations cannot use Bloomerang Payments. Bloomerang states
        that &ldquo;organizations outside of the United States, including Canada
        and other countries, must use an integrated third-party processor&rdquo;
        (Stripe or Authorize.net). <strong>Confirmed.</strong> The next section
        explains what that changes.
      </p>

      <h2 id="what-bloomerang-has-said">
        What Bloomerang has said but not documented
      </h2>
      <p>
        In an undated interview with Foundation Magazine, a Canadian nonprofit
        trade publication, Bloomerang&apos;s chief marketing officer said
        Bloomerang had hundreds of Canadian nonprofit customers, that its forms
        offered French, and that a Canadian equivalent of US address-update
        services was available. These are company statements in the press, not
        current help documentation. <strong>Not published</strong> in
        Bloomerang&apos;s documentation. If French-language forms or Canadian
        address updates matter to you, ask for a demo of them.
      </p>

      <h2 id="payment-processing-outside-us">
        How Bloomerang payment processing works outside the US
      </h2>
      <p>
        If your organization is outside the United States, you must connect Stripe
        or Authorize.net to Bloomerang. Bloomerang Payments, Bloomerang&apos;s own
        Stripe-based processing service, is available only to US organizations.
      </p>

      <h3 id="february-2026-rule">
        The February 2026 Bloomerang Payments rule
      </h3>
      <p>
        Bloomerang&apos;s help center states that new Bloomerang CRM customers who
        onboard on or after 10 February 2026 must use Bloomerang Payments,
        &ldquo;unless your organization is located outside of the United
        States.&rdquo; Organizations outside the US must use an integrated
        third-party processor instead. <strong>Confirmed.</strong>
      </p>
      <p>So the 2026 change runs in opposite directions depending on location:</p>
      <ul>
        <li>New US customers are required to use Bloomerang Payments.</li>
        <li>
          Organizations outside the US are excluded from Bloomerang Payments and
          must use Stripe or Authorize.net.
        </li>
      </ul>

      <h3 id="why-non-us-cannot-use-payments">
        Why non-US organizations cannot use Bloomerang Payments
      </h3>
      <p>
        Bloomerang&apos;s help articles state the rule without giving a reason. The
        Bloomerang Payments terms explain the practical barrier: &ldquo;Available
        Balances can only be deposited into US bank accounts in USD.&rdquo;{' '}
        <strong>Confirmed.</strong> A Canadian, UK or Australian charity normally
        needs donations deposited into its own local bank account, so a service
        that pays out only to US bank accounts in US dollars would not fit.
        Connecting that payout rule to the restriction is our inference.
      </p>
      <p>
        The same terms say the payment &ldquo;provider and processing time&rdquo;
        will &ldquo;vary based on the country in which you&apos;re located.&rdquo;
        Do not read that as a sign that non-US payouts are available. The payout
        clause in the same terms limits deposits to US bank accounts in USD.
      </p>

      <h3 id="stripe-or-authorize-net">
        Stripe or Authorize.net: which is practical?
      </h3>
      <p>
        Both processors are officially supported by Bloomerang CRM.{' '}
        <strong>Confirmed.</strong> Where your organization is based narrows the
        choice:
      </p>

      <table>
        <thead>
          <tr>
            <th>Processor</th>
            <th>Canada</th>
            <th>UK, Australia and elsewhere</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Stripe</td>
            <td>
              Stripe lists Canada as a supported country. Bloomerang confirms CAD
              forms with a Canadian Stripe account.
            </td>
            <td>
              Stripe lists the UK, Australia, New Zealand and Ireland among its
              supported countries. Bloomerang allows Stripe but does not confirm
              these countries.
            </td>
          </tr>
          <tr>
            <td>Authorize.net</td>
            <td>
              Authorize.net requires a merchant account from a provider based in
              the US or Canada, so it is an option.
            </td>
            <td>
              Authorize.net asks businesses outside the US and Canada to contact
              Cybersource. For most organizations, Stripe is the more practical
              route (inference).
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Connecting Stripe happens on Bloomerang&apos;s Transaction Processors
        settings page, where you add a new Stripe processor and either connect an
        existing Stripe account or create one. <strong>Confirmed</strong>{' '}
        (Bloomerang help center).
      </p>

      <h3 id="features-tied-to-payments">
        Features tied to Bloomerang Payments
      </h3>
      <p>
        Bloomerang says digital wallets (Apple Pay, Google Pay, PayPal and Venmo)
        and Tap to Pay are &ldquo;available exclusively through Bloomerang
        Payments.&rdquo; <strong>Confirmed.</strong> Because organizations outside
        the US cannot use Bloomerang Payments, they cannot offer these options
        through Bloomerang. That is an inference from two official statements, not
        a single Bloomerang sentence, but the logic is direct.
      </p>
      <p>
        Even inside the US, the PayPal and Venmo add-on is not currently available
        to new US customers whose database was created on or after 10 February
        2026. <strong>Confirmed.</strong>
      </p>
      <p>
        This matters for planning. If your fundraising relies on donors paying with
        a digital wallet or in-person tap payments, check what your Stripe or
        Authorize.net setup will and will not support inside Bloomerang before you
        migrate.
      </p>

      <h3 id="recurring-gifts-and-processors">
        Recurring gifts and processors
      </h3>
      <p>
        Recurring donations are charged through whichever processor holds the
        donor&apos;s payment details. If you are moving to Bloomerang from another
        system, ask whether your existing recurring gifts can be transferred into
        your Stripe or Authorize.net account, or whether donors will need to
        re-enter their card details. Bloomerang publishes nothing country-specific
        on this. <strong>Not published.</strong> Our guide to{' '}
        <a href="/blog/can-bloomerang-track-recurring-donations">
          how Bloomerang tracks recurring donations
        </a>{' '}
        explains how recurring schedules and payments are recorded once they are in
        the system.
      </p>

      <h2 id="availability-by-country">
        Bloomerang availability by country and feature
      </h2>
      <p>
        The table below summarizes what Bloomerang confirms for each market as of
        3 December 2026. &ldquo;Not published&rdquo; means no official Bloomerang
        statement was found. It does not mean the feature is unavailable.
      </p>

      <table>
        <thead>
          <tr>
            <th>Feature</th>
            <th>United States</th>
            <th>Canada</th>
            <th>UK, Australia and other countries</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Use Bloomerang CRM</td>
            <td>Yes (confirmed)</td>
            <td>
              Yes. Help content and privacy policy cover Canada (confirmed)
            </td>
            <td>No country list published (not published)</td>
          </tr>
          <tr>
            <td>Bloomerang Payments</td>
            <td>
              Yes. Required for new CRM customers onboarded on or after 10 Feb
              2026 (confirmed)
            </td>
            <td>No. Must use Stripe or Authorize.net (confirmed)</td>
            <td>No. Must use Stripe or Authorize.net (confirmed)</td>
          </tr>
          <tr>
            <td>Stripe as processor</td>
            <td>Yes (confirmed)</td>
            <td>Yes (confirmed)</td>
            <td>
              Allowed by Bloomerang; Stripe operates in the UK and Australia.
              Bloomerang does not confirm these countries (not published)
            </td>
          </tr>
          <tr>
            <td>Authorize.net as processor</td>
            <td>Yes (confirmed)</td>
            <td>Yes, with a US or Canadian merchant provider (confirmed)</td>
            <td>
              Authorize.net refers businesses outside the US and Canada to
              Cybersource (confirmed by Authorize.net)
            </td>
          </tr>
          <tr>
            <td>Apple Pay, Google Pay, PayPal, Venmo, Tap to Pay</td>
            <td>
              Yes, through Bloomerang Payments (confirmed); PayPal and Venmo
              add-on not yet available to databases created on or after 10 Feb
              2026
            </td>
            <td>Not available through Bloomerang (inference)</td>
            <td>Not available through Bloomerang (inference)</td>
          </tr>
          <tr>
            <td>Payouts through Bloomerang Payments</td>
            <td>US bank accounts in USD only (confirmed)</td>
            <td>Not applicable</td>
            <td>Not applicable</td>
          </tr>
          <tr>
            <td>Donation form currency</td>
            <td>USD (confirmed)</td>
            <td>
              CAD, if organization country is Canada and the Stripe account is
              Canadian (confirmed)
            </td>
            <td>GBP, AUD, EUR and others (not published)</td>
          </tr>
          <tr>
            <td>Multi-currency in one database</td>
            <td>Not published</td>
            <td>Not published</td>
            <td>Not published</td>
          </tr>
          <tr>
            <td>Tax receipting guidance</td>
            <td>US acknowledgements</td>
            <td>CRA official receipt template (confirmed)</td>
            <td>
              UK Gift Aid and Australian DGR receipts (not published)
            </td>
          </tr>
          <tr>
            <td>Donor address fields on forms</td>
            <td>City, State, Postal Code</td>
            <td>Same as US (confirmed, 2016)</td>
            <td>
              City, State, Postal Code removed; full address in the Address block
              (confirmed, 2016)
            </td>
          </tr>
          <tr>
            <td>Privacy law named in privacy policy</td>
            <td>US federal and state law (confirmed)</td>
            <td>Canadian law including PIPEDA (confirmed)</td>
            <td>
              UK GDPR and Australian Privacy Act not named (not published)
            </td>
          </tr>
          <tr>
            <td>Data hosting location</td>
            <td>Not published</td>
            <td>Not published</td>
            <td>Not published</td>
          </tr>
          <tr>
            <td>Contract governing law</td>
            <td>Indiana (confirmed)</td>
            <td>Indiana (confirmed)</td>
            <td>Indiana (confirmed)</td>
          </tr>
        </tbody>
      </table>

      <h2 id="uk-australia-other-countries">
        Using Bloomerang in the UK, Australia and other countries
      </h2>
      <p>
        Bloomerang does not publish whether it sells to organizations in the UK,
        Australia, New Zealand or elsewhere, and it does not document
        country-specific features for those markets. Anyone telling you Bloomerang
        is &ldquo;available in&rdquo; those countries is going beyond what
        Bloomerang has published.
      </p>
      <p>Here is what can be said with evidence:</p>
      <ul>
        <li>
          <strong>Payments.</strong> If Bloomerang accepts your organization, you
          would need Stripe or Authorize.net, because Bloomerang Payments is
          US-only. Stripe operates in the UK, Australia, New Zealand and Ireland.
          Bloomerang has not confirmed that a UK or Australian Stripe account works
          with its forms, or which currency those forms would show.{' '}
          <strong>Not published.</strong>
        </li>
        <li>
          <strong>Gift Aid and DGR receipts.</strong> Bloomerang has published
          nothing on UK Gift Aid declarations or claims, or on receipts for
          Australian deductible gift recipients (DGRs). Bloomerang&apos;s letters
          and acknowledgements can be customized, but whether they meet these
          requirements has not been documented. <strong>Not published.</strong>
        </li>
        <li>
          <strong>Privacy law.</strong> Bloomerang&apos;s privacy policy names US
          and Canadian law. It does not name UK GDPR or Australia&apos;s Privacy
          Act. Bloomerang does have a GDPR statement, undated and written when GDPR
          took effect in 2018, aimed at organizations with donors in the EU. It
          describes recording consent through Communication Restrictions and Email
          Interests, and an opt-in checkbox on online forms for EU addresses.{' '}
          <strong>Confirmed.</strong> It does not mention the UK, data transfers or
          where data is stored.
        </li>
        <li>
          <strong>Data hosting.</strong> Bloomerang&apos;s security policy says it
          is SOC 2 Type 2 certified and PCI DSS compliant, and points customers to
          its trust website for security reports. Neither the security policy nor
          the data security page says where donor data is hosted.{' '}
          <strong>Not published.</strong>
        </li>
        <li>
          <strong>Contracts.</strong> Bloomerang&apos;s subscription agreement is
          governed by Indiana law, with disputes heard in Indiana.{' '}
          <strong>Confirmed.</strong> Non-US organizations may want legal advice on
          that before signing.
        </li>
      </ul>
      <p>
        <strong>The practical takeaway:</strong> if you are outside the US and
        Canada, ask Bloomerang for written answers to the questions in the
        checklist below before you sign or start migrating.
      </p>

      <h2 id="currency-billing-reporting">Currency, billing and reporting</h2>
      <p>
        Bloomerang confirms two currencies for donation forms: US dollars, and
        Canadian dollars for Canadian organizations using a Canadian Stripe
        account. Nothing else about currency is published.
      </p>
      <ul>
        <li>
          <strong>Other donation currencies.</strong> Bloomerang does not say
          whether forms can take GBP, AUD, EUR or other currencies.{' '}
          <strong>Not published.</strong>
        </li>
        <li>
          <strong>Multi-currency reporting.</strong> Bloomerang does not say
          whether one database can hold and report gifts in more than one
          currency. If you have a US office and a Canadian office, or donors giving
          in several currencies, this is a key question.{' '}
          <strong>Not published.</strong>
        </li>
        <li>
          <strong>Subscription billing currency.</strong> Bloomerang&apos;s
          published prices are in US dollars. It does not say whether Canadian or
          other non-US customers are billed in their local currency.{' '}
          <strong>Not published.</strong> Our{' '}
          <a href="/blog/bloomerang-pricing">Bloomerang pricing guide</a> covers the
          published subscription prices and payment fees.
        </li>
      </ul>
      <p>
        If you report to a board or a regulator in your local currency, plan how
        gifts will be recorded and reported before you go live rather than fixing
        it later.
      </p>

      <h2 id="moving-data-from-outside-us">
        Moving your data into Bloomerang from outside the US
      </h2>
      <p>
        Bloomerang publishes nothing country-specific about data migration, so
        treat the points below as checks to raise during your sales and onboarding
        conversations, not as known problems.
      </p>
      <ul>
        <li>
          <strong>Address formats.</strong> Canadian provinces and postal codes, UK
          postcodes and Australian states all differ from US formats. Ask how
          Bloomerang stores and validates non-US addresses in constituent records
          (not just on donation forms), and test a sample of your own records.
        </li>
        <li>
          <strong>Recurring gifts tied to your current processor.</strong> Ask
          whether active recurring gifts can move to your new Stripe or
          Authorize.net connection, or whether donors must re-enter payment
          details.
        </li>
        <li>
          <strong>Receipt history and numbering.</strong> If you are a Canadian
          charity, decide how past receipt numbers will carry over so new receipts
          do not repeat old serial numbers.
        </li>
        <li>
          <strong>Currency of historical gifts.</strong> If your past giving is in
          CAD or another currency, confirm how it will be imported and reported.
        </li>
        <li>
          <strong>Consent records.</strong> If you hold donor consent for email or
          data use, plan how it maps into Bloomerang&apos;s Communication
          Restrictions and Email Interests.
        </li>
      </ul>
      <p>
        Our{' '}
        <a href="/blog/bloomerang-implementation-timeline">
          Bloomerang implementation timeline
        </a>{' '}
        explains the stages from kickoff to go-live, and where data preparation
        fits.
      </p>

      <h2 id="questions-to-ask">
        Questions to ask Bloomerang before you buy or migrate
      </h2>
      <p>
        Use this checklist in your demo or sales call, and ask for answers in
        writing.
      </p>

      <h3 id="checklist-availability">Availability</h3>
      <ul>
        <li>
          Do you accept customers based in our country? Is any part of the product
          unavailable to us?
        </li>
        <li>
          Which Bloomerang products (CRM, Fundraising, Volunteer) can we use in our
          country?
        </li>
      </ul>

      <h3 id="checklist-payments-currency">Payments and currency</h3>
      <ul>
        <li>
          Which processor do you recommend for our country, Stripe or
          Authorize.net?
        </li>
        <li>
          What currency will our donation forms use with a Stripe account from our
          country?
        </li>
        <li>
          Can one database hold and report gifts in more than one currency?
        </li>
        <li>Which donation methods will our donors see without Bloomerang Payments?</li>
        <li>
          Can our existing recurring gifts move to our new processor without
          donors re-entering details?
        </li>
      </ul>

      <h3 id="checklist-receipts-tax">Receipts and tax</h3>
      <ul>
        <li>
          (Canada) How do Canadian customers give each official receipt a unique
          serial number?
        </li>
        <li>
          (Canada) Can CRA receipts be emailed automatically, or are they sent as
          letters we generate?
        </li>
        <li>(UK) Do you support Gift Aid declarations or claims?</li>
        <li>(Australia) Do you have guidance for DGR-compliant receipts?</li>
      </ul>

      <h3 id="checklist-data-privacy">Data and privacy</h3>
      <ul>
        <li>
          Where is our donor data hosted, and can you put that in writing?
        </li>
        <li>
          Which privacy laws do you commit to for customers in our country?
        </li>
        <li>Do you offer a data processing agreement suitable for our jurisdiction?</li>
      </ul>

      <h3 id="checklist-language-billing-support">
        Language, billing and support
      </h3>
      <ul>
        <li>Are donation forms available in French or other languages?</li>
        <li>Is there a Canadian address-update service, and how does it work?</li>
        <li>What currency will our subscription be billed in?</li>
        <li>
          Do any integrations (accounting, email or Zapier apps) work differently
          outside the US?
        </li>
        <li>What support hours apply in our time zone?</li>
      </ul>

      <h2 id="is-bloomerang-good-choice-outside-us">
        Is Bloomerang a good choice for a nonprofit outside the US?
      </h2>
      <p>
        It depends on how much of your fundraising relies on the features that are
        country-dependent. Bloomerang is a reasonable fit for many Canadian
        organizations, and an open question for organizations elsewhere until
        Bloomerang confirms the details in writing.
      </p>
      <p>Bloomerang is more likely to suit you if:</p>
      <ul>
        <li>
          You are a Canadian charity that can use a Canadian Stripe account and CAD
          forms, and you are comfortable building and testing CRA receipt letters.
        </li>
        <li>
          Your donors mostly give by card or bank transfer, and you do not depend
          on digital wallets or Tap to Pay.
        </li>
        <li>You report in a single currency.</li>
      </ul>
      <p>Look more closely before committing if:</p>
      <ul>
        <li>
          You are in the UK and rely on Gift Aid, or in Australia and need DGR
          receipting.
        </li>
        <li>You need multi-currency reporting in one database.</li>
        <li>
          Your privacy obligations require a confirmed data hosting location.
        </li>
      </ul>
      <p>
        Those gaps are not necessarily dealbreakers. Some can be handled through
        configuration or a workaround. But they should be answered before a
        migration starts, not discovered after.
      </p>

      <h2 id="getting-help-outside-us">
        Getting help with Bloomerang setup outside the US
      </h2>
      <p>
        Most of the work that makes Bloomerang run well outside the US is
        configuration: connecting Stripe or Authorize.net correctly, setting the
        organization country, building and testing CRA receipt letters, structuring
        acknowledgements, and preparing donor data with non-US addresses. A small
        team with clean data can often handle this using Bloomerang&apos;s
        onboarding and our{' '}
        <a href="/blog/bloomerang-setup-guide-small-nonprofits">
          Bloomerang setup guide for small nonprofits
        </a>
        .
      </p>
      <p>
        If you would rather have help, Sage Kite sets up, fixes and supports
        Bloomerang, including donor records, gift entry, acknowledgements and
        receipts, online giving and reporting. Every project is scoped to what your
        organization needs. You can{' '}
        <a href="/platforms/bloomerang">
          discuss your Bloomerang setup with Sage Kite
        </a>
        , or compare options in our guide to{' '}
        <a href="/blog/best-bloomerang-setup-service-providers">
          Bloomerang setup service providers
        </a>
        . Sage Kite is an independent consultant and is not affiliated with,
        endorsed by or certified by Bloomerang.
      </p>

      <h2 id="frequently-asked-questions">Frequently asked questions</h2>

      <h3 id="faq-cra-receipts">Can Canadian charities issue CRA receipts from Bloomerang?</h3>
      <p>
        Yes. Bloomerang&apos;s help center explains how to build an official
        donation receipt for Canada as a letter template, including the
        registration number, eligible amount, advantage and CRA website. Check how
        unique serial numbers will be generated, because the template maps the
        receipt number to the donor&apos;s account number.
      </p>

      <h3 id="faq-bloomerang-payments-canada">Can I use Bloomerang Payments in Canada?</h3>
      <p>
        No. Bloomerang states that organizations outside the United States,
        including Canada, must use Stripe or Authorize.net. Bloomerang Payments
        pays out only to US bank accounts in US dollars.
      </p>

      <h3 id="faq-donations-from-other-countries">
        Does Bloomerang accept donations from donors in other countries?
      </h3>
      <p>
        Yes. Bloomerang&apos;s online forms have accepted donations from donors
        outside the US since 2016, with a Country field and a full address block
        for international addresses. That is separate from whether Bloomerang sells
        to organizations in those countries.
      </p>

      <h3 id="faq-uk-gift-aid">Does Bloomerang support UK Gift Aid?</h3>
      <p>
        Bloomerang has not published any Gift Aid feature or guidance as of 3
        December 2026. If Gift Aid matters to you, ask Bloomerang directly and get
        the answer in writing.
      </p>

      <h3 id="faq-data-hosting">Where does Bloomerang store donor data?</h3>
      <p>
        Bloomerang does not publish its data hosting location. Its security policy
        says it is SOC 2 Type 2 certified and PCI DSS compliant and offers security
        reports through its trust website. Ask Bloomerang for the hosting location
        in writing if your privacy obligations require it.
      </p>

      <h2 id="summary">Summary</h2>
      <p>
        Bloomerang works for Canadian nonprofits: Canadian Stripe accounts give CAD
        donation forms, a CRA receipt template is documented and the privacy policy
        names PIPEDA. Every organization outside the US must use Stripe or
        Authorize.net instead of Bloomerang Payments, which means digital wallets
        and Tap to Pay are not available through Bloomerang. For the UK, Australia
        and other countries, Bloomerang has not published availability, currencies,
        receipting or data hosting details.
      </p>
      <p>
        The most useful next step is to take the checklist above into your
        Bloomerang conversation and get written answers on the points that matter
        to your organization before you sign or migrate.
      </p>
    </>
  );
}