/**
 * Illustrative HTML/CSS sample screens using fictional sample data.
 * Every screen carries the caption "Illustrative view, sample data".
 */

function frame({ title, badge, body, note = "Illustrative view, sample data" }) {
  return `
    <div class="screen-frame">
      <div class="screen-topbar">
        <span class="screen-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span>${title}</span>
        <span class="badge badge-rollout">${badge}</span>
      </div>
      <div class="screen-body">
        ${body}
      </div>
      <div class="screen-caption">
        <span>${note}</span>
        <span>Single student record</span>
      </div>
    </div>
  `;
}

export function renderSampleScreen(key) {
  switch (key) {
    case "reporting":
      return frame({
        title: "Reporting & Admission Intake",
        badge: "In rollout",
        body: `
          <div class="screen-kpis">
            <div class="screen-kpi"><strong>184</strong><span>Reported today</span></div>
            <div class="screen-kpi"><strong>162</strong><span>Docs verified</span></div>
            <div class="screen-kpi"><strong>22</strong><span>Pending review</span></div>
          </div>
          <div class="table-scroll">
            <table class="sample-table">
              <thead>
                <tr><th>Intake ID</th><th>Student</th><th>Branch</th><th>Documents</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr><td>RPT-2026-041</td><td>Aarav Verma</td><td>B.Tech CSE</td><td>4 / 4 uploaded</td><td><span class="badge badge-rollout">Record created</span></td></tr>
                <tr><td>RPT-2026-042</td><td>Diya Nair</td><td>B.Tech ECE</td><td>4 / 4 uploaded</td><td><span class="badge badge-rollout">In review</span></td></tr>
                <tr><td>RPT-2026-043</td><td>Rohan Kulkarni</td><td>MBA</td><td>3 / 4 uploaded</td><td><span class="badge badge-planned">Awaiting TC</span></td></tr>
              </tbody>
            </table>
          </div>
        `
      });

    case "student-records":
      return frame({
        title: "Student Directory & Profiles",
        badge: "In rollout",
        body: `
          <div class="screen-kpis">
            <div class="screen-kpi"><strong>1,420</strong><span>Active profiles</span></div>
            <div class="screen-kpi"><strong>98.4%</strong><span>Fields complete</span></div>
            <div class="screen-kpi"><strong>6</strong><span>Departments</span></div>
          </div>
          <div class="table-scroll">
            <table class="sample-table">
              <thead>
                <tr><th>Roll No.</th><th>Name</th><th>Batch</th><th>Anti-ragging</th><th>ID Card</th></tr>
              </thead>
              <tbody>
                <tr><td>26CSE014</td><td>Aarav Verma</td><td>2026–2030</td><td>Acknowledged</td><td>Ready in batch</td></tr>
                <tr><td>26ECE029</td><td>Diya Nair</td><td>2026–2030</td><td>Acknowledged</td><td>Ready in batch</td></tr>
                <tr><td>26ME008</td><td>Karan Mehta</td><td>2026–2030</td><td>Pending</td><td>Photo verified</td></tr>
              </tbody>
            </table>
          </div>
        `
      });

    case "id-cards":
      return frame({
        title: "Documents & Batch ID Cards",
        badge: "In rollout",
        body: `
          <div class="screen-kpis">
            <div class="screen-kpi"><strong>160</strong><span>Cards queued</span></div>
            <div class="screen-kpi"><strong>PDF</strong><span>Batch print ready</span></div>
            <div class="screen-kpi"><strong>100%</strong><span>Photo check</span></div>
          </div>
          <div class="table-scroll">
            <table class="sample-table">
              <thead>
                <tr><th>Student</th><th>ID Template</th><th>Photo</th><th>Certificates</th><th>Action</th></tr>
              </thead>
              <tbody>
                <tr><td>Aarav Verma</td><td>UG-2026-Sky</td><td>Verified</td><td>10th, 12th, TC</td><td>Included in PDF</td></tr>
                <tr><td>Diya Nair</td><td>UG-2026-Sky</td><td>Verified</td><td>10th, 12th, TC</td><td>Included in PDF</td></tr>
                <tr><td>Sneha Patel</td><td>PG-2026-Sky</td><td>Verified</td><td>Degree, Migration</td><td>Included in PDF</td></tr>
              </tbody>
            </table>
          </div>
        `
      });

    case "anti-ragging":
      return frame({
        title: "Anti-Ragging Compliance Register",
        badge: "In rollout",
        body: `
          <div class="screen-kpis">
            <div class="screen-kpi"><strong>94%</strong><span>Acknowledged</span></div>
            <div class="screen-kpi"><strong>173</strong><span>Submitted</span></div>
            <div class="screen-kpi"><strong>11</strong><span>Pending</span></div>
          </div>
          <div class="table-scroll">
            <table class="sample-table">
              <thead>
                <tr><th>Student</th><th>Reference No.</th><th>Guardian Sign</th><th>Proctor Check</th></tr>
              </thead>
              <tbody>
                <tr><td>Aarav Verma</td><td>AR-2026-8812</td><td>Recorded</td><td><span class="badge badge-rollout">Acknowledged</span></td></tr>
                <tr><td>Diya Nair</td><td>AR-2026-8819</td><td>Recorded</td><td><span class="badge badge-rollout">Acknowledged</span></td></tr>
                <tr><td>Karan Mehta</td><td>Pending entry</td><td>—</td><td><span class="badge badge-planned">Follow up</span></td></tr>
              </tbody>
            </table>
          </div>
        `
      });

    case "reports":
      return frame({
        title: "Executive Reports & Excel Export",
        badge: "In rollout",
        body: `
          <div class="screen-kpis">
            <div class="screen-kpi"><strong>642</strong><span>Total intake</span></div>
            <div class="screen-kpi"><strong>611</strong><span>Verified</span></div>
            <div class="screen-kpi"><strong>.xlsx</strong><span>1-click export</span></div>
          </div>
          <div class="table-scroll">
            <table class="sample-table">
              <thead>
                <tr><th>Branch</th><th>Reported</th><th>Verified</th><th>ID Printed</th><th>Anti-ragging</th></tr>
              </thead>
              <tbody>
                <tr><td>B.Tech CSE</td><td>210</td><td>204</td><td>198</td><td>201</td></tr>
                <tr><td>B.Tech ECE</td><td>160</td><td>154</td><td>150</td><td>152</td></tr>
                <tr><td>MBA</td><td>120</td><td>112</td><td>108</td><td>110</td></tr>
              </tbody>
            </table>
          </div>
        `
      });

    default:
      return frame({
        title: "Roadmap Stage Preview",
        badge: "Roadmap",
        body: `
          <p class="prose-measure">
            This stage is on the product roadmap and will connect directly to the same verified student record created on reporting day.
          </p>
          <div class="screen-kpis" style="margin-top: 1rem; margin-bottom: 0;">
            <div class="screen-kpi"><strong>Shared ID</strong><span>Same student record</span></div>
            <div class="screen-kpi"><strong>Role access</strong><span>Scoped by department</span></div>
          </div>
        `,
        note: "Roadmap preview — no feature claims"
      });
  }
}
