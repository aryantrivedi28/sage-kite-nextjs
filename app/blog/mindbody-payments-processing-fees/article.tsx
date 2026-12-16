/**
 * Article body for /blog/mindbody-payments-processing-fees. Kept in its own
 * file because it is long; post.tsx points `content` at it.
 */
export default function MindbodyPaymentsProcessingFeesArticle() {
  return (
    <>
      <p>
        <em>
          Last verified 16 December 2026 against Mindbody&apos;s payments page,
          pricing page and Support Center articles for US businesses. Mindbody
          updates its payment terms, so confirm every figure in your own quote and
          Payments Portal.
        </em>
      </p>
      <p>
        Mindbody processing fees are charged per transaction and are separate from
        your Mindbody subscription. With Mindbody Payments, Mindbody&apos;s
        built-in processor, you pay a percentage of each sale plus a fixed fee of
        $0.10 to $0.30, and nothing when you don&apos;t process. Mindbody says there
        are no extra monthly processing fees, setup fees or long-term contracts.
        What it does not publish is the US percentage itself: you get your rates by
        asking Mindbody, and they are disclosed to you before you submit the
        application.
      </p>
      <p>
        So what your studio actually pays depends on two things specific to you: the
        rates in your quote and the way your clients pay. A studio where most
        revenue comes from autopay memberships and online bookings pays mostly at
        the card-not-present rate. A studio that sells a lot of in-person drop-ins
        pays more of its total in fixed fees.
      </p>
      <p>
        This guide is written for owners and managers of US fitness, yoga, Pilates
        and wellness studios that use Mindbody or are deciding whether to switch to
        Mindbody Payments. It sets out what Mindbody publishes, what it doesn&apos;t,
        the other payment-related costs to budget for, and how to model your own
        monthly cost before you sign. For subscription prices and plans, see our
        separate <a href="/blog/mindbody-pricing">guide to Mindbody pricing</a>.
      </p>

      <h2 id="mindbody-processing-fees-at-a-glance">
        Mindbody processing fees at a glance
      </h2>
      <p>
        <em>
          Table 1. What Mindbody publishes about Mindbody Payments (US), checked 16
          December 2026
        </em>
      </p>

      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Short answer</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Is processing included in the subscription?</td>
            <td>No. Processing is charged per transaction on top of your plan.</td>
            <td>Mindbody fees explained</td>
          </tr>
          <tr>
            <td>Which plans can use Mindbody Payments?</td>
            <td>Every plan.</td>
            <td>Mindbody pricing FAQ</td>
          </tr>
          <tr>
            <td>Monthly, setup or contract fees for processing?</td>
            <td>None, according to Mindbody.</td>
            <td>Mindbody Payments page</td>
          </tr>
          <tr>
            <td>US percentage rate</td>
            <td>Not published. Email Mindbody to request your rates.</td>
            <td>Processing rates overview</td>
          </tr>
          <tr>
            <td>Fixed fee per transaction</td>
            <td>$0.10 to $0.30 (North America and Asia)</td>
            <td>Mindbody pricing FAQ</td>
          </tr>
          <tr>
            <td>What changes the rate?</td>
            <td>Whether the card is present or not, not the card type.</td>
            <td>Processing rates overview</td>
          </tr>
        </tbody>
      </table>

      <h2 id="how-mindbody-payments-works">How Mindbody Payments works</h2>
      <p>
        Mindbody Payments is the payment processor built into the Mindbody software.
        It is powered by Stripe, but you don&apos;t open a Stripe account or deal
        with Stripe directly. Mindbody&apos;s FAQ says plainly that &ldquo;Stripe
        does not support Mindbody customers&rdquo;: account changes happen in the
        Payments Portal inside your Mindbody site, and every other question goes to
        Mindbody Customer Support (Mindbody Payments FAQ).
      </p>
      <p>In practice, that means:</p>
      <ul>
        <li>
          <strong>One place for payments and bookings.</strong> Card payments taken
          at the front desk, in your online store and in the Mindbody app are
          recorded against the client&apos;s profile and the sale, so you don&apos;t
          reconcile a separate processor portal.
        </li>
        <li>
          <strong>Fees come out before you are paid.</strong> Mindbody collects the
          client&apos;s payment, deducts the processing fee and deposits the rest.
          Mindbody calls this a net payout (Mindbody Payments FAQ).
        </li>
        <li>
          <strong>Your rates live in the Payments Portal.</strong> Once approved,
          your rates appear in the Payments Portal&apos;s Account section, below
          Banking Info, with the date the agreement was signed and who signed it
          (Processing rates overview).
        </li>
        <li>
          <strong>It is optional.</strong> Mindbody says it doesn&apos;t require you
          to use Mindbody Payments to run your business on its software. There are
          trade-offs, covered in the section on other processors below.
        </li>
      </ul>

      <h2 id="what-mindbody-publishes">
        What Mindbody publishes about processing fees, and what it doesn&apos;t
      </h2>
      <p>
        Mindbody publishes the structure of its US pricing (a percentage plus a
        fixed fee) and many of the surrounding costs. It does not publish the US
        percentage. Its processing rates article lists exact rates for Canada, the UK,
        the EU and other markets, but the US row says only: &ldquo;Email us at
        joinmbpayments@mindbodyonline.com to learn more about our rates in the
        US.&rdquo; Mindbody&apos;s own fees guide says the same thing in a different
        way: &ldquo;Your processing rate depends on your account, so ask the Mindbody
        team to include a breakdown of these fees in your quote&rdquo; (Mindbody fees
        explained).
      </p>
      <p>
        <em>
          Table 2. Published and unpublished Mindbody Payments figures for US studios
        </em>
      </p>

      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Status</th>
            <th>What to rely on</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Percentage rate for US card payments</td>
            <td>Not published</td>
            <td>
              Your written quote and the rates shown before you submit the
              application
            </td>
          </tr>
          <tr>
            <td>Fixed fee per transaction</td>
            <td>Published as a range: $0.10 to $0.30</td>
            <td>Ask which fixed fee applies to your account</td>
          </tr>
          <tr>
            <td>Card-present vs card-not-present pricing</td>
            <td>Published: they are priced differently</td>
            <td>Ask for both rates</td>
          </tr>
          <tr>
            <td>US ACH (bank account) rate and return fees</td>
            <td>Not published in the US rates table</td>
            <td>Ask Mindbody</td>
          </tr>
          <tr>
            <td>Apple Pay and Klarna rates in the US</td>
            <td>
              Not published; Mindbody says rates &ldquo;may vary&rdquo; for methods
              like Apple Pay
            </td>
            <td>Ask Mindbody</td>
          </tr>
          <tr>
            <td>Card reader prices</td>
            <td>Not published</td>
            <td>Ask for a hardware quote</td>
          </tr>
          <tr>
            <td>Monthly, setup, PCI or statement fees</td>
            <td>Published: none for Mindbody Payments</td>
            <td>Mindbody payments page and FAQ</td>
          </tr>
          <tr>
            <td>Chargebacks, refunds, declines, Card Updater</td>
            <td>Published (see &ldquo;Other costs&rdquo; below)</td>
            <td>Mindbody Support Center</td>
          </tr>
        </tbody>
      </table>

      <h3 id="why-you-may-see-299-quoted">
        Why you may see 2.99% or 3.60% quoted elsewhere
      </h3>
      <p>
        Several third-party articles and AI-generated answers state US Mindbody rates
        such as &ldquo;2.99% + $0.30&rdquo; for card-present payments, &ldquo;3.60%
        + $0.30&rdquo; for card-not-present payments and a &ldquo;$9.95 monthly
        statement fee&rdquo;. None of these figures appears on Mindbody&apos;s
        current payments, pricing or rates pages. Some may be old rates, some may
        come from individual quotes, and the statement fee contradicts
        Mindbody&apos;s statement that there are no additional monthly fees. Treat
        them as unverified. The only rate that matters for your studio is the one in
        your own agreement.
      </p>

      <h2 id="card-present-vs-card-not-present">
        Card-present vs card-not-present: the split that sets your cost
      </h2>
      <p>
        Mindbody prices each card payment by how it was taken, not by what kind of
        card it was. Its rates article says Mindbody Payments &ldquo;does not assess
        card fees based on card types. Fees are based solely on the card&apos;s
        payment method: card-present or card-not-present.&rdquo; A rewards card, a
        debit card and an Amex card taken the same way cost the same.
      </p>
      <p>
        Card-present (CP) means the client&apos;s physical card is tapped or inserted
        on a supported reader at your business. Card-not-present (CNP) means the card
        isn&apos;t physically read: it was stored on file or entered online, as with
        autopays and web or app purchases. CNP payments carry more fraud and dispute
        risk, so processors generally charge more for them (Processing rates
        overview).
      </p>
      <p>
        <em>Table 3. Which Mindbody rate applies to common studio transactions</em>
      </p>

      <table>
        <thead>
          <tr>
            <th>How the client pays</th>
            <th>Rate type</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Autopay for a membership or contract</td>
            <td>Card-not-present</td>
            <td>Always CNP, &ldquo;because the card is stored&rdquo;</td>
          </tr>
          <tr>
            <td>Online store purchase (your website booking)</td>
            <td>Card-not-present</td>
            <td></td>
          </tr>
          <tr>
            <td>Purchase in the Mindbody app</td>
            <td>Card-not-present</td>
            <td></td>
          </tr>
          <tr>
            <td>Tap or insert on a Stripe Reader S710 or M2</td>
            <td>Card-present</td>
            <td>Also applies to the older WisePOS E</td>
          </tr>
          <tr>
            <td>Card swiped through an older MagTek reader (desktop or mobile)</td>
            <td>Card-not-present</td>
            <td>
              Mindbody: these &ldquo;transmit at the higher stored credit card
              rate&rdquo;
            </td>
          </tr>
          <tr>
            <td>Card number typed in at the front desk</td>
            <td>Usually card-not-present</td>
            <td>
              The card isn&apos;t read by a reader; Mindbody doesn&apos;t list this
              case explicitly, so confirm
            </td>
          </tr>
          <tr>
            <td>Apple Pay and similar wallets</td>
            <td>May differ</td>
            <td>Mindbody says rates &ldquo;may vary&rdquo;; ask for yours</td>
          </tr>
        </tbody>
      </table>

      <p>Two practical points follow from this:</p>
      <ul>
        <li>
          <strong>Membership studios pay mostly at the CNP rate.</strong> If most of
          your revenue comes from monthly autopays and online class bookings, the CNP
          rate drives almost all of your processing cost. Comparing quotes on the
          lower card-present rate gives a misleading picture.
        </li>
        <li>
          <strong>Old swipers quietly cost more.</strong> If your front desk still
          swipes cards on a MagTek reader, those sales are billed at the CNP rate.
          Mindbody&apos;s own advice to switching studios is to tap or insert on the
          S710, WisePOS E or M2 to get the lower card-present rate (Getting started
          as an existing US payments client).
        </li>
      </ul>

      <h2 id="payment-methods-available">
        Payment methods available to US studios
      </h2>
      <p>
        According to Mindbody&apos;s FAQ, US businesses on Mindbody Payments can
        accept:
      </p>
      <ul>
        <li>
          <strong>Cards (card-not-present):</strong> Visa, Mastercard, American
          Express, Discover and Diners Club, through autopay, the online store, the
          Mindbody app and keyed entry.
        </li>
        <li>
          <strong>Cards (card-present):</strong> the Stripe Reader S710 desk terminal
          and Stripe Reader M2 mobile reader. The WisePOS E desk terminal and BBPOS
          mobile reader are still supported but no longer sold.
        </li>
        <li>
          <strong>Tap to Pay:</strong> with an iPhone and the Mindbody Business app,
          staff can take contactless payments without a separate reader.
          Mindbody&apos;s switching guide also mentions Tap to Pay on Android.
          Mindbody&apos;s rates article doesn&apos;t say which rate applies to
          phone-based Tap to Pay, so confirm it.
        </li>
        <li>
          <strong>ACH (bank account payments):</strong> for autopays and in-person
          sales only. ACH &ldquo;cannot be accepted through the online store.&rdquo;
          You can agree to ACH when you apply or add it later through Mindbody.
        </li>
        <li>
          <strong>Klarna:</strong> listed as a US payment method.
        </li>
      </ul>
      <p>A few rules catch studios out:</p>
      <ul>
        <li>The minimum card transaction is $0.50.</li>
        <li>
          FSA and HSA cards only work for businesses coded as medical service
          providers.
        </li>
        <li>
          Mindbody Payments hardware can&apos;t read gift cards that lack a major
          card-network logo. Use the Gift Card payment method instead.
        </li>
      </ul>
      <p>
        Card readers are bought separately. Mindbody does not publish reader prices,
        and its hardware page says availability &ldquo;varies by market&rdquo;
        (Mindbody hardware). The Stripe readers only work with Mindbody Payments, so
        ask for hardware pricing in the same quote as your rates.
      </p>

      <h2 id="other-payment-costs">Other Mindbody payment costs to budget for</h2>
      <p>
        Processing fees are the largest payment cost, but not the only one. The
        figures below are Mindbody&apos;s published US figures. Not every studio will
        pay every one: a studio that never lists on the Mindbody app has no
        marketing-tool fees, and a studio that rarely gets disputes may go months
        without a chargeback fee.
      </p>
      <p>
        <em>
          Table 4. Payment-related costs Mindbody publishes for US studios, checked
          16 December 2026
        </em>
      </p>

      <table>
        <thead>
          <tr>
            <th>Cost</th>
            <th>Published figure (US)</th>
            <th>How it is charged</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Credit card chargeback</td>
            <td>$15 per dispute</td>
            <td>Refunded if you win the dispute</td>
            <td>Chargeback fees</td>
          </tr>
          <tr>
            <td>ACH chargeback or return</td>
            <td>No chargeback fee listed</td>
            <td>
              Funds go back to the account holder and can&apos;t be recovered
              through the dispute; follow up with the client
            </td>
            <td>Chargeback fees</td>
          </tr>
          <tr>
            <td>Declined or failed card payment</td>
            <td>No fee</td>
            <td>
              &ldquo;Declined, failed, and dishonored credit card transactions are
              not charged fees&rdquo;
            </td>
            <td>Processing rates overview</td>
          </tr>
          <tr>
            <td>Refund</td>
            <td>No refund fee</td>
            <td>
              The original processing fee is not returned; the refund comes out of
              your pending payout
            </td>
            <td>Refund and void guidelines</td>
          </tr>
          <tr>
            <td>Card Updater</td>
            <td>$1 per updated card</td>
            <td>
              Billed monthly on your Mindbody subscription invoice, not deducted from
              payouts
            </td>
            <td>Card Updater FAQ</td>
          </tr>
          <tr>
            <td>Mindbody app marketing-tool sales</td>
            <td>3.5% transaction fee plus 20% marketplace fee</td>
            <td>See the explanation below</td>
            <td>Payouts FAQ (Mindbody app)</td>
          </tr>
          <tr>
            <td>PCI compliance</td>
            <td>No PCI fee; no proof of compliance required</td>
            <td>
              You still have basic PCI responsibilities, such as keeping readers
              secure
            </td>
            <td>Mindbody Payments FAQ</td>
          </tr>
          <tr>
            <td>Card readers</td>
            <td>Not published</td>
            <td>Quoted by Mindbody</td>
            <td>Mindbody hardware</td>
          </tr>
        </tbody>
      </table>

      <h3 id="card-updater">
        Card Updater: worth knowing about before the invoice arrives
      </h3>
      <p>
        Card Updater automatically refreshes stored Visa and Mastercard details when
        a client&apos;s card is replaced or expires, which helps autopays keep
        running. Studios with an integrated Mindbody merchant account are opted in
        automatically for cards attached to active autopays above $0. You can extend
        it to every stored card or switch it off in the Card Updater report. Each
        updated card costs $1, billed on the following month&apos;s subscription
        invoice, so the cost shows up on your Mindbody bill rather than in your
        payouts (Card Updater FAQ).
      </p>

      <h3 id="mindbody-app-marketing-fees">
        Mindbody app marketing-tool fees
      </h3>
      <p>
        When a client buys through a Mindbody app marketing tool, such as a promoted
        intro offer or dynamic pricing, Mindbody&apos;s Payouts FAQ says it deducts
        &ldquo;a flat 3.5% transaction fee&rdquo; plus &ldquo;a 20% marketplace
        fee&rdquo;. These sales are paid into a separate payouts account, daily by
        default, and reach your bank in one to three business days (Payouts FAQ
        (Mindbody app)).
      </p>
      <p>
        Mindbody&apos;s newer guide to new-client costs, last updated 13 November
        2026, describes the 20% charge as applying once, to a new client&apos;s first
        purchase (excluding tax), capped at $30, with no charge for new Mindbody
        customers in their first 60 days (What does a new client from the Mindbody
        app cost?). The Payouts FAQ doesn&apos;t mention the cap. Until Mindbody
        confirms how the two fit together, ask whether the $30 cap applies to every
        marketing-tool sale or only to qualifying first purchases. Our{' '}
        <a href="/blog/mindbody-pricing">Mindbody pricing guide</a> covers which app
        bookings are exempt.
      </p>

      <h2 id="illustrative-calculations">
        What studios actually pay: illustrative calculations
      </h2>
      <p>
        <strong>Important:</strong> Mindbody does not publish US processing
        percentages. The percentages in Tables 5 and 6 are hypothetical, chosen only
        to show how the maths works. They are not Mindbody&apos;s rates and not an
        estimate of what Mindbody will quote you. The fixed fee uses $0.30, the top
        of Mindbody&apos;s published $0.10 to $0.30 range.
      </p>
      <p>Every Mindbody Payments card fee follows the same formula:</p>
      <p>
        <em>
          Processing fee = (transaction amount × your percentage rate) + fixed fee
          per transaction
        </em>
      </p>

      <h3 id="small-transactions-cost-more">Why small transactions cost more in percentage terms</h3>
      <p>
        <em>
          Table 5. HYPOTHETICAL EXAMPLE, not Mindbody rates: one sale at three
          example percentages
        </em>
      </p>

      <table>
        <thead>
          <tr>
            <th>Sale</th>
            <th>Hypothetical 2.5% + $0.30</th>
            <th>Hypothetical 3.0% + $0.30</th>
            <th>Hypothetical 3.5% + $0.30</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>$25 drop-in class</td>
            <td>$0.93 (3.7% of the sale)</td>
            <td>$1.05 (4.2%)</td>
            <td>$1.18 (4.7%)</td>
          </tr>
          <tr>
            <td>$150 class pack</td>
            <td>$4.05 (2.7%)</td>
            <td>$4.80 (3.2%)</td>
            <td>$5.55 (3.7%)</td>
          </tr>
          <tr>
            <td>$199 monthly membership</td>
            <td>$5.28 (2.65%)</td>
            <td>$6.27 (3.15%)</td>
            <td>$7.27 (3.65%)</td>
          </tr>
        </tbody>
      </table>

      <p>
        The fixed fee is the same on every transaction, so it takes a bigger bite out
        of a $25 drop-in than a $199 membership. A studio that sells many single
        classes should ask which fixed fee in the $0.10 to $0.30 range applies to it.
        On 900 transactions a month, the difference between a $0.10 and a $0.30 fixed
        fee is $180 a month.
      </p>

      <h3 id="monthly-bill">How the percentage changes a monthly bill</h3>
      <p>
        <em>
          Table 6. HYPOTHETICAL EXAMPLE, not Mindbody rates: monthly processing cost
          (all card sales, $0.30 fixed fee)
        </em>
      </p>

      <table>
        <thead>
          <tr>
            <th>Example studio</th>
            <th>Monthly card volume</th>
            <th>Transactions</th>
            <th>At hypothetical 2.5%</th>
            <th>At hypothetical 3.0%</th>
            <th>At hypothetical 3.5%</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Small studio</td>
            <td>$15,000</td>
            <td>400</td>
            <td>$495</td>
            <td>$570</td>
            <td>$645</td>
          </tr>
          <tr>
            <td>Mid-size studio</td>
            <td>$40,000</td>
            <td>900</td>
            <td>$1,270</td>
            <td>$1,470</td>
            <td>$1,670</td>
          </tr>
          <tr>
            <td>Larger studio or two locations</td>
            <td>$90,000</td>
            <td>1,800</td>
            <td>$2,790</td>
            <td>$3,240</td>
            <td>$3,690</td>
          </tr>
        </tbody>
      </table>

      <p>
        A useful rule of thumb: every 0.1 percentage point on $40,000 of monthly card
        volume is $40 a month, or $480 a year. That is why the percentage in your
        quote deserves as much attention as the subscription price.
      </p>

      <h3 id="membership-studios-cnp">
        Why membership studios should focus on the card-not-present rate
      </h3>
      <p>
        Autopays are always card-not-present, and so are online and app bookings.
        Take the hypothetical mid-size studio above and assume 85% of its $40,000
        ($34,000) arrives through autopay and online sales. If its quote had a CNP
        rate 0.5 percentage points higher than its CP rate, that gap alone would add
        $170 a month compared with paying the CP rate on the same sales. For this
        studio, the CNP rate is the number to negotiate, compare and track. (These
        figures are illustrative only.)
      </p>

      <h3 id="canada-example">
        A published example of the card-present gap: Canada
      </h3>
      <p>
        Mindbody does publish Canadian rates, which show the CP/CNP gap with real
        figures. These are Canadian rates in Canadian dollars and do not apply to US
        studios.
      </p>
      <p>
        <em>
          Table 7. Published Mindbody Payments rates for CANADA (not US), checked 16
          December 2026
        </em>
      </p>

      <table>
        <thead>
          <tr>
            <th>C$150 sale in Canada</th>
            <th>Published Canadian rate</th>
            <th>Fee</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Charged by autopay (card-not-present)</td>
            <td>2.89% + C$0.25</td>
            <td>C$4.59</td>
          </tr>
          <tr>
            <td>Tapped at the front desk (card-present)</td>
            <td>2.39% + C$0.10</td>
            <td>C$3.69</td>
          </tr>
        </tbody>
      </table>

      <p>
        <strong>Calculations using Mindbody&apos;s published fees.</strong> These use
        only figures Mindbody publishes, so they are not hypothetical, although your
        own totals depend on your sales:
      </p>
      <ul>
        <li>
          $40 intro offer sold through a Mindbody app marketing tool: 20% marketplace
          fee ($8.00) plus 3.5% transaction fee ($1.40) = $9.40 in Mindbody fees. The
          cap doesn&apos;t affect a sale this size.
        </li>
        <li>
          $200 intro package through a marketing tool: 3.5% is $7.00. The 20% fee is
          $40.00, or $30.00 if the $30 cap applies, so the total is $47.00 or $37.00.
          Confirm the cap with Mindbody.
        </li>
        <li>Card Updater: 25 cards updated in November means $25 on your December subscription invoice.</li>
        <li>
          Chargebacks: three lost US card disputes cost $45 in fees, plus the disputed
          amounts. Each $15 fee is refunded if you win.
        </li>
        <li>
          Refunds: refund a $150 class pack in full and the client gets $150 back,
          but the original processing fee is not returned. At the hypothetical 3.0% +
          $0.30 rate, that would be $4.80 you don&apos;t recover.
        </li>
      </ul>

      <h2 id="payouts-refunds-reconciliation">
        Mindbody payouts, refunds and reconciliation
      </h2>

      <h3 id="when-do-you-get-paid">When do you get paid?</h3>
      <p>
        You choose daily, weekly or monthly payouts, and can change the schedule in
        the Payments Portal (Deposit times):
      </p>
      <ul>
        <li>
          <strong>Daily:</strong> the day&apos;s transactions are grouped into a batch
          and sent once processing time has passed. In the US, the minimum is one to
          two business days for cards and Klarna, and two to five business days for
          ACH.
        </li>
        <li>
          <strong>Weekly:</strong> paid on Mondays for transactions from the previous
          Friday to Thursday.
        </li>
        <li>
          <strong>Monthly:</strong> paid on the first of the month or the next
          business day.
        </li>
      </ul>
      <p>
        Plan cash flow around three details. Your first daily payout takes at least
        seven business days. Payouts only go out on business days, so bank holidays
        delay them. And Mindbody &ldquo;may hold the funds&rdquo; if it has questions
        about transactions on your account. If a payout fails, for example because of
        wrong bank details, all payouts are held until you re-verify your banking
        information. Mindbody&apos;s documentation doesn&apos;t describe an instant
        or same-day payout option for US studios.
      </p>

      <h3 id="why-deposit-lower">
        Why your deposit is lower than your sales
      </h3>
      <p>
        Because payouts are net of fees, a day with $2,000 in card sales won&apos;t
        produce a $2,000 deposit. Processing fees are deducted first, and refunds
        come out of the pending payout too. If refunds exceed the pending balance,
        Mindbody pauses payouts until the refund amount is covered (Refund and void
        guidelines). Card Updater charges and some Mindbody app fees appear on your
        subscription invoice instead, so not every payment cost shows up in the same
        place.
      </p>

      <h3 id="how-to-reconcile">How to reconcile Mindbody Payments</h3>
      <p>
        Mindbody Payments doesn&apos;t send paper or monthly processing statements.
        The Payouts report is your statement: it shows gross sales, fees, net deposits
        and deposit dates. Mindbody notes that the Amount column is your gross
        revenue, which is the figure your bookkeeper usually needs (Getting started
        as an existing US payments client). A simple monthly routine is:
      </p>
      <ol>
        <li>Export the Payouts report for the month.</li>
        <li>Match each net deposit to your bank statement by date.</li>
        <li>
          Record gross sales as revenue and fees as a processing expense, rather than
          booking net deposits as revenue.
        </li>
        <li>
          Check the Mindbody subscription invoice for Card Updater and any app fees
          billed in arrears.
        </li>
        <li>
          Review the Account Balances report for failed ACH payments (see below).
        </li>
      </ol>

      <h3 id="failed-ach-autopays">Failed ACH autopays don&apos;t look like failures</h3>
      <p>
        This is one of the easiest payment problems to miss. ACH is not real-time, so
        a client can use their membership for several days before the bank declines
        the payment. When that happens, Mindbody turns the charge into a negative
        balance on the client&apos;s account. The Autopay Detail report still shows
        the charge as successful, and the AutoPay Failed email is not sent (Mindbody
        Payments FAQ). Mindbody recommends checking the Account Balances report
        regularly and following up with the client (Chargeback fees). If you offer
        ACH, make that check part of your weekly front-desk routine. Our{' '}
        <a href="/blog/mindbody-account-cleanup-checklist">
          Mindbody account cleanup checklist
        </a>{' '}
        covers reviewing stored cards and billing loose ends more broadly.
      </p>

      <h2 id="surcharging">Surcharging and passing Mindbody fees to clients</h2>
      <p>
        Mindbody Payments customers in the US who process through Stripe can turn on
        an optional surcharge for eligible credit card transactions. Mindbody says
        the surcharge is &ldquo;clearly disclosed to clients at checkout&rdquo; and
        that you choose whether to turn it on (Mindbody Payments page).
      </p>
      <p>Before you enable it, check three things:</p>
      <ul>
        <li>
          <strong>The law and card-network rules.</strong> Surcharging is regulated.
          Stripe&apos;s US guide says merchants can&apos;t surcharge debit or prepaid
          cards, even when run as credit, that Visa caps credit card surcharges at
          3%, and that some states prohibit surcharging altogether (Stripe: credit
          card surcharges explained). Rules change, so confirm your state&apos;s
          position before you switch it on.
        </li>
        <li>
          <strong>The surcharge itself carries a fee.</strong> Mindbody says that
          where an added transaction fee is enabled, &ldquo;the processing rate
          applies to the entire ticket, including the added fee.&rdquo;
        </li>
        <li>
          <strong>How members will react.</strong> A surcharge on every monthly
          autopay is visible to your most loyal clients. Some studios prefer to build
          processing costs into prices instead. That is a business decision, not a
          setting.
        </li>
      </ul>
      <p>
        Mindbody&apos;s payments page doesn&apos;t spell out the surcharge cap it
        applies, which cards are treated as eligible, or how state restrictions are
        handled in the software. Ask before you enable it.
      </p>

      <h2 id="different-processor">Can you use a different payment processor with Mindbody?</h2>
      <p>
        Yes, according to Mindbody. Its pricing FAQ says it &ldquo;does not require
        you to use its payment processing, Mindbody Payments, to run your business on
        the software&rdquo; and that you can use &ldquo;a third-party payment
        processor of your choice&rdquo; (Mindbody pricing FAQ).
      </p>
      <p>
        The question that matters is which features still work. Mindbody&apos;s
        support content draws a line between integrated processors and everything
        else:
      </p>
      <ul>
        <li>
          For the US, Mindbody lists three integrated processors: TSYS, Elavon and
          Mindbody Payments (Processors by region). Mindbody&apos;s payments page calls
          Mindbody Payments &ldquo;the only payment processor built directly into
          your Mindbody software.&rdquo;
        </li>
        <li>Stripe card readers only work with Mindbody Payments.</li>
        <li>Card Updater requires an integrated Mindbody merchant account.</li>
        <li>
          Surcharging, as described above, is offered to Mindbody Payments customers
          processing through Stripe.
        </li>
      </ul>
      <p>
        What Mindbody&apos;s public documentation does not make clear is how
        autopays, online store sales and app purchases behave when a studio uses a
        processor that isn&apos;t integrated, or whether a new US studio can still
        open an integrated TSYS or Elavon account. If you are considering another
        processor, ask Mindbody in writing which features you would lose, and how
        payments taken outside Mindbody would be recorded against client accounts. A
        lower headline rate rarely makes up for manual autopay handling.
      </p>
      <p>
        As for &ldquo;Mindbody Payments vs Stripe&rdquo; comparisons: because
        Mindbody Payments is powered by Stripe but priced and supported by Mindbody,
        Stripe&apos;s own published rates are not Mindbody&apos;s rates. Compare your
        Mindbody quote with any other processor&apos;s written quote using your own
        payment mix and the formula above.
      </p>

      <h2 id="switching-from-older-processor">
        Switching to Mindbody Payments from an older processor
      </h2>
      <p>
        If your studio already processes through an integrated processor, Mindbody
        says you may be able to switch, and its guide for existing US payments
        clients sets out what to expect (Getting started as an existing US payments
        client):
      </p>
      <ol start={6}>
        <li>
          Apply from your Mindbody site. The application takes about 10 minutes. You
          review the rates before agreeing to them. There is no credit check, but
          there is an identity background check.
        </li>
        <li>
          Wait for setup. The new account is usually reviewed and set up within seven
          business days. Mindbody recommends testing with a low-cost item, such as a
          $1 bottle of water.
        </li>
        <li>
          Add ACH if you need it. If you didn&apos;t previously take ACH payments, ask
          Mindbody to enable it.
        </li>
        <li>
          Order hardware. Existing clients order readers from Payments Portal &gt;
          Hardware &gt; Orders &gt; New Order. Hardware typically arrives in about
          five business days.
        </li>
        <li>
          Keep your old bank account open for at least 90 days to cover final fees or
          chargebacks from your previous processor.
        </li>
        <li>
          Expect a final statement. Mindbody submits your old merchant account for
          closure within two weeks, and any outstanding fees are debited from your
          previous bank account.
        </li>
      </ol>
      <p>
        Things that stay the same include stored client payment details and your
        ability to keep taking card and ACH payments during the switch. Things that
        change include:
      </p>
      <ul>
        <li>
          Network, minimum processing, monthly service and PCI fees no longer apply,
          and fees are deducted from each payout instead of being debited monthly.
        </li>
        <li>
          Transactions processed on the old processor can&apos;t be refunded to the
          card through Mindbody Payments. You refund those by cash, check or another
          method outside Mindbody.
        </li>
        <li>
          American Express cards may decline when you first move over, so Mindbody
          suggests asking clients for updated card details.
        </li>
        <li>
          Payments with a mismatched CVV are blocked, so complete card details matter
          more.
        </li>
      </ul>

      <h2 id="questions-to-ask">
        Questions to ask Mindbody before you sign or switch
      </h2>
      <p>
        Use this checklist when you request a quote. Get the answers in writing.
      </p>
      <ul>
        <li>
          What are my card-present and card-not-present rates, and which fixed fee in
          the $0.10 to $0.30 range applies to me?
        </li>
        <li>What are my rates for ACH, Apple Pay, Klarna and Tap to Pay on a phone?</li>
        <li>Are there ACH return or rejection fees in the US?</li>
        <li>Can my rates change over time, and how would I be notified?</li>
        <li>Are rates negotiable at my monthly volume or payment mix?</li>
        <li>
          Does my plan or any promotion I&apos;m being offered depend on using
          Mindbody Payments?
        </li>
        <li>
          What do the Stripe Reader S710 and M2 cost, and what are the warranty and
          return terms?
        </li>
        <li>
          When will my first payout arrive, and under what conditions would funds be
          held?
        </li>
        <li>
          Is surcharging allowed in my state, which cards can it apply to, and how is
          it configured?
        </li>
        <li>
          Does the $30 cap apply to all Mindbody app marketing-tool sales, and will
          those fees come out of payouts or appear on my invoice?
        </li>
        <li>If I keep another processor, which Mindbody features will not work?</li>
      </ul>
      <p>
        Then run your own numbers. Pull last year&apos;s sales from your current
        reports, split them into card-present, card-not-present and ACH volume, count
        transactions, and apply the quoted rates. That figure, not a headline
        percentage, is what your studio will actually pay.
      </p>

      <h2 id="when-professional-setup-help-is-worthwhile">
        When professional setup help is worthwhile
      </h2>
      <p>
        Mindbody sets your rates and Mindbody Customer Support handles your payments
        account. What it can&apos;t decide for you is how your own payment setup
        should run: which memberships move to autopay, whether to offer ACH, where
        card readers sit, whether surcharging suits your members, and how your team
        reconciles payouts each month. Those choices decide how much of your volume
        falls into the more expensive categories and how quickly failed payments are
        noticed.
      </p>
      <p>
        Sage Kite sets up, fixes and supports Mindbody accounts for studios. On the
        payments side, that can include configuring autopay contracts (see our guide
        to{' '}
        <a href="/blog/mindbody-memberships-class-packs-contracts">
          Mindbody memberships, class packs and contracts
        </a>
        ), planning an ACH rollout, getting new readers and Tap to Pay working at the
        front desk, reviewing surcharging settings with you, and building a payout
        reconciliation routine your team can follow. We are not a payment processor
        and don&apos;t set or negotiate Mindbody&apos;s rates, but we can help you
        prepare the payment-mix data that makes a quote meaningful.
      </p>
      <p>
        If you&apos;d like help with a specific payments workflow, a single fix
        counts. You can{' '}
        <a href="/platforms/mindbody">discuss your Mindbody project with us</a>.
      </p>

      <h2 id="frequently-asked-questions">Frequently asked questions</h2>

      <h3 id="faq-processing-included-starter">
        Is payment processing included in the $79 Mindbody Starter plan?
      </h3>
      <p>
        No. Mindbody Payments is available on every plan, including Starter, but
        processing is charged per transaction on top of the subscription.
        Mindbody&apos;s fees guide lists &ldquo;Integrated payment processing
        (transaction fees apply)&rdquo; separately from plan pricing.
      </p>

      <h3 id="faq-declined-cards">
        Do I pay processing fees on declined cards?
      </h3>
      <p>
        Not with Mindbody Payments. Mindbody says declined, failed and dishonored
        credit card transactions are not charged fees. That differs from some older
        processors, which charge for declines.
      </p>

      <h3 id="faq-refund-fee-back">
        Do I get the processing fee back when I refund a client?
      </h3>
      <p>
        No. Mindbody doesn&apos;t charge an extra fee for a refund, but it
        doesn&apos;t return the original processing fee either. The refunded amount
        is deducted from your pending payout.
      </p>

      <h3 id="faq-how-long-to-get-paid">
        How long does it take to get paid with Mindbody Payments?
      </h3>
      <p>
        On daily payouts, US card payments take a minimum of one to two business days
        and ACH payments two to five business days after the daily batch. Your very
        first daily payout takes at least seven business days.
      </p>

      <h3 id="faq-chargebacks">
        Does Mindbody charge for chargebacks?
      </h3>
      <p>
        Yes, $15 per US credit card chargeback, refunded if you win the dispute.
        Mindbody lists no chargeback fee for US ACH, but the disputed funds go back to
        the client&apos;s bank and can&apos;t be recovered through the dispute
        process.
      </p>

      <h2 id="the-bottom-line">The bottom line</h2>
      <p>
        Mindbody processing fees are a percentage plus a $0.10 to $0.30 fixed fee per
        transaction, with no monthly or setup fee for Mindbody Payments. The US
        percentage isn&apos;t published, so your quote is the only reliable source.
        Your real cost depends on your payment mix: autopays and online sales are
        card-not-present, small tickets feel the fixed fee most, and refunds,
        chargebacks, Card Updater and app fees sit on top. Get every rate in writing,
        model it against last year&apos;s sales, and set up your autopay, ACH and
        reconciliation routines so payment problems surface early.
      </p>
    </>
  );
}