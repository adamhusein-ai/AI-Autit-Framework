import { useState, useRef } from "react";

/* ─── TIERS ────────────────────────────────────────────────────────────────── */
const TIERS = [
  {
    id: "t1", name: "Market Entry", aed: "AED 7,500 – 13,000",
    usd: "~$2,000–$3,500", tagline: "Focused automation for growing teams",
    deliverables: [
      "1 core Claude AI automation workflow (lead qualifier or listing generator)",
      "1 bilingual Claude agent — Arabic + English",
      "Integration with your existing WhatsApp / CRM / portal",
      "2-week deployment sprint with full handover",
      "Monthly performance report",
      "Bi-weekly check-in call (30 min)",
    ],
    ideal: "Teams of 5–15 · Single workflow bottleneck · First AI deployment",
    timeline: "Live in 10–14 days",
  },
  {
    id: "t2", name: "Growth Engine", aed: "AED 13,000 – 22,000",
    usd: "~$3,500–$6,000", tagline: "Multi-workflow automation for scaling brokerages",
    deliverables: [
      "3 Claude AI automation workflows — fully custom",
      "2 bilingual Claude agents — Arabic + English",
      "Full CRM integration (Salesforce / Zoho / HubSpot)",
      "WhatsApp Business API automation setup",
      "Monthly AI performance dashboard",
      "Weekly strategy session (45 min)",
      "Priority support via dedicated WhatsApp channel",
    ],
    ideal: "Teams of 15–40 · Multiple workflow bottlenecks · Active scaling phase",
    timeline: "Phase 1 live in 14 days · Full deployment in 30 days",
  },
  {
    id: "t3", name: "Full Stack", aed: "AED 22,000 – 40,000",
    usd: "~$6,000–$11,000", tagline: "Complete AI transformation for market leaders",
    deliverables: [
      "Unlimited Claude AI automation workflows",
      "Dedicated Claude agent stack — fully custom-built",
      "MLS / portal integration (Bayut API, Property Finder API, DLD feed)",
      "Full CRM + WhatsApp + email orchestration",
      "Custom AI-powered reporting suite",
      "Weekly advisory session (60 min)",
      "Quarterly strategic review",
      "24/7 priority support",
    ],
    ideal: "Teams of 40+ · Enterprise-grade automation · Market leadership ambition",
    timeline: "Phase 1 live in 14 days · Full stack deployed in 45 days",
  },
  {
    id: "proj", name: "Developer Sprint", aed: "AED 18,000 – 60,000",
    usd: "~$5,000–$16,500", tagline: "Project-based AI for real estate developments",
    deliverables: [
      "Off-plan pre-sale lead nurture automation",
      "Investor update report generation (Anthropic Claude)",
      "Multilingual buyer communication bot — Arabic + English",
      "Launch campaign AI content engine",
      "Project-specific CRM integration",
      "Full documentation and team handoff",
    ],
    ideal: "Developers · Per-project engagement · Off-plan launches",
    timeline: "Scoped per project — typical 3–6 week engagement",
  },
];

const CITIES = ["Dubai","Abu Dhabi","Riyadh","Jeddah","Doha","Kuwait City","Muscat","Manama","Sharjah"];
const SEGMENTS = ["Residential Brokerage","Property Management","Real Estate Developer","Commercial RE","RE Investment / Family Office"];

/* ─── STYLES ───────────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
body{background:#EDEAE3;color:#1A1612;font-family:'Jost',sans-serif;min-height:100vh;}

.shell{display:grid;grid-template-columns:340px 1fr;min-height:100vh;}
@media(max-width:900px){.shell{grid-template-columns:1fr;}}

.sidebar{
  background:#12100D;padding:0;
  position:sticky;top:0;height:100vh;overflow-y:auto;
  display:flex;flex-direction:column;
}
.sidebar::-webkit-scrollbar{width:4px;}
.sidebar::-webkit-scrollbar-thumb{background:#333;border-radius:2px;}

.sb-logo{padding:24px 28px 20px;border-bottom:1px solid rgba(255,255,255,.07);}
.sb-brand{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:#fff;letter-spacing:.5px;}
.sb-brand span{color:#C8A84B;}
.sb-tagline{font-size:11px;color:rgba(255,255,255,.3);margin-top:3px;letter-spacing:.5px;}

.sb-section{padding:20px 28px;border-bottom:1px solid rgba(255,255,255,.06);}
.sb-lbl{font-size:9px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:rgba(255,255,255,.25);margin-bottom:14px;}

.sb-field{margin-bottom:12px;}
.sb-field:last-child{margin-bottom:0;}
.sb-field label{display:block;font-size:10px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:5px;}
.sb-field input,.sb-field select,.sb-field textarea{
  width:100%;padding:9px 12px;background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.08);border-radius:7px;
  color:rgba(255,255,255,.85);font-family:'Jost',sans-serif;font-size:13px;
  outline:none;transition:border .18s,background .18s;
}
.sb-field input:focus,.sb-field select:focus,.sb-field textarea:focus{
  border-color:rgba(200,168,75,.5);background:rgba(255,255,255,.08);
}
.sb-field select option{background:#1A1612;}
.sb-field textarea{resize:vertical;min-height:68px;}

.tier-opts{display:flex;flex-direction:column;gap:8px;}
.tier-opt{
  padding:10px 14px;border-radius:8px;
  border:1px solid rgba(255,255,255,.08);
  cursor:pointer;transition:all .18s;background:rgba(255,255,255,.03);
}
.tier-opt:hover{border-color:rgba(200,168,75,.3);background:rgba(200,168,75,.05);}
.tier-opt.sel{border-color:rgba(200,168,75,.6);background:rgba(200,168,75,.08);}
.tier-opt-name{
  font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:700;
  color:rgba(255,255,255,.9);display:flex;align-items:center;justify-content:space-between;
}
.tier-opt.sel .tier-opt-name{color:#C8A84B;}
.tier-opt-price{font-size:11px;color:rgba(255,255,255,.35);margin-top:2px;}

.sb-actions{padding:20px 28px;margin-top:auto;}
.btn-print{
  width:100%;padding:13px;border-radius:9px;
  background:linear-gradient(135deg,#C8A84B,#A88835);
  border:none;color:#12100D;
  font-family:'Jost',sans-serif;font-weight:700;font-size:13px;letter-spacing:.5px;
  cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:8px;
}
.btn-print:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(200,168,75,.3);}
.btn-sec{
  width:100%;padding:10px;border-radius:9px;background:transparent;
  border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.4);
  font-family:'Jost',sans-serif;font-weight:500;font-size:12px;
  cursor:pointer;transition:all .18s;margin-top:8px;
}
.btn-sec:hover{border-color:rgba(255,255,255,.25);color:rgba(255,255,255,.6);}
.sb-tip{margin-top:14px;font-size:11px;color:rgba(255,255,255,.2);line-height:1.6;}

/* ── CANVAS ── */
.canvas{background:#EDEAE3;padding:48px 56px;overflow-y:auto;}
@media(max-width:900px){.canvas{padding:32px 20px;}}

.proposal{max-width:740px;margin:0 auto;background:#fff;box-shadow:0 4px 40px rgba(0,0,0,.12);}

/* ── COVER ── */
.cover{
  background:#12100D;padding:64px 56px 52px;
  position:relative;overflow:hidden;min-height:340px;
  display:flex;flex-direction:column;justify-content:space-between;
}
.cover-bg{
  position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(ellipse 60% 80% at 100% 0%,rgba(200,168,75,.12),transparent),
    radial-gradient(ellipse 40% 60% at 0% 100%,rgba(27,79,216,.08),transparent);
}
.cover-agency{
  font-family:'Cormorant Garamond',serif;
  font-size:13px;font-weight:600;letter-spacing:3px;
  text-transform:uppercase;color:rgba(255,255,255,.35);margin-bottom:36px;
  position:relative;
}
.cover-agency span{color:#C8A84B;}
.cover-lbl{
  font-size:10px;font-weight:600;letter-spacing:2.5px;
  text-transform:uppercase;color:rgba(255,255,255,.25);
  margin-bottom:10px;position:relative;
}
.cover-co{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(32px,5vw,52px);font-weight:700;
  color:#fff;line-height:1.05;letter-spacing:-.5px;
  margin-bottom:8px;position:relative;
}
.cover-co em{font-style:normal;color:#C8A84B;}
.cover-sub{
  font-size:14px;color:rgba(255,255,255,.4);
  font-family:'Cormorant Garamond',serif;font-style:italic;
  margin-bottom:40px;position:relative;
}
.cover-bot{
  position:relative;display:flex;align-items:flex-end;
  justify-content:space-between;flex-wrap:wrap;gap:16px;
}
.cover-meta{display:flex;flex-direction:column;gap:6px;}
.cover-meta-row{font-size:11px;color:rgba(255,255,255,.3);letter-spacing:.5px;}
.cover-meta-row b{color:rgba(255,255,255,.6);font-weight:500;}
.cover-badge{
  padding:12px 20px;border:1px solid rgba(200,168,75,.4);
  border-radius:8px;background:rgba(200,168,75,.08);text-align:right;
}
.cover-badge-name{
  font-family:'Cormorant Garamond',serif;
  font-size:18px;font-weight:700;color:#C8A84B;
}
.cover-badge-price{font-size:11px;color:rgba(255,255,255,.35);margin-top:2px;}

/* ── SECTIONS ── */
.sec{padding:44px 56px;border-bottom:1px solid #E8E4DC;}
.sec:last-of-type{border-bottom:none;}
.eyebrow{
  font-size:9px;font-weight:700;letter-spacing:3px;
  text-transform:uppercase;color:#C8A84B;margin-bottom:8px;
}
.sec-title{
  font-family:'Cormorant Garamond',serif;
  font-size:26px;font-weight:700;color:#12100D;
  letter-spacing:-.3px;margin-bottom:18px;line-height:1.1;
}
.prose{font-size:14px;line-height:1.85;color:#3D3830;}
.prose p{margin-bottom:12px;}
.prose p:last-child{margin-bottom:0;}

.divider{height:1px;background:linear-gradient(90deg,#C8A84B40,transparent);margin:24px 0;}

.roi-strip{
  display:grid;grid-template-columns:repeat(3,1fr);gap:1px;
  background:#E8E4DC;border:1px solid #E8E4DC;
  border-radius:10px;overflow:hidden;margin:24px 0;
}
.roi-cell{padding:16px 18px;background:#FAF9F6;}
.roi-cell-lbl{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#A09282;margin-bottom:4px;}
.roi-cell-val{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:700;color:#12100D;}

.del-list{list-style:none;display:flex;flex-direction:column;gap:8px;}
.del-item{
  display:flex;align-items:flex-start;gap:12px;padding:10px 14px;
  background:#FAF9F6;border-left:3px solid #C8A84B;
  border-radius:0 7px 7px 0;font-size:13px;color:#3D3830;line-height:1.55;
}
.del-icon{color:#C8A84B;font-size:13px;flex-shrink:0;margin-top:1px;}

/* ── TIMELINE ── */
.tl{display:flex;flex-direction:column;}
.tl-row{display:flex;gap:0;}
.tl-marker{display:flex;flex-direction:column;align-items:center;width:48px;flex-shrink:0;}
.tl-dot{width:12px;height:12px;border-radius:50%;background:#C8A84B;border:2px solid #fff;box-shadow:0 0 0 2px #C8A84B;flex-shrink:0;}
.tl-line{width:1px;flex:1;min-height:16px;background:#E8E4DC;}
.tl-cnt{padding:0 0 24px 12px;flex:1;}
.tl-phase{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#C8A84B;margin-bottom:3px;}
.tl-name{font-family:'Cormorant Garamond',serif;font-size:16px;font-weight:700;color:#12100D;margin-bottom:4px;}
.tl-desc{font-size:13px;color:#6B6358;line-height:1.65;}

/* ── PRICE BLOCK ── */
.price-block{border:2px solid #12100D;border-radius:12px;overflow:hidden;margin:20px 0;}
.price-head{
  background:#12100D;padding:22px 28px;
  display:flex;align-items:center;justify-content:space-between;
}
.price-tier{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:#fff;}
.price-tag{font-size:11px;color:rgba(255,255,255,.4);margin-top:3px;}
.price-amt{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:700;color:#C8A84B;text-align:right;}
.price-usd{font-size:12px;color:rgba(255,255,255,.3);margin-top:2px;text-align:right;}
.price-body{padding:22px 28px;background:#FAF9F6;}
.price-ideal{
  font-size:12px;color:#6B6358;margin-bottom:16px;
  padding:8px 12px;border-left:2px solid #C8A84B;
  background:#fff;border-radius:0 6px 6px 0;
}
.price-note{
  margin-top:16px;padding:12px 16px;background:#fff;
  border:1px solid #E8E4DC;border-radius:8px;
  font-size:12px;color:#6B6358;line-height:1.65;
}

.roi-math{background:#12100D;border-radius:10px;padding:22px 28px;margin:20px 0;}
.roi-math-title{
  font-family:'Cormorant Garamond',serif;
  font-size:15px;font-weight:600;color:rgba(255,255,255,.5);
  margin-bottom:14px;letter-spacing:.5px;
}
.roi-row{
  display:flex;justify-content:space-between;align-items:baseline;
  padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06);
  font-size:13px;color:rgba(255,255,255,.5);
}
.roi-row:last-child{border-bottom:none;}
.roi-row b{font-family:'Cormorant Garamond',serif;font-size:18px;color:rgba(255,255,255,.85);}
.roi-row.hl b{color:#C8A84B;font-size:22px;}

/* ── TERMS ── */
.terms-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:8px;}
.term{padding:14px 16px;background:#FAF9F6;border:1px solid #E8E4DC;border-radius:8px;}
.term-lbl{font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#A09282;margin-bottom:4px;}
.term-val{font-size:13px;color:#12100D;font-weight:500;}

.sig-grid{margin-top:32px;display:grid;grid-template-columns:1fr 1fr;gap:24px;}
.sig-col{border-top:1px solid #12100D;padding-top:10px;}
.sig-lbl{font-size:10px;color:#A09282;letter-spacing:1px;text-transform:uppercase;}
.sig-name{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;color:#12100D;margin-top:4px;}

.prop-footer{
  background:#F5F2EB;padding:18px 56px;
  display:flex;align-items:center;justify-content:space-between;
  border-top:1px solid #E8E4DC;
}
.pf-left{font-size:11px;color:#A09282;}
.pf-right{font-family:'Cormorant Garamond',serif;font-size:12px;color:#A09282;letter-spacing:.5px;}

@media print{
  .sidebar{display:none!important;}
  .canvas{padding:0!important;background:#fff!important;}
  .shell{grid-template-columns:1fr!important;}
  .proposal{box-shadow:none!important;max-width:100%!important;}
}
`;

const today = () => new Date().toLocaleDateString("en-AE",{day:"numeric",month:"long",year:"numeric"});
const fmtAED = n => n ? "AED " + Number(n).toLocaleString() : "";

export default function ProposalBuilder() {
  const [f, setF] = useState({
    co:"", contact:"", role:"", city:"", segment:"",
    tierId:"t2", saving:"", topPain:"", auditNote:"",
    scope:"", startDate:"",
  });
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);

  const s = (k,v) => setF(p=>({...p,[k]:v}));
  const tier = TIERS.find(t=>t.id===f.tierId)||TIERS[1];
  const saving = parseInt(f.saving||0);
  const annSaving = saving*12;
  const midLow = f.tierId==="t1"?10000:f.tierId==="t2"?17000:f.tierId==="t3"?30000:38000;
  const roi = saving>0 ? ((saving-midLow)/midLow*100).toFixed(0) : null;
  const hasClient = f.co.trim().length>0;

  const handleCopy = () => {
    navigator.clipboard.writeText(ref.current?.innerText||"").then(()=>{
      setCopied(true); setTimeout(()=>setCopied(false),2000);
    });
  };

  const STEPS = [
    {
      phase:"Week 1–2", name:"Discovery Sprint & Technical Setup",
      desc:`Deep-dive into ${hasClient?f.co+"'s":"your"} workflows, CRM access, WhatsApp Business API configuration, and Claude AI environment setup. Zero disruption to live operations.`
    },
    {
      phase: f.tierId==="t3"?"Week 3–4":"Week 2–3",
      name:"First Automation Live",
      desc:"Priority workflow deployed and tested in a controlled environment. Team walkthrough and feedback session. First measurable data captured."
    },
    {
      phase:f.tierId==="t1"?"Week 4":"Month 2",
      name:"Full Deployment & Optimisation",
      desc:"All automations live. Bilingual agents operational. Performance baseline established. Monthly reporting begins."
    },
    {
      phase:"Ongoing",
      name:"Monthly Advisory & Iteration",
      desc:"Regular strategy sessions to review performance, optimise prompts, and identify new automation opportunities as the business evolves."
    },
  ];

  return (
    <>
      <style>{CSS}</style>
      <div className="shell">

        {/* ── SIDEBAR ── */}
        <aside className="sidebar">
          <div className="sb-logo">
            <div className="sb-brand">Propel<span>AI</span></div>
            <div className="sb-tagline">Proposal Builder · Gulf Edition</div>
          </div>

          <div className="sb-section">
            <div className="sb-lbl">Client Details</div>
            {[
              {k:"co", label:"Company Name *", ph:"e.g. Al Habtoor Properties"},
              {k:"contact", label:"Decision Maker", ph:"e.g. Mohammed Al-Rashid"},
              {k:"role", label:"Their Title", ph:"e.g. Managing Director"},
            ].map(({k,label,ph})=>(
              <div className="sb-field" key={k}>
                <label>{label}</label>
                <input placeholder={ph} value={f[k]} onChange={e=>s(k,e.target.value)}/>
              </div>
            ))}
            <div className="sb-field">
              <label>City</label>
              <select value={f.city} onChange={e=>s("city",e.target.value)}>
                <option value="">Select…</option>
                {CITIES.map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="sb-field">
              <label>Segment</label>
              <select value={f.segment} onChange={e=>s("segment",e.target.value)}>
                <option value="">Select…</option>
                {SEGMENTS.map(seg=><option key={seg}>{seg}</option>)}
              </select>
            </div>
          </div>

          <div className="sb-section">
            <div className="sb-lbl">Audit Findings</div>
            <div className="sb-field">
              <label>Monthly Saving (AED)</label>
              <input type="number" placeholder="e.g. 28000" value={f.saving} onChange={e=>s("saving",e.target.value)}/>
            </div>
            <div className="sb-field">
              <label>Top Pain Point</label>
              <input placeholder="e.g. 4.5 hr lead response time" value={f.topPain} onChange={e=>s("topPain",e.target.value)}/>
            </div>
            <div className="sb-field">
              <label>Key Audit Note</label>
              <textarea placeholder="e.g. 30 leads/day, no CRM discipline, listings take 45 min each…" value={f.auditNote} onChange={e=>s("auditNote",e.target.value)}/>
            </div>
          </div>

          <div className="sb-section">
            <div className="sb-lbl">Select Retainer Tier</div>
            <div className="tier-opts">
              {TIERS.map(t=>(
                <div key={t.id} className={`tier-opt${f.tierId===t.id?" sel":""}`} onClick={()=>s("tierId",t.id)}>
                  <div className="tier-opt-name">{t.name}{f.tierId===t.id&&<span style={{fontSize:11}}>✦</span>}</div>
                  <div className="tier-opt-price">{t.aed}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="sb-section">
            <div className="sb-lbl">Scope & Start</div>
            <div className="sb-field">
              <label>Custom Scope Note</label>
              <textarea placeholder="e.g. Priority: lead qualifier + WhatsApp bot first, listing gen in Phase 2." value={f.scope} onChange={e=>s("scope",e.target.value)}/>
            </div>
            <div className="sb-field">
              <label>Proposed Start Date</label>
              <input type="date" value={f.startDate} onChange={e=>s("startDate",e.target.value)}/>
            </div>
          </div>

          <div className="sb-actions">
            <button className="btn-print" onClick={()=>window.print()}>🖨 Save as PDF</button>
            <button className="btn-sec" onClick={handleCopy}>
              {copied?"✓ Copied to clipboard":"⎘ Copy proposal text"}
            </button>
            <div className="sb-tip">
              Fill in the form → review the proposal → Save as PDF → send via WhatsApp + email within 60 minutes of the call.
            </div>
          </div>
        </aside>

        {/* ── CANVAS ── */}
        <main className="canvas">
          <div className="proposal" ref={ref}>

            {/* COVER */}
            <div className="cover">
              <div className="cover-bg"/>
              <div>
                <div className="cover-agency">Propel<span>AI</span> · Gulf Real Estate Automation</div>
                <div className="cover-lbl">Automation Proposal Prepared For</div>
                <div className="cover-co">
                  {hasClient
                    ? f.co.split(" ").map((w,i)=>i===0?<em key={i}>{w} </em>:w+" ")
                    : <span style={{color:"rgba(255,255,255,.15)"}}>Your Client Name</span>}
                </div>
                <div className="cover-sub">
                  {f.segment||"Real Estate"}
                  {f.city?` · ${f.city}`:""}
                  {f.clientContact&&f.role?` · Attn: ${f.contact}, ${f.role}`:""}
                </div>
              </div>
              <div className="cover-bot">
                <div className="cover-meta">
                  <div className="cover-meta-row"><b>Date:</b> {today()}</div>
                  <div className="cover-meta-row"><b>Prepared by:</b> Propel AI · propelai.ae</div>
                  <div className="cover-meta-row"><b>Validity:</b> 14 days from date of issue</div>
                </div>
                <div className="cover-badge">
                  <div className="cover-badge-name">{tier.name}</div>
                  <div className="cover-badge-price">{tier.aed} / month</div>
                </div>
              </div>
            </div>

            {/* 01 EXEC SUMMARY */}
            <div className="sec">
              <div className="eyebrow">01 · Executive Summary</div>
              <div className="sec-title">The Opportunity</div>
              <div className="prose">
                <p>
                  Based on our AI Automation Audit conducted with {hasClient?<strong>{f.co}</strong>:"your team"},{" "}
                  {f.topPain?`the highest-impact workflow bottleneck identified was: ${f.topPain}. `:"we identified significant manual workflow overhead across core operational areas. "}
                  {f.auditNote?f.auditNote+" ":""}
                  This represents a quantifiable opportunity to recover time, reduce overhead, and free your team to focus exclusively on high-value, revenue-generating activities.
                </p>
                <p>
                  Propel AI proposes deploying a suite of custom <strong>Anthropic Claude</strong>–powered automation systems architected specifically for{" "}
                  {f.segment||"your real estate operation"}{f.city?` in ${f.city}`:""} — bilingual Arabic and English, integrated into your existing platforms, and live within{" "}
                  {tier.timeline.split("·")[0].trim().toLowerCase()}.
                </p>
                {saving>0&&(
                  <div className="roi-strip">
                    {[
                      ["Monthly Saving", fmtAED(saving)],
                      ["Annual Saving",  fmtAED(annSaving)],
                      ["Go-Live",        tier.timeline.split("·")[0].trim()],
                    ].map(([l,v])=>(
                      <div key={l} className="roi-cell">
                        <div className="roi-cell-lbl">{l}</div>
                        <div className="roi-cell-val">{v}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 02 PROBLEM */}
            <div className="sec">
              <div className="eyebrow">02 · Problem Statement</div>
              <div className="sec-title">Where Your Team's Time Is Going</div>
              <div className="prose">
                <p>
                  The Gulf real estate market is operating at record transaction volumes. Dubai Land Department recorded over 19,000 transactions in a single month in early 2026. Saudi Vision 2030 is injecting unprecedented capital into residential and commercial development across the Kingdom. The demand is undeniable — but the operational infrastructure of most brokerages and property businesses has not kept pace.
                </p>
                <p>
                  The result is a structural inefficiency: highly skilled professionals spending 40–60% of their working day on tasks that generate no revenue — lead qualification, manual CRM updates, repetitive client communication, listing write-ups, and report generation. Every hour lost to administration is an hour not spent closing deals, managing high-value relationships, or growing market share.
                </p>
                {f.topPain&&(
                  <p>
                    In the case of {hasClient?f.co:"your business"}, the audit specifically identified <strong>{f.topPain}</strong> as the highest-impact area — the single workflow where automation would deliver the most immediate and measurable return.
                  </p>
                )}
              </div>
            </div>

            {/* 03 SOLUTION */}
            <div className="sec">
              <div className="eyebrow">03 · Proposed Solution</div>
              <div className="sec-title">What Propel AI Builds For You</div>
              <div className="prose">
                <p>
                  Propel AI delivers a fully custom AI automation system — not an off-the-shelf platform, but a purpose-built solution architected around{" "}
                  {hasClient?<strong>{f.co}'s</strong>:"your"} specific workflows, team structure, and existing technology stack. Every automation is powered by <strong>Anthropic Claude</strong> — the world's most advanced reasoning AI — and operates natively in both Arabic and English.
                </p>
                {f.scope&&(
                  <p><strong>Priority Scope for this engagement:</strong> {f.scope}</p>
                )}
                <div className="divider"/>
                <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,fontWeight:600,color:"#12100D",marginBottom:14}}>
                  {tier.name} — Included Deliverables
                </p>
                <ul className="del-list">
                  {tier.deliverables.map((d,i)=>(
                    <li key={i} className="del-item">
                      <span className="del-icon">◆</span>{d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 04 TIMELINE */}
            <div className="sec">
              <div className="eyebrow">04 · Implementation</div>
              <div className="sec-title">From Signed to Live</div>
              <div className="prose">
                <div className="tl" style={{marginTop:8}}>
                  {STEPS.map((step,i)=>(
                    <div key={i} className="tl-row">
                      <div className="tl-marker">
                        <div className="tl-dot"/>
                        {i<STEPS.length-1&&<div className="tl-line"/>}
                      </div>
                      <div className="tl-cnt">
                        <div className="tl-phase">{step.phase}</div>
                        <div className="tl-name">{step.name}</div>
                        <div className="tl-desc">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 05 INVESTMENT */}
            <div className="sec">
              <div className="eyebrow">05 · Investment</div>
              <div className="sec-title">Retainer & Return on Investment</div>
              <div className="prose">
                <div className="price-block">
                  <div className="price-head">
                    <div>
                      <div className="price-tier">{tier.name} Retainer</div>
                      <div className="price-tag">{tier.tagline}</div>
                    </div>
                    <div>
                      <div className="price-amt">{tier.aed}<span style={{fontSize:16}}> /mo</span></div>
                      <div className="price-usd">{tier.usd} per month</div>
                    </div>
                  </div>
                  <div className="price-body">
                    <div className="price-ideal"><strong>Ideal for:</strong> {tier.ideal}</div>
                    <ul className="del-list">
                      {tier.deliverables.map((d,i)=>(
                        <li key={i} className="del-item"><span className="del-icon">◆</span>{d}</li>
                      ))}
                    </ul>
                    <div className="price-note">
                      All retainers are month-to-month with a 3-month minimum commitment. No setup fee. No platform licensing. No hidden costs. Price includes all Claude API usage within the agreed workflow scope.
                    </div>
                  </div>
                </div>

                {saving>0&&(
                  <div className="roi-math">
                    <div className="roi-math-title">The Return on Investment</div>
                    {[
                      ["Monthly operational saving (from audit)", fmtAED(saving), false],
                      ["Retainer investment (midpoint estimate)", fmtAED(midLow), false],
                      ["Annual saving potential", fmtAED(annSaving), false],
                      ...(roi?[["Net monthly ROI", `+${roi}%`, true]]:[]),
                    ].map(([label, val, hl])=>(
                      <div key={label} className={`roi-row${hl?" hl":""}`}>
                        <span>{label}</span><b>{val}</b>
                      </div>
                    ))}
                  </div>
                )}

                <p style={{fontSize:13,color:"#6B6358",lineHeight:1.75,marginTop:16}}>
                  One additional closed transaction — enabled by faster lead response, greater team capacity, or improved client follow-through — typically generates{" "}
                  {f.city==="Riyadh"||f.city==="Jeddah"?"SAR 50,000–200,000":"AED 50,000–250,000"}{" "}
                  in commission. Propel AI's automation pays for itself the moment it enables a single incremental deal — which our clients typically see within the first 30 days.
                </p>
              </div>
            </div>

            {/* 06 TERMS */}
            <div className="sec">
              <div className="eyebrow">06 · Terms & Next Steps</div>
              <div className="sec-title">How We Get Started</div>
              <div className="prose">
                <div className="terms-grid">
                  {[
                    ["Commitment",   "3-month minimum · then rolling monthly"],
                    ["Payment",      "Monthly invoice · AED / USD / SWIFT accepted"],
                    ["Start Date",   f.startDate
                      ? new Date(f.startDate).toLocaleDateString("en-AE",{day:"numeric",month:"long",year:"numeric"})
                      : "Within 7 days of signing"],
                    ["Contract",     "PandaDoc service agreement sent on acceptance"],
                    ["Onboarding",   "2-hour kickoff session within 48 hrs of signing"],
                    ["IP Ownership", "All automations built are client property"],
                  ].map(([l,v])=>(
                    <div key={l} className="term">
                      <div className="term-lbl">{l}</div>
                      <div className="term-val">{v}</div>
                    </div>
                  ))}
                </div>

                <div style={{marginTop:24,padding:"16px 20px",background:"#FAF9F6",border:"1px solid #E8E4DC",borderRadius:8,fontSize:13,color:"#3D3830",lineHeight:1.75}}>
                  <strong style={{color:"#12100D"}}>To proceed:</strong> Reply with <strong>"I'm in"</strong> via WhatsApp or email and Propel AI will send the service agreement within 2 hours. Your kickoff session is booked within 48 hours of signing. First automation is live within 14 days — guaranteed.
                </div>

                <div className="sig-grid">
                  <div className="sig-col">
                    <div className="sig-lbl">Accepted by Client</div>
                    <div className="sig-name">{f.contact||"_________________________"}</div>
                    <div style={{fontSize:11,color:"#A09282",marginTop:2}}>{f.role||"Name / Title"} · {f.co||"Company"}</div>
                    <div style={{fontSize:11,color:"#A09282",marginTop:8}}>Date: ___________________</div>
                  </div>
                  <div className="sig-col">
                    <div className="sig-lbl">Propel AI</div>
                    <div className="sig-name">Founder, Propel AI</div>
                    <div style={{fontSize:11,color:"#A09282",marginTop:2}}>propelai.ae · Gulf & Middle East</div>
                    <div style={{fontSize:11,color:"#A09282",marginTop:8}}>Date: {today()}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="prop-footer">
              <div className="pf-left">
                Propel AI · propelai.ae · Gulf & Middle East Real Estate Automation<br/>
                Powered by Anthropic Claude · Confidential — prepared for {f.co||"client"} only
              </div>
              <div className="pf-right">Valid 14 days · {today()}</div>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}
