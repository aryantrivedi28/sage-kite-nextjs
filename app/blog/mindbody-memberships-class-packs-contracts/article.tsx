/**
 * Article body for /blog/mindbody-memberships-class-packs-contracts. Kept in
 * its own file because it is long; post.tsx points `content` at it.
 */
export default function MindbodyMembershipsClassPacksContractsArticle() {
  return (
    <>
      <p>
        <em>
          Last checked against Mindbody&apos;s Support Center on 10 December 2026.
          Mindbody screens vary by software package, package version, region and
          payment processor, so confirm the labels in your own account.
        </em>
      </p>

      <h2 id="quick-answer">Quick answer</h2>
      <p>
        In Mindbody, everything a client buys to attend a class or book an
        appointment is a <strong>pricing option</strong>. A class pack is a pricing
        option with multiple sessions. A recurring membership is a{' '}
        <strong>contract</strong> that bills the client on autopay and gives them a
        pricing option on each payment. What Mindbody calls a membership is
        something else again: a <strong>perk tier</strong> (discounts, members-only
        booking, early access) that you attach to a pricing option.
      </p>
      <p>
        So a working Mindbody membership setup usually has three layers: the
        pricing option that grants access, the contract that handles billing and
        renewal, and the membership tier that adds perks. Most setup problems come
        from mixing these layers up.
      </p>
      <p>
        This guide is about configuring what your studio sells inside Mindbody. If
        you want to know what Mindbody itself costs as software, that is covered in
        a separate guide.
      </p>

      <h2 id="how-mindbody-structures-what-you-sell">
        How Mindbody structures what you sell
      </h2>
      <p>
        Mindbody uses ordinary words in specific ways. &ldquo;Membership&rdquo; in
        particular has two meanings: the everyday one (a client paying monthly) and
        Mindbody&apos;s own one (a perk tier). The table below uses Mindbody&apos;s
        meanings.
      </p>

      <table>
        <thead>
          <tr>
            <th>Mindbody term</th>
            <th>What it is</th>
            <th>What it controls</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Service category</td>
            <td>A group of classes, courses or appointments that share pricing</td>
            <td>
              Which classes a pricing option can be used for. Pricing in a category
              applies to every class in that category.
            </td>
          </tr>
          <tr>
            <td>Revenue category</td>
            <td>A reporting label on a pricing option</td>
            <td>
              Where the sale appears in reports. Mindbody recommends matching it to
              the service category.
            </td>
          </tr>
          <tr>
            <td>Pricing option</td>
            <td>
              The pass a client buys: drop-in, class pack, unlimited pass or intro
              offer
            </td>
            <td>
              Number of sessions, expiry, activation, usage limits, online sale and
              price
            </td>
          </tr>
          <tr>
            <td>Membership (tier)</td>
            <td>
              A set of perks attached to a pricing option, created in Clients &gt;
              Membership Settings
            </td>
            <td>
              Discounts, members-only booking, early access, priority waitlisting
              and similar perks
            </td>
          </tr>
          <tr>
            <td>Contract</td>
            <td>A recurring agreement that bills the client on autopay</td>
            <td>
              Billing schedule, number of payments, start date, renewal or expiry,
              agreement terms
            </td>
          </tr>
          <tr>
            <td>Autopay</td>
            <td>Each scheduled payment taken under a contract</td>
            <td>When the client is charged and when their pricing option is renewed</td>
          </tr>
          <tr>
            <td>Package</td>
            <td>A bundle of services and products sold together</td>
            <td>Not available on Starter</td>
          </tr>
          <tr>
            <td>Intro offer</td>
            <td>
              A setting on a pricing option (or a contract set up as an intro
              offer) limited to new clients, or to new and existing clients
            </td>
            <td>Who can buy it and how often</td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>
          Sources: Mindbody Support Center articles on pricing options, class
          pricing, the Memberships settings screen and contracts.
        </em>
      </p>

      <h2 id="which-to-use">
        Drop-in, class pack, unlimited or capped membership: which to use
      </h2>
      <p>
        Most studios sell some mix of drop-ins, class packs and recurring
        memberships. Each one maps to a different setup in Mindbody. When you add
        pricing to a class, Mindbody offers these types: Intro Offer, Single
        Session, Multiple Sessions, Unlimited Sessions and Autopay/Contract.
      </p>

      <table>
        <thead>
          <tr>
            <th>What you want to sell</th>
            <th>Client commitment</th>
            <th>How it is billed</th>
            <th>Mindbody setup</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Drop-in class</td>
            <td>None</td>
            <td>Paid once</td>
            <td>Single Session pricing option</td>
          </tr>
          <tr>
            <td>Class pack (for example, 10 classes)</td>
            <td>Low. Pay up front, use over time</td>
            <td>Paid once</td>
            <td>
              Multiple Sessions pricing option with an expiry and activation rule
            </td>
          </tr>
          <tr>
            <td>Unlimited pass for a fixed period</td>
            <td>Low to medium</td>
            <td>Paid once</td>
            <td>Unlimited Sessions pricing option with a duration</td>
          </tr>
          <tr>
            <td>Recurring unlimited membership</td>
            <td>Ongoing</td>
            <td>Autopay</td>
            <td>
              Contract that sells an Unlimited Sessions pricing option on each
              autopay
            </td>
          </tr>
          <tr>
            <td>
              Recurring capped membership (for example, 8 classes a month, no more
              than 2 a week)
            </td>
            <td>Ongoing</td>
            <td>Autopay</td>
            <td>
              Contract plus a pricing option with a session count and a usage limit
            </td>
          </tr>
          <tr>
            <td>Intro offer</td>
            <td>Trial</td>
            <td>Paid once, or as a short intro contract</td>
            <td>
              Pricing option with the introductory offer setting, or a contract set
              up as an intro offer
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Mindbody&apos;s own blog treats class packs as a step towards membership:
        clients who visit more often learn the value of regular classes and are
        more likely to commit (Mindbody, updated 7 October 2025). That is worth
        keeping in mind when you decide how your intro offers, packs and
        memberships relate to each other.
      </p>
      <p>
        <strong>Illustrative example (not a client case):</strong> a small Pilates
        studio might sell one drop-in, a 5-class pack, a 10-class pack, an
        8-classes-a-month membership capped at 2 a week, and an unlimited
        membership. That is five pricing options for its reformer service category,
        plus two contracts for the recurring memberships.
      </p>

      <h2 id="decisions-before-you-build">Decisions to make before you build anything</h2>
      <p>
        Mindbody will store whatever you configure, including choices that confuse
        clients or staff. Settle these questions on paper first.
      </p>

      <h3 id="service-categories">Service categories and pricing relationships</h3>
      <p>
        Because pricing in a service category applies to every class in that
        category, your categories decide what each pass can book. If mat classes and
        reformer classes need different prices, they usually need separate service
        categories. If one pass should cover several categories, Mindbody&apos;s
        pricing relationships let you share pricing options across categories
        instead of duplicating them (Mindbody).
      </p>

      <h3 id="how-many-options">How many pricing options to offer</h3>
      <p>
        Mindbody suggests keeping fewer than 7 pricing options per service category
        (Mindbody blog, updated 23 June 2025). Fewer options are easier for clients
        to choose between online and easier for front-desk staff to sell correctly.
      </p>

      <h3 id="expiry-and-activation">Expiry and activation</h3>
      <p>
        By default, single-session and multiple-session pricing options expire 12
        months after sale, and unlimited options expire after 1 month. You can set
        expiry anywhere from 0 to 999 days or months. Activation can start on the
        sale date or on the client&apos;s first visit (Mindbody).
      </p>
      <p>
        First-visit activation is kinder to clients who buy a pack as a gift or
        before a holiday. Sale-date activation is simpler to explain and keeps
        expiry dates predictable.
      </p>

      <h3 id="usage-limits">Usage limits</h3>
      <p>
        A usage limit caps how often a pricing option can be used per week, per
        calendar month or per rolling month. This is how you build a capped
        membership, such as &ldquo;2 classes a week&rdquo;.
      </p>

      <h3 id="member-perks">Member perks</h3>
      <p>
        Decide which perks, if any, members should get: retail or service
        discounts, members-only booking, early access to booking or priority
        waitlisting. These live on the membership tier, not on the contract.
      </p>

      <h3 id="renewal-policy">Renewal, suspension and cancellation policy</h3>
      <p>
        Decide whether each recurring membership runs for a set number of payments
        or month to month, whether it renews or expires at the end, whether clients
        can pause it, and whether clients can terminate it online. Some of these
        choices are hard to change later for clients who have already signed, so
        they belong in the plan, not in a later fix.
      </p>

      <h3 id="agreement-terms">Agreement terms</h3>
      <p>
        Contracts carry agreement terms, which clients accept when they buy. Write
        these with your own policies (and your own legal advice where needed).
        Mindbody supports replace phrases in the terms, so one template can be
        reused across contracts.
      </p>

      <h2 id="how-to-set-up-a-class-pack">How to set up a class pack in Mindbody</h2>
      <p>
        A class pack is a Multiple Sessions pricing option. In current Mindbody
        accounts, you create it when adding pricing to a class, under Services
        &amp; Products. On Accelerate and Ultimate you can also use the Pricing
        Options settings screen, which has more advanced settings (Mindbody).
      </p>
      <ol>
        <li>
          Choose the service category the pack should cover. The pack will work for
          every class in that category.
        </li>
        <li>Choose Multiple Sessions as the pricing type and enter the number of sessions.</li>
        <li>
          Give it a clear name (up to 50 characters). Clients see this name online,
          so &ldquo;10 Reformer Classes&rdquo; works better than an internal code.
        </li>
        <li>
          Set the revenue category. Mindbody recommends matching it to the service
          category so reports stay clean.
        </li>
        <li>Enter the Price, and the Online price if it differs.</li>
        <li>
          Set the expiry, and choose whether it activates on the sale date or the
          client&apos;s first visit.
        </li>
        <li>
          Add a usage limit only if you want to cap how often the pack can be used.
        </li>
        <li>Choose whether to sell it online, and set tax.</li>
        <li>
          Set the introductory offer field to No, unless this pack is meant only for
          new clients.
        </li>
      </ol>
      <p>
        Exact field order varies by package and version. If a pricing option should
        only be sold as part of a contract (or, on Accelerate and Ultimate, a
        package) rather than on its own, use the setting &ldquo;Only allow clients
        to purchase this in a contract or package&rdquo;.
      </p>

      <h3 id="off-peak-packs">Off-peak and restricted packs</h3>
      <p>
        Time access restrictions (for example, an off-peak or weekend-only pass) are
        set on the Pricing Options settings screen, so they need Accelerate or
        Ultimate. Mindbody notes that a client who hits a time restriction cannot
        book other classes in the same service category with that pass, so it
        suggests a separate service category for restricted classes. Time
        restrictions do not work with course pricing options (Mindbody).
      </p>

      <h3 id="custom-activation">Custom activation dates</h3>
      <p>
        A custom activation date (for example, a pass that starts on a launch date)
        is only available on the Pricing Options settings screen, and only when
        &ldquo;Pricing Option Activation Dates - Enforce&rdquo; is enabled. It
        cannot be used once the option sits inside a contract or package. With
        first-visit activation, an unused pass rolls over (Mindbody).
      </p>

      <h2 id="how-to-set-up-a-recurring-membership">
        How to set up a recurring membership with a contract
      </h2>
      <p>
        A recurring membership in Mindbody is a contract. The contract bills the
        client on autopay and, on each autopay, gives the client the pricing option
        inside it. Contracts can hold pricing options, rooms, digital media,
        products (not on Starter), account payments, gift cards and a registration
        fee (Mindbody).
      </p>

      <h3 id="step-1-build-pricing-option">
        Step 1: build the pricing option the contract will sell
      </h3>
      <p>
        Create the pricing option first. Its duration should match the length of
        each autopay. If members pay every 4 weeks, the pass should last 4 weeks.
        Mindbody warns that a pass lasting the whole contract overlaps with each new
        pass and gives members extra access (Mindbody).
      </p>
      <p>Mindbody describes four common ways to set up a pricing option inside a contract:</p>
      <ul>
        <li>
          <strong>No rollover:</strong> the duration matches the autopay, so unused
          sessions end when the next payment runs.
        </li>
        <li>
          <strong>Limited rollover:</strong> some unused sessions can carry over,
          within limits you set.
        </li>
        <li>
          <strong>Ongoing rollover:</strong> the pricing option activates on first
          visit, so unused sessions keep carrying forward.
        </li>
        <li>
          <strong>Zero-session perks only:</strong> the contract gives perks
          (through a membership tier) but no classes.
        </li>
      </ul>

      <h3 id="step-2-how-autopay-runs">Step 2: choose how autopay runs</h3>
      <p>
        Under Run autopay, choose &ldquo;On a set schedule (recommended)&rdquo; or
        &ldquo;When the pricing options run out&rdquo;. A set schedule is the usual
        choice for a monthly membership. Billing when the pricing option runs out
        suits a pay-as-you-go pack that refills itself.
      </p>

      <h3 id="step-3-set-or-month-to-month">
        Step 3: choose a set number of autopays or month-to-month
      </h3>
      <p>
        You can bill for a set number of autopays, at an interval in weeks, months
        or years (the default is 12 payments and the maximum is 99), or
        month-to-month. Mindbody recommends set-number contracts &ldquo;whenever
        possible&rdquo; (Mindbody), because month-to-month contracts have more
        limits:
      </p>

      <table>
        <thead>
          <tr>
            <th>Behavior</th>
            <th>Set number of autopays</th>
            <th>Month-to-month</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Can be an intro offer</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
          <tr>
            <td>Can renew or expire at the end</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
          <tr>
            <td>Free first or last autopay</td>
            <td>Yes</td>
            <td>No</td>
          </tr>
          <tr>
            <td>Can be suspended</td>
            <td>Yes</td>
            <td>No. Terminate it and sell it again later.</td>
          </tr>
          <tr>
            <td>Effect of changes</td>
            <td>Depends on the change (see mistakes below)</td>
            <td>Changes affect the next autopay only</td>
          </tr>
        </tbody>
      </table>

      <p>
        <em>
          Sources: set schedule vs month-to-month and month-to-month setup.
        </em>
      </p>

      <h3 id="step-4-four-week-billing">
        Step 4: use 4-week billing if you cap weekly visits
      </h3>
      <p>
        If your membership has a weekly cap, Mindbody recommends billing every 4
        weeks rather than monthly. Months contain different numbers of weeks, so a
        monthly bill with a weekly cap gives members a different number of usable
        weeks from one month to the next.
      </p>

      <h3 id="step-5-start-date">Step 5: set the start date</h3>
      <p>
        Contracts can start on the sale date, the 1st, the 15th, the last day of the
        month, the 1st or 15th, the 1st or 16th, the 15th or last day, or a specific
        date. Aligning start dates (for example, all members on the 1st or 15th)
        makes billing days predictable for your team.
      </p>

      <h3 id="step-6-after-last-payment">
        Step 6: decide what happens after the last payment
      </h3>
      <p>
        For a set-number contract, choose whether it expires or renews
        automatically after the final autopay.
      </p>

      <h3 id="step-7-remaining-settings">
        Step 7: review the remaining contract settings
      </h3>
      <ul>
        <li>Sell online, with an online description</li>
        <li>Discount percentage and contract deposit</li>
        <li>Make the first or last autopay free</li>
        <li>Which locations can sell it</li>
        <li>
          Whether clients can terminate online (this applies retroactively to
          clients who already hold the contract)
        </li>
        <li>Restrict purchase to clients with certain memberships</li>
        <li>Barcode ID</li>
        <li>Agreement terms, with replace phrases</li>
      </ul>
      <p>
        Mindbody also notes that contracts of 90 weeks or longer appear in branded
        web tools and the branded app as indefinite, auto-renewing subscriptions,
        with FTC subscription wording. Check your own obligations on auto-renewal
        and cancellation with a qualified adviser; this guide does not give legal
        advice.
      </p>

      <h2 id="how-to-add-membership-tiers">How to add membership tiers and perks</h2>
      <p>
        A Mindbody membership tier is created in Clients &gt; Membership Settings
        and then attached to a pricing option. When a client buys that pricing
        option, they become a member of that tier (Mindbody).
      </p>
      <p>Perks you can attach to a tier include:</p>
      <ul>
        <li>Retail and service discounts</li>
        <li>Members-only online booking, by service category</li>
        <li>Early access to booking</li>
        <li>Priority waitlisting</li>
        <li>Members-only self sign-in</li>
        <li>Unpaid scheduling</li>
      </ul>
      <p>
        If a client holds more than one tier, the tier&apos;s sort order (priority)
        decides which one applies. Set this deliberately when you sell, for example,
        a student tier and a full membership tier.
      </p>
      <p>
        <strong>Two limits to plan around</strong>
      </p>
      <ul>
        <li>
          Membership discounts do not apply to contracts or packages, and they
          cannot be combined with other discounts.
        </li>
        <li>
          Contracts ignore intro, early-bird and members-only discounts on the
          pricing options inside them, and they do not enforce members-only
          restrictions (Mindbody).
        </li>
      </ul>
      <p>
        In practice, if you want members to pay less for a recurring plan, set the
        lower price on the contract itself rather than expecting a member discount
        to apply.
      </p>
      <p>
        If you sell video content, pricing options have a &ldquo;Video on
        demand&rdquo; access setting. Livestream and on-demand video are paid
        Mindbody add-ons, so check what your account includes before promising
        online access as a perk.
      </p>

      <h2 id="intro-offers-leading-into-membership">
        Intro offers that lead into a membership
      </h2>
      <p>
        An intro offer can be a pricing option with the introductory offer setting
        (New clients only, or New and existing clients) or a contract set up as an
        intro offer. Mindbody&apos;s guidance for intro contracts is specific
        (Mindbody):
      </p>
      <ul>
        <li>An intro contract is limited to one per client.</li>
        <li>
          Set the intro contract to expire, not renew. If it renews, the client
          keeps paying the intro rate.
        </li>
        <li>
          To move the client straight onto a full membership, sell the regular
          contract on the same ticket, starting the day after the intro ends, with
          Pay Now cleared.
        </li>
        <li>Intro contracts cannot be month-to-month.</li>
      </ul>
      <p>
        The setup only handles billing. Turning intro clients into members also
        depends on follow-up, which is part of deciding{' '}
        <a href="/blog/do-i-need-a-consultant-to-implement-mindbody">
          whether you need a Mindbody consultant
        </a>{' '}
        or can run it yourself.
      </p>

      <h2 id="renewals-suspensions-cancellations">
        Renewals, suspensions, cancellations and failed payments
      </h2>
      <p>
        These are the behaviors that most often surprise studio owners after
        launch. All come from Mindbody&apos;s contracts FAQ and contract management
        articles.
      </p>

      <table>
        <thead>
          <tr>
            <th>Situation</th>
            <th>What Mindbody does</th>
            <th>What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>You change a contract to &ldquo;expire&rdquo; or deactivate it</td>
            <td>Clients who already bought it keep renewing</td>
            <td>Clear Auto-renewing? on each existing client&apos;s contract</td>
          </tr>
          <tr>
            <td>You swap the pricing option or edit agreement terms</td>
            <td>Existing contracts do not update</td>
            <td>Terminate and resell the contract for clients who should move</td>
          </tr>
          <tr>
            <td>Termination date is the same as the next autopay date</td>
            <td>That autopay is still charged</td>
            <td>Set the termination date before the next autopay</td>
          </tr>
          <tr>
            <td>Final autopay is declined</td>
            <td>Auto-renewal stops</td>
            <td>
              Enable &ldquo;Convert Declined Credit Card AutoPays to Negative
              Account Balances after [X] Days&rdquo; if you want renewal to
              continue
            </td>
          </tr>
          <tr>
            <td>A month-to-month autopay is declined</td>
            <td>The contract pauses until the autopay runs successfully</td>
            <td>Follow up with the client and rerun the payment</td>
          </tr>
          <tr>
            <td>Price or discount changed at the Point of Sale</td>
            <td>All future autopays use the new amount</td>
            <td>Change prices at sale only when you mean it to last</td>
          </tr>
          <tr>
            <td>Sessions or duration changed on the pricing option</td>
            <td>Read again at each autopay</td>
            <td>Changes reach existing members at their next payment</td>
          </tr>
          <tr>
            <td>Tax changed on a pricing option</td>
            <td>Affects contracts already sold</td>
            <td>Check existing members before changing tax settings</td>
          </tr>
          <tr>
            <td>Member wants to pause</td>
            <td>
              Set-number contracts can be suspended; month-to-month cannot
            </td>
            <td>For month-to-month, terminate and resell later</td>
          </tr>
        </tbody>
      </table>

      <h2 id="what-depends-on-your-plan">What depends on your Mindbody plan</h2>
      <p>
        Mindbody currently sells Starter, Accelerate and Ultimate. The core tools
        for memberships and class packs are on every current plan, but several
        settings in this guide need Accelerate or Ultimate. This table summarizes
        Mindbody&apos;s software packages breakdown.
      </p>

      <table>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Starter</th>
            <th>Accelerate and Ultimate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Single, multiple and unlimited pricing options, contracts, autopay
              billing, membership tracking, scheduling restrictions, pricing
              relationships, dynamic pricing, promoted intro offers
            </td>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>
              Pricing Options settings screen (advanced settings, custom activation
              date, time access restrictions)
            </td>
            <td>No</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Sell packages (bundles of services and products)</td>
            <td>No</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Promotions (promo codes)</td>
            <td>No</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Products in contracts</td>
            <td>No</td>
            <td>Yes (and some legacy plans)</td>
          </tr>
          <tr>
            <td>Online store</td>
            <td>Services only</td>
            <td>Products and services</td>
          </tr>
          <tr>
            <td>No-show and late-cancel fee management</td>
            <td>No</td>
            <td>Accelerate V2, Ultimate V2 and Ultimate Plus only</td>
          </tr>
          <tr>
            <td>Customizable staff permissions</td>
            <td>No (pre-set only)</td>
            <td>Yes</td>
          </tr>
        </tbody>
      </table>

      <p>
        A few conditions apply. Ultimate Plus and Version 1 packages are no longer
        sold to new subscribers, and features vary by region and purchase date.
        Autopay and the online store rely on Mindbody&apos;s integrated payments,
        which are limited to the US, Canada, the UK, Australia and Europe
        (Mindbody).
      </p>
      <p>
        If a setting in this guide is missing from your screen, the cause is usually
        your package or package version rather than a fault. For plan costs, see
        our guide to{' '}
        <a href="/blog/mindbody-pricing">what Mindbody itself costs</a>.
      </p>

      <h2 id="common-setup-mistakes">Common Mindbody membership setup mistakes</h2>
      <ul>
        <li>
          <strong>Pass duration longer than the billing cycle.</strong> A 12-month
          pass inside a monthly contract overlaps with every new pass. Match the
          duration to each autopay.
        </li>
        <li>
          <strong>Monthly billing with a weekly cap.</strong> Members get a
          different number of usable weeks each month. Use 4-week billing instead.
        </li>
        <li>
          <strong>An intro contract left to auto-renew.</strong> The client keeps
          paying the intro rate. Set intro contracts to expire.
        </li>
        <li>
          <strong>Expecting member discounts on contracts.</strong> Membership
          discounts do not apply to contracts or packages. Price the contract
          directly.
        </li>
        <li>
          <strong>Editing a contract and assuming existing clients update.</strong>{' '}
          Swapped pricing options and new terms only affect new sales. Terminate and
          resell where needed.
        </li>
        <li>
          <strong>Restricted passes blocking bookings in the same category.</strong>{' '}
          A time-restricted pass in a shared service category can stop clients
          booking other classes. Use a separate category.
        </li>
        <li>
          <strong>Too many old options still on sale.</strong> Expired intro offers
          and retired packs that still show online confuse clients and front-desk
          staff.
        </li>
        <li>
          <strong>Month-to-month where a pause policy matters.</strong>{' '}
          Month-to-month contracts cannot be suspended, so a freeze policy needs a
          set-number contract or a terminate-and-resell process.
        </li>
      </ul>

      <h2 id="how-to-fix-existing-setup">How to fix an existing Mindbody pricing setup</h2>
      <p>
        Many studios do not start from scratch. They have years of pricing options
        and contracts built by different people. A careful clean-up usually follows
        this order:
      </p>
      <ol>
        <li>
          <strong>Find out what actually sells.</strong> Mindbody suggests reviewing
          the Sales by Service report over six months to see which pricing options
          sold and what share of revenue each brings (Mindbody blog).
        </li>
        <li>
          <strong>List every option per service category.</strong> Flag duplicates,
          near-duplicates and anything not sold recently.
        </li>
        <li>
          <strong>Stop selling before you delete.</strong> Remove retired options
          from online sale first, so clients who already hold them are not affected.
        </li>
        <li>
          <strong>Check existing contracts separately.</strong> Changes to a
          contract template do not reach clients who already bought it, so plan what
          happens to each group of existing members.
        </li>
        <li>
          <strong>Rebuild with the decisions above.</strong> Service categories,
          expiry, activation, usage limits, renewal and termination settings.
        </li>
        <li>
          <strong>Test a contract end to end.</strong> Sell it to a test client,
          then check the first pass, the next billing date, and what happens at
          renewal or termination.
        </li>
      </ol>

      <h2 id="frequently-asked-questions">Frequently asked questions</h2>

      <h3 id="faq-pause-month-to-month">
        Can I pause a month-to-month membership in Mindbody?
      </h3>
      <p>
        No. Mindbody does not allow month-to-month contracts to be suspended. To
        pause one, terminate it and sell it again when the client returns. Set-number
        contracts can be suspended.
      </p>

      <h3 id="faq-discounts-on-contracts">
        Do member discounts apply to contracts?
      </h3>
      <p>
        No. Mindbody states that membership discounts do not apply to contracts or
        packages. Contracts also ignore intro, early-bird and members-only discounts
        on the pricing options inside them. Set the price you want on the contract
        itself.
      </p>

      <h3 id="faq-auto-renew">Why didn&apos;t a contract auto-renew?</h3>
      <p>
        A common cause is a declined final autopay, which stops auto-renewal unless
        &ldquo;Convert Declined Credit Card AutoPays to Negative Account Balances
        after [X] Days&rdquo; is enabled. Also check that the contract was set to
        renew, and that Auto-renewing? was not cleared on the client&apos;s
        contract.
      </p>

      <h3 id="faq-cancel-online">Can clients cancel their contract online?</h3>
      <p>
        Only if you allow it. Each contract has a setting for whether clients can
        terminate online. Changing it applies retroactively, including to clients
        who already hold the contract.
      </p>

      <h3 id="faq-starter-packages">
        Can Starter sell packages or promo codes?
      </h3>
      <p>
        No. On Mindbody&apos;s current breakdown, selling packages and running
        promotions (promo codes) need Accelerate or Ultimate. Starter can sell
        single, multiple and unlimited pricing options and contracts.
      </p>

      <h3 id="faq-rollover">Can class packs roll over inside a contract?</h3>
      <p>
        Yes, if you set them up that way. Mindbody describes limited rollover and
        ongoing rollover setups. Ongoing rollover uses a pricing option that
        activates on the client&apos;s first visit. If you do not want rollover,
        match the pass duration to the autopay.
      </p>

      <h2 id="when-to-get-help">When to get help with your Mindbody setup</h2>
      <p>
        You can build everything in this guide yourself, and a studio with a
        drop-in, a couple of class packs and one membership often does. Outside help
        tends to be worth it when you are moving members from another system,
        cleaning up years of overlapping options and contracts, running several
        locations, or changing membership terms for clients who are already on
        autopay.
      </p>
      <p>
        Sage Kite offers{' '}
        <a href="/platforms/mindbody">Mindbody setup and consulting</a>, including
        pricing options, contracts and membership clean-ups. A single fix, such as
        one contract that is not renewing correctly, is a valid reason to get in
        touch. Sage Kite quotes each project based on its scope, after looking at
        what your account needs.
      </p>
    </>
  );
}