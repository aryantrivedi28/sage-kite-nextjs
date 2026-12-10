import Link from 'next/link';

export function ProofWalkthrough() {
  return (
    <section id="proof">
      <div className="wrap">
        <div className="sec-head">
          <span className="sample-tag">Sample walkthrough &middot; sample data, not a client project</span>
          <h2>From membership form to report: a Bloomerang walkthrough</h2>
          <p className="sub">The four checks we make on a new donor or membership workflow.</p>
        </div>

        <ol className="proof-flow">
          <li className="pstep">
            <span className="num">1</span>
            <h3>Form submitted</h3>
            <div className="mini">
              <div className="r"><span>Name</span><b>Sample Member</b></div>
              <div className="r"><span>Membership</span><b>Family</b></div>
              <div className="r"><span>Amount</span><b>$75</b></div>
              <div className="btnish">Join</div>
            </div>
          </li>

          <li className="pstep">
            <span className="num">2</span>
            <h3>Gift on the donor record</h3>
            <div className="mini">
              <div className="r"><span>Record</span><b>Sample Household</b></div>
              <div className="r"><span>Gift</span><b>$75</b></div>
              <div className="r"><span>Fund</span><b>Memberships</b></div>
              <div className="r"><span>Status</span><span className="ok">Recorded</span></div>
            </div>
          </li>

          <li className="pstep">
            <span className="num">3</span>
            <h3>Acknowledgement sent</h3>
            <div className="mini">
              <div className="em-s">Thank you for joining</div>
              <div className="em-b">Thank you for your membership gift. Your support keeps our programmes running.</div>
              <div className="r"><span>Delivery</span><span className="ok">Sent</span></div>
            </div>
          </li>

          <li className="pstep">
            <span className="num">4</span>
            <h3>Gift in the report</h3>
            <div className="mini">
              <div className="bars">
                <div className="b hl"><span>Memberships</span><div className="t"><i style={{'--w':'75%'} as React.CSSProperties}></i></div><b>$75</b></div>
                <div className="b"><span>General</span><div className="t"><i style={{'--w':'100%'} as React.CSSProperties}></i></div><b>$100</b></div>
                <div className="b"><span>Events</span><div className="t"><i style={{'--w':'55%'} as React.CSSProperties}></i></div><b>$55</b></div>
              </div>
            </div>
          </li>
        </ol>

        <p className="proof-note">
          Illustrative sample using made-up records. It shows how we check a workflow, not the result of a client project.
        </p>

        <div className="cta-row">
          <Link href="/platforms/bloomerang" className="btn">Discuss your Bloomerang project</Link>
        </div>
      </div>
    </section>
  );
}