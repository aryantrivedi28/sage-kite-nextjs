const NODES = [
  {
    name: 'Form',
    problems: ['Forms that do not send information to the correct place'],
  },
  {
    name: 'Record',
    problems: ['Duplicate donor or client records', 'Confusing membership or booking configuration'],
  },
  {
    name: 'Follow-up',
    problems: ['Manual follow-ups and missed enquiries', 'Workflows that stop working correctly'],
  },
  {
    name: 'Payment',
    problems: ['Disconnected payment and client records'],
  },
  {
    name: 'Report',
    problems: ['Reports that do not give clear answers'],
  },
];

export function ProblemPipeline() {
  return (
    <section id="problems" className="dark">
      <div className="wrap">
        <div className="head">
          <p className="label">Where CRMs break down</p>
          <h2>Seven CRM problems we fix most often.</h2>
          <p className="sub">
            Most CRM trouble is not the software. It is how forms, records, workflows and reports were joined up. The dashed boxes show where each problem shows up along the path.
          </p>
        </div>

        <div className="pipeline">
          {NODES.map((n, i) => (
            <div key={n.name} className="pipeline-node">
              <div className="pipeline-node-head">
                <span className="pipeline-num">{i + 1}</span>
                <strong>{n.name}</strong>
              </div>
              {n.problems.map((p) => (
                <div key={p} className="pipeline-problem">{p}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}