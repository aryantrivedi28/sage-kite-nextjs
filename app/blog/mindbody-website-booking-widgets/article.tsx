/**
 * Article body for /blog/mindbody-website-booking-widgets. Kept in its own
 * file because it is long; post.tsx points `content` at it.
 */
export default function MindbodyWebsiteBookingWidgetsArticle() {
  return (
    <>
      <p>
        <em>
          Last verified 21 December 2026 against Mindbody&apos;s Support Center
          articles, Branded Web Tools page, Customized Websites page and pricing
          page (US). Mindbody updates these tools regularly, so check the linked
          articles before you change a live website.
        </em>
      </p>
      <p>
        Mindbody businesses add booking to their own website with branded web tools,
        a toolkit that is currently included in all Mindbody subscriptions. You
        build two kinds of tool in a separate admin area called the Branded Web
        Manager: widgets, which you paste into a page so clients can see your
        schedule, appointments or prices on your site, and links, which you add as
        buttons or text so clients go straight to a login, purchase or booking
        screen.
      </p>
      <p>
        The information in each widget comes from your Mindbody site in real time.
        When a client books or buys from the current Schedule, Appointment or Pricing
        widgets, checkout opens in a new browser tab on a secure Mindbody screen.
        That is how Mindbody&apos;s current checkout, consumer cart v2, is designed
        to work.
      </p>
      <p>
        One point catches many studios out. Mindbody Support will help you use the
        Branded Web Manager, but it states that it cannot add code or links to your
        website or troubleshoot website-specific behavior. Placing the widget, and
        fixing it when your website builder gets in the way, is your job or your web
        developer&apos;s.
      </p>
      <p>
        This guide is for owners and managers of fitness studios, gyms, yoga and
        Pilates studios, spas and wellness businesses that use Mindbody. It covers
        which widget or link to use, which website builders work, how to set a
        widget up, what clients see when they click Book, what you can customize,
        what your plan includes, and how to fix the most common problems.
      </p>

      <h2 id="how-does-mindbody-website-booking-work">
        How does Mindbody website booking work?
      </h2>
      <p>
        Mindbody website booking works by showing information that already lives in
        your Mindbody site on your own website. Your Mindbody site holds your
        classes, appointment types, staff availability, pricing options and
        contracts. A widget on your website reads that information and displays it,
        so a change to your schedule in Mindbody appears on your website without you
        editing the page.
      </p>
      <p>The flow has three parts:</p>
      <ol>
        <li>Your Mindbody site holds the services, schedules, prices and booking rules.</li>
        <li>
          Branded web tools display that information on your website, through a
          widget embedded in a page or a link placed on a button.
        </li>
        <li>
          Mindbody&apos;s checkout handles sign-in, eligibility checks, payment and
          confirmation. In consumer cart v2, this opens in a new browser tab.
        </li>
      </ol>
      <p>
        Because the booking rules live in Mindbody, most &ldquo;website&rdquo;
        booking problems actually start in the Mindbody setup. A class that isn&apos;t
        marked for online booking, a pricing option that isn&apos;t sold online or a
        contract without agreement terms will stop a booking, however well the widget
        is installed. The setup and troubleshooting sections below cover both sides.
      </p>

      <h2 id="branded-web-vs-widgets">
        Branded Web vs Mindbody widgets: what&apos;s the difference?
      </h2>
      <p>
        Branded Web and widgets are not competing products. Branded web tools is the
        name of the whole toolkit, and widgets are one of the two kinds of tool
        inside it. The other kind is links.
      </p>
      <p>A few names you&apos;ll come across all refer to the same toolkit:</p>
      <ul>
        <li>Branded web tools is Mindbody&apos;s current name.</li>
        <li>Branded web widgets is how Mindbody&apos;s FAQ also describes them.</li>
        <li>
          HealCode is the toolkit&apos;s former name. You will still see it in older
          articles and in the widget code itself, which loads from
          widgets.healcode.com.
        </li>
      </ul>
      <p>
        Branded Web Manager is where you create and manage widgets and links. It has
        its own login screen, separate from your main Mindbody business login.
        Mindbody suggests trying the same email and password you use for your
        Mindbody software first, and resetting it if that doesn&apos;t work.
      </p>

      <table>
        <thead>
          <tr>
            <th>Component</th>
            <th>What it does</th>
            <th>Best use</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Branded web tools (the toolkit)</td>
            <td>
              The overall set of website booking tools, managed in the Branded Web
              Manager
            </td>
            <td>Managing everything that connects your website to Mindbody</td>
          </tr>
          <tr>
            <td>Widgets</td>
            <td>Embedded components that display Mindbody information on your page</td>
            <td>
              Showing schedules, appointments, pricing, staff and sign-up forms
            </td>
          </tr>
          <tr>
            <td>Links</td>
            <td>Text links or image buttons that open a specific Mindbody screen</td>
            <td>
              Login, buying a specific pass or contract, or sending clients to a
              specific offer
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Branded web tools work alongside your existing website. They don&apos;t
        replace it. If you don&apos;t have a website at all, Mindbody&apos;s separate
        Customized Websites service is the option to look at, and it is covered
        below.
      </p>

      <h2 id="eight-widgets">The eight Mindbody booking widgets and what they do</h2>
      <p>
        Mindbody offers eight widget types. Most businesses only need two or three.
        Mindbody&apos;s own setup guide suggests starting with one booking widget
        (classes or appointments) plus a Registration widget for new client
        sign-ups.
      </p>

      <table>
        <thead>
          <tr>
            <th>Widget</th>
            <th>Main purpose</th>
            <th>What clients can do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Appointment</td>
            <td>
              Appointment booking for services such as massage, facials or personal
              training
            </td>
            <td>
              Search for appointments, then book, buy or request one. Version 2 adds
              multi-service booking and add-ons
            </td>
          </tr>
          <tr>
            <td>Class List</td>
            <td>Introduces each class separately</td>
            <td>
              Read about one class, with its image and description, and find its
              upcoming times to book or buy
            </td>
          </tr>
          <tr>
            <td>Enrollment</td>
            <td>Courses, workshops and events</td>
            <td>View upcoming courses, up to 12 months ahead</td>
          </tr>
          <tr>
            <td>Pricing</td>
            <td>Your pricing page</td>
            <td>
              Browse pricing options, packages, contracts and gift cards, and buy
              outside the booking flow
            </td>
          </tr>
          <tr>
            <td>Prospect</td>
            <td>Lead capture, often as a &ldquo;Contact us&rdquo; form</td>
            <td>
              Submit their details, which creates a client marked as a prospect
            </td>
          </tr>
          <tr>
            <td>Registration</td>
            <td>New client sign-up</td>
            <td>Create an account with your business from your website</td>
          </tr>
          <tr>
            <td>Schedule</td>
            <td>Your class timetable</td>
            <td>View upcoming classes and book with an existing pass or buy one</td>
          </tr>
          <tr>
            <td>Staff List</td>
            <td>Instructor and staff profiles</td>
            <td>Read staff bios and see photos and upcoming classes</td>
          </tr>
        </tbody>
      </table>

      <h3 id="appointment-widget">Appointment widget</h3>
      <p>
        The Appointment widget lets clients search for available appointment times and
        then book, buy or request an appointment. Whether a client books outright or
        submits a request for you to confirm depends on your Appointment Options
        settings in Mindbody, not on the widget.
      </p>
      <p>Appointment widget v2 adds:</p>
      <ul>
        <li>
          Multi-service booking, so a client can book back-to-back or same-day
          appointments across several services, choosing staff and add-ons for each.
        </li>
        <li>
          Add-ons, which appear after the client picks the main service. Add-ons
          don&apos;t extend the appointment&apos;s duration.
        </li>
        <li>Up to three featured services highlighted at the top.</li>
        <li>
          A &ldquo;First Available&rdquo; option, if you allow it, so clients see
          availability across all staff instead of choosing a person first.
        </li>
      </ul>
      <p>
        <strong>Things to know before you switch from v1:</strong> Appointment widget
        v2 doesn&apos;t support per-staff pricing, client appointment notes, package
        purchases or custom CSS. If you rely on per-staff pricing today, check this
        before upgrading.
      </p>

      <h3 id="class-list-widget">Class List widget</h3>
      <p>
        The Class List widget shows each class as its own entry, with a description,
        an image and its schedule. A client can read about one class, such as Reformer
        Foundations, find its available times and book or buy a pass for the session
        they want. It works well on a &ldquo;Classes&rdquo; page where people are
        still deciding what to try.
      </p>

      <h3 id="enrollment-widget">Enrollment widget</h3>
      <p>
        The Enrollment widget is for courses, which Mindbody also calls enrollments,
        workshops or events. It shows upcoming courses up to 12 months ahead. Use it
        for teacher trainings, six-week programs and one-off workshops rather than
        your weekly timetable, which belongs in the Schedule widget.
      </p>

      <h3 id="pricing-widget">Pricing widget</h3>
      <p>
        The Pricing widget displays the pricing options, packages and contracts you
        have set up for online sale in Mindbody, and lets clients buy them outside the
        booking flow. It is the widget behind most &ldquo;Pricing&rdquo; or
        &ldquo;Memberships&rdquo; pages. Mindbody notes that the Pricing widget needs
        Consumer Identity enabled on your Mindbody site.
      </p>
      <p>
        What appears in the widget depends entirely on how your pricing options and
        contracts are set up. If you are still structuring your offers, our guide to{' '}
        <a href="/blog/mindbody-memberships-class-packs-contracts">
          Mindbody memberships, class packs and contracts
        </a>{' '}
        explains the setup that the Pricing widget relies on.
      </p>

      <h3 id="prospect-widget">Prospect widget</h3>
      <p>
        The Prospect widget creates a client record in your Mindbody site and marks it
        as a prospect. Studios often use it as the &ldquo;Contact us&rdquo; form for
        people who are interested but haven&apos;t bought anything yet. Leads captured
        this way feed into Mindbody&apos;s Lead Management.
      </p>

      <h3 id="registration-widget">Registration widget</h3>
      <p>
        The Registration widget lets a new client create an account with your business
        directly from your website. Mindbody&apos;s setup guide notes it can include a
        signed liability waiver and your own questions, so some businesses style it as
        an intake form. Like the Prospect widget, it feeds Lead Management.
      </p>

      <h3 id="schedule-widget">Schedule widget</h3>
      <p>
        The Schedule widget shows your upcoming classes in one schedule. Clients can
        book with a pass they already own or buy one during checkout. It can also show
        courses. New Schedule widgets are always version 2.
      </p>
      <p>
        Schedule widget v2 has some limits worth knowing before you design a timetable
        page around it:
      </p>
      <ul>
        <li>It doesn&apos;t support custom CSS.</li>
        <li>
          It doesn&apos;t support open courses or date-forward courses with
          per-session pricing.
        </li>
        <li>It shows class capacity only once a class is 80% full.</li>
        <li>It supports Pick-a-Spot.</li>
        <li>
          Cancelled classes don&apos;t display, because the v2 widget doesn&apos;t
          support the &ldquo;show on schedule&rdquo; option for cancelled classes.
        </li>
      </ul>

      <h3 id="staff-list-widget">Staff List widget</h3>
      <p>
        The Staff List widget shows the staff you choose, with the public bios and
        photos from their Mindbody staff profiles, plus their upcoming classes.
        Clients can go from an instructor they like to that instructor&apos;s classes.
        Mindbody notes that this widget doesn&apos;t link to staff members&apos;
        appointments, so appointment-based businesses will still need the Appointment
        widget.
      </p>

      <h2 id="how-many-widgets">How many widgets can you use?</h2>
      <p>
        Mindbody allows unlimited widgets. You can create several of the same type
        with different filters, for example a separate Schedule widget for each
        location or class category, and place different widgets on different pages.
      </p>
      <p><strong>Illustrative examples (not Sage Kite client projects):</strong></p>
      <ul>
        <li>
          A yoga studio puts a Schedule widget on its Timetable page and a Pricing
          widget on its New Students page, featuring an introductory offer.
        </li>
        <li>
          A spa uses Appointment widget v2 on its Book page, with massage and facial
          services featured and add-ons such as aromatherapy offered after the main
          service is chosen.
        </li>
        <li>
          A fitness studio places a Registration widget on a free-trial landing page
          so new sign-ups arrive in Lead Management for follow-up.
        </li>
      </ul>

      <h2 id="links-iframes-other-options">
        Mindbody booking links, iframes and other website booking options
      </h2>
      <p>
        Widgets aren&apos;t the only way to put Mindbody booking on your website. Here
        is how the other options compare.
      </p>

      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Best for</th>
            <th>What stays on your website</th>
            <th>Effort</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Embedded widgets</td>
            <td>Schedules, appointment booking and pricing pages</td>
            <td>The browsing. Checkout opens in a new tab</td>
            <td>Paste a code snippet</td>
          </tr>
          <tr>
            <td>Branded web links</td>
            <td>Buttons such as &ldquo;Buy intro offer&rdquo; or &ldquo;Log in&rdquo;</td>
            <td>Just the button</td>
            <td>Copy and paste a link</td>
          </tr>
          <tr>
            <td>Iframe widget URL</td>
            <td>Builders or themes that block the standard code</td>
            <td>The browsing, inside a frame you size</td>
            <td>Some HTML editing</td>
          </tr>
          <tr>
            <td>Customized Websites</td>
            <td>Businesses without a website</td>
            <td>A Mindbody-built site with tools built in</td>
            <td>Intake form and review</td>
          </tr>
          <tr>
            <td>Mindbody app and web app listing</td>
            <td>Being found by new clients on Mindbody&apos;s marketplace</td>
            <td>Nothing. This is Mindbody&apos;s marketplace, not your site</td>
            <td>Listing settings in Mindbody</td>
          </tr>
        </tbody>
      </table>

      <h3 id="branded-web-links">Branded web links</h3>
      <p>
        Links take a client from a button or text link on your website straight to a
        specific Mindbody screen. You create them on the Links screen in the Branded
        Web Manager and can show each one as text or as an image button. Mindbody
        documents these link types:
      </p>
      <ul>
        <li>
          <strong>Login | Register</strong>, which opens the client&apos;s account
          area, where they can update billing and contact details and review
          purchases and upcoming visits.
        </li>
        <li>
          <strong>Cart</strong>, which lets clients get back to their cart from any
          page.
        </li>
        <li>
          <strong>Buy Now</strong> links for a specific pricing option, package,
          contract or gift card.
        </li>
        <li>
          <strong>Marketing Links</strong>, which Mindbody&apos;s checkout
          documentation lists alongside the widgets as a route into checkout.
        </li>
      </ul>
      <p>How a studio might use them:</p>
      <ul>
        <li>A &ldquo;Buy a 10-class pack&rdquo; button on the pricing page.</li>
        <li>A &ldquo;Start your intro month&rdquo; button on an ad landing page.</li>
        <li>A &ldquo;Log in&rdquo; link in the website header so returning clients can manage bookings.</li>
        <li>A gift card button in the holiday menu.</li>
      </ul>
      <p>
        Links suit businesses that want a simple button rather than a full embedded
        schedule, or that want to send people from a campaign straight to a single
        offer.
      </p>

      <h3 id="iframe-widget-urls">Iframe widget URLs</h3>
      <p>
        If your website builder won&apos;t run the standard widget code, Mindbody
        documents an iframe method. An iframe shows the widget inside a frame on your
        page. Mindbody suggests it in two situations:
      </p>
      <ul>
        <li>You use a builder such as Wix, which displays HTML content inside iframes.</li>
        <li>A plugin or theme on your site blocks the widget code.</li>
      </ul>
      <p>
        The trade-off is sizing. Mindbody warns that an iframe can affect the size of
        the widget, especially taller ones, so you may need to adjust the width and
        height and allow scrolling inside the frame. Mindbody&apos;s &ldquo;How to add
        widgets to your website&rdquo; article explains how to turn your widget&apos;s
        address into an iframe URL and gives sample iframe code to copy.
      </p>
      <p>
        On WordPress.com plans that can&apos;t embed custom code, Mindbody suggests a
        related approach: link to the widget so clients open it on a separate screen.
      </p>

      <h3 id="customized-websites">Mindbody Customized Websites</h3>
      <p>
        Customized Websites is a separate Mindbody service in which Mindbody&apos;s
        team builds your business a website, with branded web tools already built in.
        The process Mindbody describes is an intake form about your brand, a design
        and build stage, then launch once you approve.
      </p>
      <p>According to Mindbody&apos;s Customized Websites page (checked December 2026):</p>
      <ul>
        <li>
          It is available at no additional cost for eligible Mindbody customers, and
          the pricing page lists it on Starter, Accelerate and Ultimate.
        </li>
        <li>
          Mindbody buys one domain per customer at no cost, but domain-related fees
          and optional or out-of-scope work may cost extra. Domain email isn&apos;t
          included.
        </li>
        <li>
          You can&apos;t edit the site yourself. You request edits before launch and
          then on a quarterly basis.
        </li>
        <li>
          Mindbody says it can&apos;t offer full design freedom or a fully bespoke
          website, and animations and videos aren&apos;t available.
        </li>
        <li>
          It isn&apos;t offered to businesses providing prenatal, children&apos;s or
          medical services, and it is available in a limited set of countries.
        </li>
      </ul>
      <p>
        It suits a new studio without a website, or one whose current site is out of
        date and whose owner doesn&apos;t need design control. It is less suitable if
        you want frequent changes, custom design or content you manage yourself.
      </p>

      <h3 id="mindbody-app-and-web-app">Mindbody app and web app</h3>
      <p>
        The Mindbody consumer app and the Mindbody web app are Mindbody&apos;s
        marketplace, where people discover and book businesses. A listing there can
        bring in new clients, but it isn&apos;t your branded booking experience and
        doesn&apos;t replace booking on your own website. Don&apos;t confuse either
        with the branded app, which is a separate mobile app under your own brand and
        a paid add-on on some plans.
      </p>

      <h2 id="website-builder-support">
        Does Mindbody work with WordPress, Wix, Squarespace and other websites?
      </h2>
      <p>
        Mindbody says branded web tools are designed to work on all websites and with
        any website builder or host, with a few named exceptions. In practice, how
        you install them, and what can go wrong, depends on your builder.
      </p>

      <table>
        <thead>
          <tr>
            <th>Website platform</th>
            <th>Support status</th>
            <th>Installation method</th>
            <th>Important limitation</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>WordPress.org (self-hosted)</td>
            <td>Supported</td>
            <td>Paste the code into an HTML or code block</td>
            <td>Ajax page loading in some themes can stop widgets loading</td>
          </tr>
          <tr>
            <td>WordPress.com</td>
            <td>Business plan can embed custom code</td>
            <td>
              Paste the code on Business; other plans link to the widget on a separate
              screen
            </td>
            <td>Plans without custom code can&apos;t embed the widget</td>
          </tr>
          <tr>
            <td>Wix</td>
            <td>Named by Mindbody as working</td>
            <td>HTML embed, or the iframe method</td>
            <td>
              Wix shows HTML inside iframes, so sizing and inner scrolling may need
              adjusting
            </td>
          </tr>
          <tr>
            <td>Squarespace</td>
            <td>Named by Mindbody as working</td>
            <td>Code block</td>
            <td>Ajax page loading can stop widgets loading</td>
          </tr>
          <tr>
            <td>Webflow</td>
            <td>Technically possible, not named by Mindbody</td>
            <td>Embed element</td>
            <td>Not specifically covered by Mindbody&apos;s documentation</td>
          </tr>
          <tr>
            <td>Custom HTML sites</td>
            <td>Supported</td>
            <td>Paste the code into the page</td>
            <td>Depends on your developer&apos;s setup</td>
          </tr>
          <tr>
            <td>Older Shopify, Jimdo, Association Web Pros, Like Sew Websites</td>
            <td>Not supported by the standard code</td>
            <td>Contact Mindbody for a separate widget code</td>
            <td>Standard code doesn&apos;t work</td>
          </tr>
        </tbody>
      </table>

      <h3 id="wordpress">WordPress</h3>
      <p>
        On a self-hosted WordPress.org site, paste the widget code into an HTML or
        code block on the page. If the widget appears after a page refresh but not
        when visitors move around the site, your theme&apos;s Ajax page loading is the
        likely cause.
      </p>
      <p>
        WordPress.com is a different product. Mindbody&apos;s WordPress FAQ says only
        the Business plan can embed custom code. On other plans, you can link to the
        widget so it opens on a separate screen.
      </p>
      <p>
        You may also find references to a &ldquo;HealCode MINDBODY Widget&rdquo;
        WordPress plugin. That plugin was closed in March 2021, so don&apos;t install
        it. Use the code from the Branded Web Manager instead.
      </p>

      <h3 id="wix">Wix</h3>
      <p>
        Mindbody names Wix as a platform that works. Because Wix displays HTML inside
        iframes, Mindbody recommends the iframe method where the standard embed
        doesn&apos;t behave. Expect to adjust the frame&apos;s height so the schedule
        doesn&apos;t get cut off.
      </p>

      <h3 id="squarespace">Squarespace</h3>
      <p>
        On Squarespace, add the widget code to a Code block. Squarespace is one of the
        builders Mindbody names for Ajax problems. If a widget only loads after a hard
        refresh, Ajax loading is the first thing to check.
      </p>

      <h3 id="webflow-other-builders">Webflow and other builders</h3>
      <p>
        Webflow isn&apos;t named in the Mindbody documentation we reviewed. Its Embed
        element accepts custom code, so a widget is technically possible there, but
        treat it as untested until you have tried it on an unpublished page. The same
        applies to any builder that isn&apos;t named: test first.
      </p>

      <h2 id="how-to-set-up">
        How to set up a Mindbody booking widget on your website
      </h2>
      <p>
        Setting up a widget takes four stages: prepare your Mindbody site, create the
        widget, add it to your website and test the booking journey. Most failed
        installations go wrong at the first stage, not the third.
      </p>

      <h3 id="prepare-mindbody-account">Prepare your Mindbody account</h3>
      <p>
        Before creating a widget, check these settings in your Mindbody site:
      </p>
      <ul>
        <li>
          <strong>Online store is enabled.</strong> Mindbody&apos;s checkout requires
          the Online Retail Store option, under Settings &gt; General &gt; General
          Setup &amp; Options &gt; Online Store Settings.
        </li>
        <li>
          <strong>Pricing options are marked for online sale.</strong> For book now,
          pay now class checkout, at least one eligible pricing option must be
          available to sell online, or clients may not be able to check out.
        </li>
        <li>
          <strong>Contracts have agreement terms.</strong> Contracts sold through
          branded web tools need agreement terms, and Mindbody also lists the Allow
          Clients to Upload Documents setting as a prerequisite.
        </li>
        <li>
          <strong>Appointment availability is set up and visible.</strong> For the
          Appointment widget, at least one staff member needs appointment availability
          that isn&apos;t hidden, an active profile, and a pay rate for each
          appointment type.
        </li>
        <li>
          At least one location is active on the Locations and Mindbody App Listing
          screen.
        </li>
        <li>
          <strong>Booking workflow is chosen.</strong> Your Appointment Options
          settings decide whether clients book and pay, book now and pay later, or
          request an appointment. Class pricing and unpaid sign-up settings do the
          same for classes.
        </li>
        <li>
          <strong>Branded Web Manager is synced.</strong> In the Branded Web Manager,
          open Site Settings, set your default branding colors and use Refresh all
          Mindbody data so the tools pick up your locations and timezone.
        </li>
      </ul>
      <p>
        Our guide to{' '}
        <a href="/blog/mindbody-memberships-class-packs-contracts">
          Mindbody memberships, class packs and contracts
        </a>{' '}
        covers how to set up the pricing options and contracts that appear in your
        widgets.
      </p>

      <h3 id="create-widget">Create a widget in Branded Web Manager</h3>
      <ol>
        <li>Log in to the Branded Web Manager.</li>
        <li>Click Widgets at the top of the screen.</li>
        <li>Click Create New Widget.</li>
        <li>Choose the widget type from the dropdown menu.</li>
        <li>
          Optionally, click Edit next to the title to rename the internal widget
          title. Clients don&apos;t see this.
        </li>
        <li>
          Adjust the Style, Content and Region settings. The available options vary
          by widget, and some widgets have extra menus such as Filters.
        </li>
        <li>Check the preview on the right of the screen.</li>
        <li>Click Save and Deploy.</li>
        <li>On the Deploy Your Widget screen, click Copy.</li>
      </ol>
      <p>
        To get the code for a widget you&apos;ve already created, go to the Widgets
        screen, click the three-dot menu next to it, select Deploy and click Copy.
      </p>

      <h3 id="add-widget-to-website">Add the widget to your website</h3>
      <ol>
        <li>Open the page in your website editor.</li>
        <li>Add an HTML, code or embed block, depending on what your builder calls it.</li>
        <li>Paste the code you copied from the Branded Web Manager.</li>
        <li>Save and publish the page.</li>
        <li>Open the live page, not just the editor preview, to check it.</li>
      </ol>
      <p>
        The code is a short JavaScript snippet. For reference, this is the sample
        Mindbody publishes in its branded web tools FAQ, generated from its demo
        Schedule widget:
      </p>
      <pre>
        <code>{`<script src="https://widgets.healcode.com/javascripts/healcode.js" type="text/javascript"></script>
<healcode-widget data-type="schedules" data-widget-partner="object" data-widget-id="6a60540ad74" data-widget-version="1"></healcode-widget>`}</code>
      </pre>
      <p>
        You don&apos;t need to write or edit this code. Your own snippet is generated
        in the Branded Web Manager with your widget&apos;s details, and you should
        always copy it from there.
      </p>
      <p>
        Mindbody describes placement as straightforward, but its support articles
        also say some knowledge of web development is required. Both are true in their
        own way. On many sites, pasting a snippet into a code block is a five-minute
        job. When a theme, plugin or builder interferes, you need someone who can work
        with the website itself.
      </p>

      <h3 id="test-booking-experience">Test the booking experience</h3>
      <p>
        Mindbody doesn&apos;t publish a testing checklist, so the list below is Sage
        Kite&apos;s recommended practice rather than a Mindbody requirement. Before
        you link the page from your menu or ads:
      </p>
      <ul>
        <li>Book a class or appointment as a brand-new client.</li>
        <li>Book as an existing client with an active pass or membership.</li>
        <li>Test on a desktop browser.</li>
        <li>Test on an iPhone in Safari.</li>
        <li>Test on an Android phone.</li>
        <li>
          Try to buy an intro offer as a client who isn&apos;t eligible, and check that
          the message makes sense.
        </li>
        <li>Check that prices and pricing options are the ones you expect.</li>
        <li>Check that class and appointment times show in the right timezone.</li>
        <li>
          Confirm the booking appears in Mindbody and the client receives a
          confirmation.
        </li>
        <li>Check again an hour later, once widget caching has refreshed.</li>
        <li>
          Open a booking link from Instagram or Facebook to see how the in-app browser
          behaves.
        </li>
      </ul>

      <h2 id="what-happens-when-customers-click-book">
        What happens when customers click Book?
      </h2>
      <p>
        When a client books from the Schedule widget v2, Appointment widget v2,
        Pricing widget or Marketing Links, they finish in Mindbody&apos;s consumer cart
        v2. Here is the typical journey:
      </p>
      <ol>
        <li>The visitor opens your website.</li>
        <li>They see the relevant Schedule, Appointment or Pricing widget.</li>
        <li>
          They select a class, or an appointment service, add-ons, staff member and
          time.
        </li>
        <li>Checkout opens in a new browser tab on a secure Mindbody screen.</li>
        <li>They sign in or create an account on the checkout screen.</li>
        <li>Mindbody checks eligibility and shows the pricing options available to them.</li>
        <li>
          Depending on your settings, they pay now, book now and pay later, or submit
          an appointment request.
        </li>
        <li>They confirm and see a confirmation message.</li>
        <li>
          From there they can return to book something else or open My Account to
          manage bookings.
        </li>
      </ol>

      <p>
        <strong>Sign-in (Consumer Identity).</strong> Clients can add services to the
        cart without signing in, but they must sign in or create a Mindbody account to
        complete the booking. They can sign in with a one-time code sent to their
        email, a password, or Google or Apple. Mindbody notes that Consumer Identity
        workflows are only available in English, even if your widget is in another
        language.
      </p>
      <p>
        <strong>Short sign-up.</strong> If the Create Minimal User Profile setting is
        enabled, new clients complete a single short form. If it&apos;s turned off,
        they see the previous, longer profile form.
      </p>
      <p>
        <strong>Eligibility checks.</strong> Clients can browse intro offers and
        membership-only options before logging in. Once they log in, Mindbody checks
        whether they can buy or book. If not, they see an error such as &ldquo;You
        can&apos;t buy something in your cart.&rdquo; This is how intro-offer and
        membership restrictions are enforced online.
      </p>
      <p>
        <strong>Payments.</strong> Cart v2 collects a card only when it&apos;s needed,
        for example when payment is due or when late cancellation or no-show fees
        apply. Processing costs are separate from your subscription. Our guide to{' '}
        <a href="/blog/mindbody-payments-processing-fees">
          Mindbody payment and processing fees
        </a>{' '}
        explains them.
      </p>
      <p>
        <strong>Tracking.</strong> Google Analytics 4 tracking is embedded in the
        booking flow, and Meta Pixel is supported. The old class &ldquo;thank
        you&rdquo; redirect page isn&apos;t supported in cart v2, so plan your
        conversion tracking around these instead.
      </p>
      <p>What cart v2 doesn&apos;t handle, according to Mindbody:</p>
      <ul>
        <li>Course (enrollment) booking, which still uses the previous checkout.</li>
        <li>Booking several classes or courses at once.</li>
        <li>Multi-item purchasing.</li>
        <li>
          Creating profiles for family account dependents, and family account
          purchasing through Buy Now links.
        </li>
      </ul>
      <p>
        Multi-service appointment booking is supported, which is easy to confuse with
        the multi-class limit above.
      </p>
      <p>
        We haven&apos;t found Mindbody documentation confirming that clients can
        reschedule their own bookings through branded web widgets, so we don&apos;t
        describe that here.
      </p>

      <h2 id="how-much-can-you-customize">
        How much can you customize Mindbody website booking?
      </h2>
      <p>
        Branded web tools give you preset color, text and content controls rather than
        full design control. You can make widgets fit your brand, but you can&apos;t
        restyle them freely.
      </p>
      <p>What you can usually change, depending on the widget:</p>
      <ul>
        <li>Default colors for new v2 widgets, set under Branding in Site Settings.</li>
        <li>
          Per-widget colors, using a hex code or color picker. For the Appointment
          widget these are primary (buttons), secondary (links and selected states)
          and background.
        </li>
        <li>Headlines and some button and section text.</li>
        <li>Featured services, up to three in Appointment widget v2.</li>
        <li>Which locations, categories, services and staff appear.</li>
        <li>Language, set per widget, from more than 20 options.</li>
        <li>Clock format, 12-hour or 24-hour.</li>
        <li>
          Staff display options, such as staff selection and &ldquo;First
          Available&rdquo;.
        </li>
        <li>Link appearance, as text or an image button.</li>
      </ul>
      <p>Limits to plan around:</p>
      <ul>
        <li>Schedule widget v2 and Appointment widget v2 don&apos;t support custom CSS.</li>
        <li>
          The checkout tab uses Mindbody&apos;s standard design. It doesn&apos;t use
          your widget&apos;s custom color scheme, although the sign-in screen
          background uses the brand colors from your Mindbody site&apos;s Logos and
          Colors settings.
        </li>
        <li>
          The preview in the Branded Web Manager can look different once the widget is
          on your website.
        </li>
        <li>
          Custom domains relate to Customized Websites, not to widgets on your own
          site.
        </li>
      </ul>
      <p>
        If precise visual control matters to your brand, budget time for testing how
        the widgets look within your design, and accept that the checkout will look
        like Mindbody&apos;s.
      </p>

      <h2 id="included-in-subscription">
        Is Mindbody website booking included in your subscription?
      </h2>
      <p>
        Yes. Branded web tools are currently included in all Mindbody subscriptions,
        and you don&apos;t need to sign up separately. Mindbody notes that Starter
        used to get them only as an add-on, and that existing Starter subscribers gain
        access in line with their uplift date.
      </p>

      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Availability (US, checked 21 December 2026)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Mindbody Starter subscription</td>
            <td>&ldquo;Starting at $79 USD/month per location&rdquo;</td>
          </tr>
          <tr>
            <td>Accelerate and Ultimate</td>
            <td>Price by quote. Mindbody doesn&apos;t publish it</td>
          </tr>
          <tr>
            <td>Branded web tools (widgets and links)</td>
            <td>Included on Starter, Accelerate and Ultimate</td>
          </tr>
          <tr>
            <td>Customized Websites</td>
            <td>
              Listed on all plans; no additional cost for eligible customers;
              domain-related or out-of-scope work may cost extra
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}