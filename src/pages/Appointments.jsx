import RiskBadge from "../components/RiskBadge";

const patients = [
  { time: "09:00", name: "Eva Šimková",    proc: "Scaling & Polishing", prob: 0.12, status: "Completed", provider: "Dr. Patel",    fee: 95  },
  { time: "10:30", name: "Peter Kováč",    proc: "Cleaning",            prob: 0.82, status: "Upcoming",  provider: "Dr. Chen",     fee: 175 },
  { time: "11:30", name: "Anna Balážová",  proc: "Filling",             prob: 0.58, status: "Upcoming",  provider: "Dr. Williams", fee: 220 },
  { time: "13:00", name: "Tomáš Mikuš",    proc: "Root Canal",          prob: 0.22, status: "Upcoming",  provider: "Dr. Santos",   fee: 310 },
  { time: "14:00", name: "Lucia Nováková", proc: "Implant Consult",     prob: 0.65, status: "Upcoming",  provider: "Dr. Kim",      fee: 480 },
  { time: "15:00", name: "Jana Tothová",   proc: "Crown Prep",          prob: 0.18, status: "Upcoming",  provider: "Dr. Patel",    fee: 390 },
  { time: "16:00", name: "Martin Horváth", proc: "Extraction",          prob: 0.44, status: "Upcoming",  provider: "Dr. Chen",     fee: 150 },
];

const action = prob =>
  prob >= 0.55 ? "📞 Call + WhatsApp + Request Deposit" :
  prob >= 0.38 ? "📲 Send WhatsApp Reminder"            :
  prob >= 0.22 ? "💬 Send SMS Confirmation"             :
                 "✅ Monitor Only";

export default function Appointments() {
  return (
    <div style={{ padding: 24 }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#0F172A" }}>Today's Appointments</div>
          <div style={{ fontSize: 12, color: "#64748B", marginTop: 3 }}>AI risk scores powered by DentalIQ ML model</div>
        </div>
        <div style={{ background: "#4F5BD5", color: "#fff", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600 }}>
          + Add Appointment
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          ["Total Today", patients.length, "#4F5BD5"],
          ["Critical Risk", patients.filter(p => p.prob >= 0.55).length, "#DC2626"],
          ["Revenue Today", `€${patients.reduce((s,p) => s+p.fee, 0).toLocaleString()}`, "#059669"],
          ["Completed", patients.filter(p => p.status === "Completed").length, "#0891B2"],
        ].map(([label, val, col]) => (
          <div key={label} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, borderTop: `3px solid ${col}`, padding: "14px 16px" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: col }}>{val}</div>
            <div style={{ fontSize: 11, color: "#64748B", marginTop: 4, textTransform: "uppercase", letterSpacing: ".6px" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
              {["Time", "Patient", "Procedure", "Provider", "Fee", "AI Risk", "Action"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, color: "#64748B", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".8px" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {patients.sort((a,b) => b.prob - a.prob).map((p, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #F1F5F9", background: i % 2 === 0 ? "#fff" : "#FAFBFF" }}>
                <td style={{ padding: "13px 16px", fontFamily: "monospace", fontSize: 13, color: "#475569" }}>{p.time}</td>
                <td style={{ padding: "13px 16px" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#0F172A" }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{p.status}</div>
                </td>
                <td style={{ padding: "13px 16px", fontSize: 13, color: "#475569" }}>{p.proc}</td>
                <td style={{ padding: "13px 16px", fontSize: 13, color: "#475569" }}>{p.provider}</td>
                <td style={{ padding: "13px 16px", fontSize: 13, fontWeight: 600, color: "#059669", fontFamily: "monospace" }}>€{p.fee}</td>
                <td style={{ padding: "13px 16px" }}><RiskBadge prob={p.prob} /></td>
                <td style={{ padding: "13px 16px", fontSize: 11, color: "#0891B2", fontWeight: 500 }}>{action(p.prob)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}