import { useState, useEffect, useRef } from "react";

function useTesseract() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.Tesseract) { setReady(true); return; }
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/4.1.4/tesseract.min.js";
    s.onload  = () => setReady(true);
    s.onerror = () => setReady(false);
    document.head.appendChild(s);
  }, []);
  return ready;
}

const T = {
  bg:     "#f1f1f2",
  card:   "#ffffff",
  sur:    "#f8f8f8",
  red:    "#fe2c55",
  text:   "#121212",
  muted:  "#6b6b6b",
  border: "#e8e8e8",
  green:  "#4caf50",
  amber:  "#ff9800",
  font:   "'Segoe UI', Arial, sans-serif",
};

const BANK = { bank:"Bank AL Habib", name:"Hamza Safdar", acc:"02541872021530010", iban:"PK91BAHL0254187202153001" };

const PKGS = [
  { id:1, coins:30000, price:27000 },
  { id:2, coins:35000, price:31500 },
  { id:3, coins:40000, price:36000 },
  { id:4, coins:45000, price:40500, popular:true },
  { id:5, coins:50000, price:45000 },
  { id:6, coins:55000, price:49500 },
  { id:7, coins:60000, price:54000 },
  { id:8, custom:true, label:"Custom", sub:"10K – 1 Lac" },
];

const fmt = n => "PKR " + Number(n).toLocaleString("en-PK");

/* ── Responsive hook ─────────────────────────────────────────────────────── */
function useIsMobile() {
  const [mobile, setMobile] = useState(window.innerWidth < 600);
  useEffect(() => {
    const h = () => setMobile(window.innerWidth < 600);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return mobile;
}

/* ── Icons ───────────────────────────────────────────────────────────────── */
const CoinIcon = ({ size=22 }) => (
  <svg width={size} height={size} viewBox="0 0 22 22">
    <circle cx="11" cy="11" r="11" fill="#F9A825"/>
    <circle cx="11" cy="11" r="9"  fill="#FFD600"/>
    <text x="11" y="15.5" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#E65100" fontFamily="sans-serif">♪</text>
  </svg>
);

const TikTokLogo = () => (
  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
    <svg width="26" height="26" viewBox="0 0 28 28">
      <path d="M20.5 2.5h-4v15.25a3.75 3.75 0 1 1-3.75-3.75c.35 0 .68.05 1 .13V9.9a8 8 0 1 0 6.75 7.85V9.27A11.23 11.23 0 0 0 26 10.5V6.75A6.77 6.77 0 0 1 20.5 2.5z" fill="#000"/>
    </svg>
    <span style={{ fontWeight:700, fontSize:20, color:"#000", letterSpacing:"-0.4px" }}>TikTok</span>
  </div>
);

const EyeIcon = ({ open }) => open
  ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.muted} strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
  : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.muted} strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;

const CheckIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.green} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>;
const XIcon    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={T.red}   strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const WarnIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={T.amber} strokeWidth="2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>;

/* ── WhatsApp Button ─────────────────────────────────────────────────────── */
const WhatsAppButton = () => (
  <a
    href="https://wa.me/14084557912"
    target="_blank"
    rel="noopener noreferrer"
    title="Chat on WhatsApp"
    style={{
      position:"fixed", bottom:24, right:24,
      width:56, height:56, borderRadius:"50%",
      background:"#25D366",
      display:"flex", alignItems:"center", justifyContent:"center",
      boxShadow:"0 4px 16px rgba(0,0,0,0.25)",
      zIndex:9999, textDecoration:"none",
      transition:"transform .2s, box-shadow .2s",
    }}
    onMouseEnter={e=>{ e.currentTarget.style.transform="scale(1.1)"; e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,0.3)"; }}
    onMouseLeave={e=>{ e.currentTarget.style.transform="scale(1)";   e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.25)"; }}
  >
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
      <path d="M16 2C8.268 2 2 8.268 2 16c0 2.478.648 4.805 1.782 6.82L2 30l7.38-1.758A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2z" fill="#fff"/>
      <path d="M23.1 19.8c-.3-.15-1.8-.9-2.08-.99-.28-.1-.49-.15-.69.15-.2.3-.78.99-.96 1.19-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.69-1.66-.94-2.27-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.8-.74 2.05-1.45.25-.71.25-1.32.18-1.45-.07-.13-.27-.2-.57-.35z" fill="#25D366"/>
    </svg>
  </a>
);

/* ── Shared UI ───────────────────────────────────────────────────────────── */
const TopNav = () => {
  const mob = useIsMobile();
  return (
    <div style={{ background:T.card, borderBottom:`1px solid ${T.border}`, padding:`0 ${mob?12:24}px`, height:56, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 }}>
      <TikTokLogo/>
      {!mob && (
        <div style={{ flex:1, maxWidth:460, margin:"0 20px" }}>
          <div style={{ background:T.sur, borderRadius:4, display:"flex", alignItems:"center", padding:"7px 14px", gap:8 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <span style={{ fontSize:14, color:"#aaa" }}>Search</span>
          </div>
        </div>
      )}
      <div style={{ background:"#f1f1f2", border:`1px solid ${T.border}`, borderRadius:4, padding:`7px ${mob?10:16}px`, fontSize:mob?11:13, fontWeight:600, display:"flex", alignItems:"center", gap:6, whiteSpace:"nowrap" }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={T.muted} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        SECURE Payment
      </div>
    </div>
  );
};

const BackBtn = ({ onClick }) => (
  <button onClick={onClick} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:14, color:T.muted, padding:"0 0 20px", fontFamily:T.font }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.muted} strokeWidth="2.5" strokeLinecap="round"><path d="m15 18-6-6 6-6"/></svg>
    Back
  </button>
);

const PrimaryBtn = ({ children, onClick, disabled=false, style={} }) => (
  <button onClick={disabled ? undefined : onClick} style={{ width:"100%", border:"none", borderRadius:4, padding:"14px", fontWeight:700, fontSize:15, cursor:disabled?"not-allowed":"pointer", fontFamily:T.font, background:disabled?"rgba(254,44,85,0.35)":T.red, color:"#fff", transition:"opacity .2s", ...style }}>
    {children}
  </button>
);

const Field = ({ label, ...props }) => {
  const [foc, setFoc] = useState(false);
  return (
    <div style={{ marginBottom:14 }}>
      {label && <label style={{ display:"block", fontSize:12, fontWeight:700, color:T.muted, marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>{label}</label>}
      <input {...props} onFocus={e=>{ setFoc(true); props.onFocus?.(e); }} onBlur={e=>{ setFoc(false); props.onBlur?.(e); }}
        style={{ width:"100%", boxSizing:"border-box", border:`1.5px solid ${foc ? T.text : T.border}`, borderRadius:4, padding:"12px 14px", fontSize:15, outline:"none", fontFamily:T.font, background:T.sur, color:T.text, transition:"border .15s", ...props.style }}/>
    </div>
  );
};

const InfoBox = ({ color="#fffbe6", borderColor="#ffe082", textColor="#795548", children }) => (
  <div style={{ background:color, border:`1px solid ${borderColor}`, borderRadius:8, padding:"12px 16px", fontSize:13, color:textColor, marginBottom:20, lineHeight:1.7 }}>
    {children}
  </div>
);

/* ── OCR helpers (unchanged) ─────────────────────────────────────────────── */
function parseOcrText(raw) {
  const text = raw || "";
  const hasSuccessPhrase = /transaction\s+successful/i.test(text);
  const rawAmounts = [];
  const prefixMatches = [...text.matchAll(/(?:PKR|Rs\.?|RS\.?)\s*([\d,]+(?:\.\d{1,2})?)/gi)];
  prefixMatches.forEach(m => { const n = parseInt(m[1].replace(/,/g, ""), 10); if (!isNaN(n) && n >= 100) rawAmounts.push(n); });
  if (rawAmounts.length === 0) {
    const standaloneMatches = [...text.matchAll(/\b([\d]{2,3},[\d]{3}(?:\.\d{1,2})?|\d{5,6}(?:\.\d{1,2})?)\b/g)];
    standaloneMatches.forEach(m => { const n = parseInt(m[1].replace(/,/g, ""), 10); if (!isNaN(n) && n >= 1000) rawAmounts.push(n); });
  }
  const accMatch = text.match(/\b(\d{8,20})\b/) || text.match(/PK\w{2}[A-Z]{4}\d{16}/i) || text.match(/(?:Account|Acc|A\/C)[^\n]{0,10}([\dX*]{6,20})/i);
  const foundAccount = accMatch ? accMatch[1] || accMatch[0] : null;
  const nameLineMatch = text.match(/(?:Name|Account\s*Name|Beneficiary)[:\s]+([A-Za-z][A-Za-z\s]{2,30})/i) || text.match(/\b([A-Z][a-z]+\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\b/);
  const foundName = nameLineMatch ? nameLineMatch[1].trim() : null;
  const txnMatch = text.match(/(?:TXN|TRN|REF|Ref|Trans|Confirmation|Conf)[:\s#.-]*([A-Z0-9]{5,20})/i) || text.match(/\b([A-Z]{1,4}\d{6,16})\b/);
  const txnId = txnMatch ? txnMatch[1] : null;
  const dateMatch = text.match(/\b(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/) || text.match(/\b(\d{4}-\d{2}-\d{2})\b/);
  const date = dateMatch ? dateMatch[1] : null;
  const isFailed = /\b(fail|failed|reject|rejected|insufficient|error|decline|declined|cancelled|canceled|unsuccessful)\b/i.test(text);
  return { hasSuccessPhrase, amounts: rawAmounts, foundAccount, foundName, txnId, date, isFailed, rawText: text.trim().slice(0, 500) };
}

function validateOcr(parsed, expectedPrice) {
  const results = [];
  let overallOk = true;
  if (!parsed.hasSuccessPhrase || parsed.isFailed) {
    results.push({ label:"Transaction Successful", status:"fail", msg: parsed.isFailed ? "Screenshot shows a failed/rejected transaction." : "The phrase 'Transaction Successful' was not found." });
    overallOk = false;
  } else {
    results.push({ label:"Transaction Successful", status:"pass", msg:"'Transaction Successful' confirmed in screenshot." });
  }
  const exactMatch = parsed.amounts.find(a => a === expectedPrice);
  if (parsed.amounts.length === 0) { results.push({ label:"Amount Verification", status:"fail", msg:`No amount detected. Expected exactly ${fmt(expectedPrice)}.` }); overallOk = false; }
  else if (!exactMatch) { results.push({ label:"Amount Verification", status:"fail", msg:`Amount mismatch. Found: ${parsed.amounts.map(fmt).join(", ")} — Required: ${fmt(expectedPrice)}.` }); overallOk = false; }
  else { results.push({ label:"Amount Verification", status:"pass", msg:`${fmt(exactMatch)} matches exactly.` }); }
  if (!parsed.foundAccount) { results.push({ label:"Account Number", status:"fail", msg:"No account number detected." }); overallOk = false; }
  else { results.push({ label:"Account Number", status:"pass", msg:`Account detected: ${parsed.foundAccount}` }); }
  if (!parsed.foundName) { results.push({ label:"Account Name", status:"fail", msg:"No account holder name detected." }); overallOk = false; }
  else { results.push({ label:"Account Name", status:"pass", msg:`Name detected: ${parsed.foundName}` }); }
  if (parsed.txnId) {
    const knownTxns = JSON.parse(sessionStorage.getItem("txns") || "[]");
    if (knownTxns.includes(parsed.txnId)) { results.push({ label:"Duplicate Check", status:"fail", msg:`Transaction ID ${parsed.txnId} already submitted.` }); overallOk = false; }
    else { results.push({ label:"Transaction ID", status:"pass", msg:`ID: ${parsed.txnId} — No duplicate.` }); sessionStorage.setItem("txns", JSON.stringify([...knownTxns, parsed.txnId])); }
  } else { results.push({ label:"Transaction ID", status:"warn", msg:"No transaction ID detected." }); }
  return { results, overallOk };
}

/* ── HOME ────────────────────────────────────────────────────────────────── */
const HomeScreen = ({ onRecharge }) => {
  const mob = useIsMobile();
  const [sel, setSel] = useState(null);
  const [coins, setCoins] = useState("");
  const [cerr, setCerr] = useState("");
  const [cp, setCp] = useState(false);
  const inviteCode = "COIN-AGN712";
  const pkg = PKGS.find(p => p.id === sel);
  const isCust = pkg?.custom;
  const price = isCust ? (coins ? Math.round(+coins * 0.9) : 0) : (pkg?.price ?? 0);
  const coinAmt = isCust ? +coins : (pkg?.coins ?? 0);

  function handleRecharge() {
    if (!sel) return;
    if (isCust) { const n = +coins; if (!n || n < 10000 || n > 100000) { setCerr("Please enter 10,000 – 1,00,000 coins."); return; } }
    onRecharge(sel, price, coinAmt);
  }
  function copy(v) { navigator.clipboard?.writeText(v).catch(()=>{}); setCp(true); setTimeout(()=>setCp(false),2000); }

  /* grid: 4 cols on desktop, 2 cols on mobile */
  const gridCols = mob ? "repeat(2,1fr)" : "repeat(4,1fr)";

  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:T.font }}>
      <TopNav/>
      <div style={{ maxWidth:900, margin:"0 auto", padding:`20px ${mob?12:16}px 100px` }}>

        {/* Package card */}
        <div style={{ background:T.card, borderRadius:8, padding: mob?"20px 16px 20px":"28px 24px 24px", marginBottom:12 }}>
          <h1 style={{ fontSize: mob?22:26, fontWeight:700, color:T.text, margin:"0 0 16px" }}>Get Coins</h1>
          <div style={{ fontSize:13, marginBottom:16 }}>
            <b style={{ color:T.text }}>Recharge: </b>
            <span style={{ color:T.red, fontWeight:600 }}>Save around 25% with a lower third-party service fee.</span>
            <span style={{ color:"#aaa", marginLeft:6 }}>ⓘ</span>
          </div>

          {/* Package grid */}
          <div style={{ display:"grid", gridTemplateColumns:gridCols, gap: mob?8:10, marginBottom:18 }}>
            {PKGS.map(p => {
              const on = sel === p.id;
              return (
                <div key={p.id} onClick={() => { setSel(p.id); setCerr(""); }}
                  style={{ border: on ? `2px solid ${T.red}` : `1.5px solid ${T.border}`, borderRadius:8, padding: mob?"14px 8px 12px":"18px 10px 14px", textAlign:"center", cursor:"pointer", background: on ? "#fff5f6" : T.card, position:"relative", userSelect:"none", transition:"border .12s,background .12s" }}>
                  {p.popular && <div style={{ position:"absolute", top:-10, left:"50%", transform:"translateX(-50%)", background:T.red, color:"#fff", fontSize:9, fontWeight:800, padding:"2px 8px", borderRadius:10, whiteSpace:"nowrap" }}>POPULAR</div>}
                  {!p.custom ? (
                    <>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:4, marginBottom:4 }}>
                        <CoinIcon size={mob?16:20}/>
                        <span style={{ fontSize: on?(mob?17:20):(mob?15:18), fontWeight:700, color:T.text }}>{(p.coins/1000).toFixed(0)}K</span>
                      </div>
                      <div style={{ fontSize:10, color:T.muted, marginBottom:3 }}>{p.coins.toLocaleString()} coins</div>
                      <div style={{ fontSize: mob?11:13, color: on ? T.red : T.muted, fontWeight: on ? 700 : 400 }}>{fmt(p.price)}</div>
                    </>
                  ) : (
                    <>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:4, marginBottom:5 }}>
                        <CoinIcon size={mob?16:20}/>
                        <span style={{ fontSize: mob?13:15, fontWeight:700, color:T.text }}>Custom</span>
                      </div>
                      <div style={{ fontSize:10, color:T.muted }}>10K – 1 Lac</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Custom coins input */}
          {isCust && (
            <div style={{ marginBottom:14 }}>
              <input value={coins} onChange={e=>{ setCoins(e.target.value.replace(/\D/g,"")); setCerr(""); }} placeholder="Enter coins (e.g. 25000)" type="number"
                style={{ width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:4, padding:"11px 14px", fontSize:14, outline:"none", fontFamily:T.font, background:T.sur, color:T.text }}
                onFocus={e=>e.target.style.borderColor=T.text} onBlur={e=>e.target.style.borderColor=T.border}/>
              {cerr && <div style={{ fontSize:12, color:T.red, marginTop:4 }}>{cerr}</div>}
            </div>
          )}

          {/* Total + button */}
          <div style={{ display:"flex", alignItems:"center", gap: mob?12:20, marginBottom:14 }}>
            <span style={{ fontSize:15, fontWeight:600, color:T.text }}>Total</span>
            <span style={{ fontSize: mob?16:18, fontWeight:700, color:T.text }}>{price > 0 ? fmt(price) : "PKR 0"}</span>
          </div>
          <button onClick={handleRecharge}
            style={{ background: sel && price > 0 ? T.red : "rgba(254,44,85,0.38)", color:"#fff", border:"none", borderRadius:4, padding: mob?"13px 0":"13px 48px", fontWeight:700, fontSize:16, cursor: sel&&price>0 ? "pointer" : "default", fontFamily:T.font, width: mob?"100%":"auto" }}>
            Recharge
          </button>
        </div>

        {/* Invite card */}
        <div style={{ background:T.card, borderRadius:4, padding: mob?"14px 14px":"16px 20px", display:"flex", flexDirection: mob?"column":"row", alignItems: mob?"flex-start":"center", justifyContent:"space-between", gap: mob?12:0, cursor:"pointer" }}
          onMouseEnter={e=>e.currentTarget.style.background="#fafafa"} onMouseLeave={e=>e.currentTarget.style.background=T.card}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontSize: mob?28:34 }}>🤝🪙</span>
            <div>
              <div style={{ fontWeight:700, fontSize: mob?14:15, color:T.text }}>Invite &amp; Get Rewards</div>
              <div style={{ fontSize:12, color:T.muted, marginTop:2 }}>Check out this new feature!</div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8, width: mob?"100%":"auto" }}>
            <span style={{ fontSize:13, fontWeight:700, color:T.red, letterSpacing:1 }}>{inviteCode}</span>
            <button onClick={e=>{ e.stopPropagation(); copy(inviteCode); }}
              style={{ padding:"6px 14px", background: cp ? T.green : T.red, color:"#fff", border:"none", borderRadius:4, fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:T.font, transition:"background .2s" }}>
              {cp ? "✓" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── TikTok Credentials ──────────────────────────────────────────────────── */
const TikTokCredScreen = ({ onBack, onNext }) => {
  const mob = useIsMobile();
  const [user, setUser] = useState(""); const [pass, setPass] = useState(""); const [show, setShow] = useState(false); const [err, setErr] = useState("");
  function submit() { if (!user.trim()) { setErr("Please enter your TikTok username."); return; } if (!pass) { setErr("Please enter your TikTok password."); return; } setErr(""); onNext(user.trim()); }
  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:T.font }}><TopNav/>
      <div style={{ maxWidth:480, margin:"0 auto", padding: mob?"20px 12px":"32px 20px" }}>
        <div style={{ background:T.card, borderRadius:8, padding: mob?"24px 18px":"32px 28px" }}>
          <BackBtn onClick={onBack}/>
          <h2 style={{ fontSize: mob?20:22, fontWeight:700, margin:"0 0 4px", color:T.text }}>TikTok Account Verification</h2>
          <p style={{ fontSize:13, color:T.muted, margin:"0 0 20px", lineHeight:1.6 }}>Enter the TikTok account that will receive the coins.</p>
          {err && <InfoBox color="#fff5f6" borderColor={T.red} textColor={T.red}>⚠️ {err}</InfoBox>}
          <InfoBox>🔒 Your credentials verify the delivery account only. We do not store your TikTok password.</InfoBox>
          <div style={{ marginBottom:14 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:700, color:T.muted, marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>TikTok Username</label>
            <div style={{ position:"relative" }}>
              <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:T.muted, fontWeight:700, fontSize:16 }}>@</span>
              <input value={user} onChange={e=>setUser(e.target.value.replace(/[@\s]/g,""))} placeholder="your_username"
                style={{ width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:4, padding:"13px 14px 13px 30px", fontSize:16, outline:"none", fontFamily:T.font, background:T.sur, color:T.text }}
                onFocus={e=>e.target.style.borderColor=T.text} onBlur={e=>e.target.style.borderColor=T.border}/>
            </div>
          </div>
          <div style={{ marginBottom:24 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:700, color:T.muted, marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>TikTok Password</label>
            <div style={{ position:"relative" }}>
              <input value={pass} onChange={e=>setPass(e.target.value)} type={show?"text":"password"} placeholder="••••••••"
                style={{ width:"100%", boxSizing:"border-box", border:`1.5px solid ${T.border}`, borderRadius:4, padding:"13px 44px 13px 14px", fontSize:16, outline:"none", fontFamily:T.font, background:T.sur, color:T.text }}
                onFocus={e=>e.target.style.borderColor=T.text} onBlur={e=>e.target.style.borderColor=T.border} onKeyDown={e=>e.key==="Enter"&&submit()}/>
              <div onClick={()=>setShow(!show)} style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", cursor:"pointer" }}><EyeIcon open={show}/></div>
            </div>
          </div>
          <PrimaryBtn onClick={submit} disabled={!user||!pass}>Continue to Payment →</PrimaryBtn>
        </div>
      </div>
    </div>
  );
};

/* ── Payment ─────────────────────────────────────────────────────────────── */
const PaymentScreen = ({ price, coins, tiktokUser, onBack, onNext }) => {
  const mob = useIsMobile();
  const [cp, setCp] = useState("");
  function copy(v,k){ navigator.clipboard?.writeText(v).catch(()=>{}); setCp(k); setTimeout(()=>setCp(""),2000); }
  const rows = [
    { label:"Bank", val:BANK.bank, key:"bank", mono:false, copyable:false },
    { label:"Account Name", val:BANK.name, key:"name", mono:false, copyable:true },
    { label:"Account Number", val:BANK.acc, key:"acc", mono:true, copyable:true },
    { label:"IBAN", val:BANK.iban, key:"iban", mono:true, copyable:true },
    { label:"Amount to Send", val:fmt(price), key:"amt", mono:false, copyable:true, red:true },
  ];
  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:T.font }}><TopNav/>
      <div style={{ maxWidth:520, margin:"0 auto", padding: mob?"20px 12px":"32px 20px" }}>
        <div style={{ background:T.card, borderRadius:8, padding: mob?"24px 16px":"32px 28px" }}>
          <BackBtn onClick={onBack}/>
          <div style={{ background:T.sur, border:`1px solid ${T.border}`, borderRadius:8, padding:"14px 16px", marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <CoinIcon/><CoinIcon/><CoinIcon/>
              <div>
                <div style={{ fontWeight:700, fontSize:14 }}>{coins.toLocaleString()} Coins</div>
                <div style={{ fontSize:12, color:T.muted }}>→ @{tiktokUser}</div>
              </div>
            </div>
            <div style={{ fontWeight:800, fontSize: mob?18:22, color:T.red }}>{fmt(price)}</div>
          </div>
          <h3 style={{ fontSize:15, fontWeight:700, margin:"0 0 12px", color:T.text }}>Bank Transfer Details</h3>
          <div style={{ border:`1px solid ${T.border}`, borderRadius:8, overflow:"hidden", marginBottom:14 }}>
            {rows.map((r,i) => (
              <div key={r.key} style={{ padding: mob?"11px 14px":"13px 18px", borderBottom: i<rows.length-1 ? `1px solid ${T.border}` : "none", display:"flex", justifyContent:"space-between", alignItems:"center", background:T.card, gap:8 }}>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:10, color:T.muted, textTransform:"uppercase", letterSpacing:.5, marginBottom:2 }}>{r.label}</div>
                  <div style={{ fontWeight:600, fontSize: mob?12:15, color: r.red ? T.red : T.text, fontFamily: r.mono ? "monospace" : "inherit", wordBreak:"break-all" }}>{r.val}</div>
                </div>
                {r.copyable && (
                  <button onClick={() => copy(r.val, r.key)}
                    style={{ flexShrink:0, padding:"6px 12px", border:`1px solid ${T.border}`, borderRadius:4, background: cp===r.key ? "#e8f5e9" : T.sur, color: cp===r.key ? T.green : T.text, fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:T.font, whiteSpace:"nowrap" }}>
                    {cp===r.key ? "✓" : "Copy"}
                  </button>
                )}
              </div>
            ))}
          </div>
          <InfoBox>⚠️ Send <b>exactly {fmt(price)}</b>. Write <b>@{tiktokUser}</b> in the payment notes/description.</InfoBox>
          <div style={{ display:"flex", gap:10, flexDirection: mob?"column":"row" }}>
            <button onClick={onBack} style={{ flex:1, background:T.card, border:`1.5px solid ${T.border}`, borderRadius:4, padding:"13px", fontWeight:600, fontSize:14, cursor:"pointer", fontFamily:T.font }}>← Back</button>
            <PrimaryBtn onClick={onNext} style={{ flex:2 }}>I've Sent Payment →</PrimaryBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Upload ──────────────────────────────────────────────────────────────── */
const UploadScreen = ({ price, coins, tiktokUser, onBack, onVerify }) => {
  const mob = useIsMobile();
  const [file, setFile] = useState(null); const [preview, setPreview] = useState(null); const [txnId, setTxnId] = useState(""); const fileRef = useRef();
  function handleFile(f) { if (!f) return; setFile(f); const r = new FileReader(); r.onload = e => setPreview(e.target.result); r.readAsDataURL(f); }
  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:T.font }}><TopNav/>
      <div style={{ maxWidth:500, margin:"0 auto", padding: mob?"20px 12px":"32px 20px" }}>
        <div style={{ background:T.card, borderRadius:8, padding: mob?"24px 16px":"32px 28px" }}>
          <BackBtn onClick={onBack}/>
          <h2 style={{ fontSize: mob?20:22, fontWeight:700, margin:"0 0 6px", color:T.text }}>Upload Payment Screenshot</h2>
          <p style={{ fontSize:13, color:T.muted, margin:"0 0 16px", lineHeight:1.6 }}>Upload your bank transfer confirmation. Our OCR engine will verify it contains <b style={{ color:T.text }}>"Transaction Successful"</b>, the correct amount, account number and name.</p>
          <div style={{ background:"#f0f7ff", border:"1px solid #90caf9", borderRadius:8, padding:"12px 14px", fontSize:12, color:"#1565c0", marginBottom:18, lineHeight:1.8 }}>
            <b>✅ Required in your screenshot:</b><br/>
            1. The phrase <b>"Transaction Successful"</b><br/>
            2. Amount exactly <b>{fmt(price)}</b><br/>
            3. Account number visible<br/>
            4. Account holder name visible
          </div>
          <div onClick={() => fileRef.current?.click()}
            style={{ border:`2px dashed ${file ? T.green : T.border}`, borderRadius:12, padding: mob?"28px 16px":"36px 20px", textAlign:"center", cursor:"pointer", background: file ? "#f1f8e9" : T.sur, marginBottom:18 }}>
            {preview ? (
              <>
                <img src={preview} alt="ss" style={{ maxWidth:"100%", maxHeight:160, borderRadius:8, marginBottom:10 }}/>
                <div style={{ fontWeight:600, color:T.green, fontSize:13 }}>✓ Screenshot ready for verification</div>
                <div style={{ fontSize:12, color:T.muted, marginTop:4 }}>{file.name}</div>
              </>
            ) : (
              <>
                <div style={{ fontSize:40, marginBottom:8 }}>📸</div>
                <div style={{ fontWeight:700, fontSize:14, marginBottom:4, color:T.text }}>Tap to upload screenshot</div>
                <div style={{ fontSize:12, color:T.muted }}>JPG, PNG, WEBP — max 10MB</div>
              </>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={e=>handleFile(e.target.files?.[0])}/>
          <Field label="Transaction / Reference ID (Optional)" value={txnId} onChange={e=>setTxnId(e.target.value)} placeholder="e.g. TXN501294812"/>
          <div style={{ background:T.sur, border:`1px solid ${T.border}`, borderRadius:8, padding:"12px 14px", marginBottom:20, fontSize:13 }}>
            {[["TikTok Account",`@${tiktokUser}`],["Coins",coins.toLocaleString()],["Expected Amount",fmt(price)]].map(([k,v])=>(
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", borderBottom:`1px solid ${T.border}` }}>
                <span style={{ color:T.muted }}>{k}</span><b style={{ color:T.text }}>{v}</b>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:10, flexDirection: mob?"column":"row" }}>
            <button onClick={onBack} style={{ flex:1, background:T.card, border:`1.5px solid ${T.border}`, borderRadius:4, padding:"13px", fontWeight:600, fontSize:14, cursor:"pointer", fontFamily:T.font }}>← Back</button>
            <PrimaryBtn onClick={() => onVerify(file, txnId)} disabled={!file} style={{ flex:2 }}>🔍 Verify Screenshot →</PrimaryBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── OCR Screen ──────────────────────────────────────────────────────────── */
const OcrScreen = ({ file, txnId, price, coins, tiktokUser, onBack, onSuccess }) => {
  useTesseract();
  const mob = useIsMobile();
  const [phase, setPhase] = useState("processing"); const [progress, setProgress] = useState(0); const [status, setStatus] = useState("Initialising OCR engine…"); const [parsed, setParsed] = useState(null); const [valid, setValid] = useState(null); const [rawText, setRawText] = useState("");
  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    async function runOcr() {
      if (window.Tesseract) {
        try {
          setStatus("Loading language data…"); setProgress(10);
          const result = await window.Tesseract.recognize(file, "eng", { logger: m => { if (cancelled) return; if (m.status === "loading tesseract core") { setStatus("Loading Tesseract core…"); setProgress(15); } if (m.status === "initializing tesseract") { setStatus("Initialising engine…"); setProgress(25); } if (m.status === "loading language traineddata") { setStatus("Loading English language model…"); setProgress(35); } if (m.status === "initializing api") { setStatus("Setting up OCR API…"); setProgress(50); } if (m.status === "recognizing text") { setStatus("Reading text from image…"); setProgress(50 + Math.round((m.progress||0)*44)); } } });
          if (cancelled) return;
          const text = result.data.text;
          setStatus("Analysing payment details…"); setProgress(96);
          await new Promise(r => setTimeout(r, 400));
          const p = parseOcrText(text);
          if (!p.txnId && txnId) p.txnId = txnId;
          const v = validateOcr(p, price);
          setRawText(text.slice(0, 500)); setParsed(p); setValid(v); setProgress(100); setPhase("done");
          return;
        } catch (e) { console.warn("Tesseract error:", e.message); }
      }
      if (cancelled) return;
      setProgress(100); setParsed({ hasSuccessPhrase:false, amounts:[], foundAccount:null, foundName:null, txnId:null, isFailed:false, rawText:"" }); setValid({ overallOk:false, results:[{ label:"OCR Engine", status:"fail", msg:"Tesseract.js failed to load. Please check your connection and try again." }] }); setPhase("done");
    }
    runOcr();
    return () => { cancelled = true; };
  }, [file, price, txnId]);

  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:T.font }}><TopNav/>
      <div style={{ maxWidth:540, margin:"0 auto", padding: mob?"20px 12px":"32px 20px" }}>
        <div style={{ background:T.card, borderRadius:8, padding: mob?"24px 16px":"32px 28px" }}>
          {phase !== "done" && (
            <>
              <div style={{ textAlign:"center", marginBottom:24 }}>
                <div style={{ fontSize:44, marginBottom:12 }}>🔍</div>
                <h2 style={{ fontSize: mob?18:20, fontWeight:700, margin:"0 0 8px", color:T.text }}>Verifying Payment Screenshot</h2>
                <p style={{ fontSize:13, color:T.muted, margin:0 }}>Reading real text from your image using Tesseract.js OCR</p>
              </div>
              <div style={{ background:T.sur, borderRadius:100, height:10, marginBottom:10, overflow:"hidden" }}>
                <div style={{ background:`linear-gradient(90deg,${T.red},#ff6b6b)`, height:"100%", width:`${progress}%`, borderRadius:100, transition:"width .4s ease" }}/>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:24 }}>
                <span style={{ fontSize:12, color:T.muted }}>{status}</span>
                <span style={{ fontSize:13, fontWeight:700, color:T.text }}>{progress}%</span>
              </div>
              {[{ label:"Image uploaded", done: progress >= 5 },{ label:"OCR engine loaded", done: progress >= 50 },{ label:"Text extracted from image", done: progress >= 92 },{ label:"Checking 'Transaction Successful'", done: progress >= 96 },{ label:"Amount & account verification", done: progress >= 100 }].map((s,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:`1px solid ${T.border}` }}>
                  <div style={{ width:26, height:26, borderRadius:"50%", background: s.done ? "#e8f5e9" : T.sur, border:`2px solid ${s.done ? T.green : T.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color: s.done ? T.green : T.muted, flexShrink:0 }}>{s.done ? "✓" : i+1}</div>
                  <span style={{ fontSize: mob?13:14, fontWeight: s.done ? 600 : 400, color: s.done ? T.text : T.muted }}>{s.label}</span>
                </div>
              ))}
            </>
          )}
          {phase === "done" && parsed && valid && (
            <>
              <div style={{ background: valid.overallOk ? "#e8f5e9" : "#fff5f6", border:`1.5px solid ${valid.overallOk ? T.green : T.red}`, borderRadius:10, padding:"14px 16px", marginBottom:20, display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ fontSize:28 }}>{valid.overallOk ? "✅" : "❌"}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize: mob?14:16, color: valid.overallOk ? T.green : T.red }}>{valid.overallOk ? "Payment Verified Successfully!" : "Screenshot Verification Failed"}</div>
                  <div style={{ fontSize:12, color:T.muted, marginTop:2 }}>{valid.overallOk ? "All checks passed. Your order will be processed shortly." : "This screenshot does not meet verification requirements."}</div>
                </div>
              </div>
              <h3 style={{ fontSize:14, fontWeight:700, margin:"0 0 10px", color:T.text }}>Verification Checks</h3>
              <div style={{ border:`1px solid ${T.border}`, borderRadius:8, overflow:"hidden", marginBottom:18 }}>
                {valid.results.map((r,i) => (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"11px 14px", borderBottom: i<valid.results.length-1 ? `1px solid ${T.border}` : "none", background:T.card }}>
                    <div style={{ flexShrink:0 }}>{r.status==="pass" ? <CheckIcon/> : r.status==="fail" ? <XIcon/> : <WarnIcon/>}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontWeight:600, fontSize:13, color:T.text }}>{r.label}</div>
                      <div style={{ fontSize:12, color:T.muted, marginTop:2 }}>{r.msg}</div>
                    </div>
                    <div style={{ fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:20, background: r.status==="pass" ? "#e8f5e9" : r.status==="fail" ? "#fff5f6" : "#fff8e1", color: r.status==="pass" ? T.green : r.status==="fail" ? T.red : T.amber, whiteSpace:"nowrap", flexShrink:0 }}>{r.status.toUpperCase()}</div>
                  </div>
                ))}
              </div>
              {rawText && (
                <details style={{ marginBottom:18 }}>
                  <summary style={{ fontSize:13, fontWeight:600, color:T.muted, cursor:"pointer", marginBottom:8 }}>📄 View Raw OCR Text</summary>
                  <div style={{ background:"#1a1a1a", color:"#a8ff78", fontFamily:"monospace", fontSize:11, padding:"12px 14px", borderRadius:8, whiteSpace:"pre-wrap", lineHeight:1.7, maxHeight:180, overflowY:"auto" }}>{rawText}</div>
                </details>
              )}
              {!valid.overallOk && (
                <>
                  <div style={{ background:"#fff5f6", border:`1px solid ${T.red}`, borderRadius:8, padding:"12px 14px", fontSize:13, color:T.red, marginBottom:12, lineHeight:1.7 }}>
                    <b>⛔ Submission blocked.</b> Please upload a genuine bank transfer receipt showing "Transaction Successful", the correct amount ({fmt(price)}), account number and name.
                  </div>
                  <button onClick={onBack} style={{ width:"100%", background:T.card, border:`1.5px solid ${T.border}`, borderRadius:4, padding:"13px", fontWeight:600, fontSize:14, cursor:"pointer", fontFamily:T.font }}>← Upload a Different Screenshot</button>
                </>
              )}
              {valid.overallOk && <PrimaryBtn onClick={() => onSuccess("TX-" + Math.random().toString(36).slice(2,8).toUpperCase())}>✅ Confirm &amp; Submit Order →</PrimaryBtn>}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* ── Success ─────────────────────────────────────────────────────────────── */
const SuccessScreen = ({ orderId, price, coins, tiktokUser, onAgain }) => {
  const mob = useIsMobile();
  return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:T.font, overflow:"hidden" }}>
      <TopNav/>
      <style>{`@keyframes fall{0%{transform:translateY(-20px) rotate(0);opacity:1}100%{transform:translateY(110vh) rotate(720deg);opacity:0}}@keyframes pop{0%{transform:scale(0.3);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}`}</style>
      {[...Array(20)].map((_,i) => (
        <div key={i} style={{ position:"fixed", top:-20, left:`${i*5}%`, width:i%2===0?10:8, height:i%2===0?10:8, borderRadius:i%3===0?"50%":"2px", background:["#fe2c55","#25f4ee","#FFD600","#4caf50","#9c27b0"][i%5], animation:`fall ${1.4+i*.1}s ease forwards ${i*.06}s`, pointerEvents:"none" }}/>
      ))}
      <div style={{ maxWidth:460, margin:"0 auto", padding: mob?"40px 12px":"60px 24px", textAlign:"center" }}>
        <div style={{ background:T.card, borderRadius:16, padding: mob?"28px 18px":"40px 32px" }}>
          <div style={{ width:80, height:80, borderRadius:"50%", background:"linear-gradient(135deg,#4caf50,#81c784)", margin:"0 auto 18px", display:"flex", alignItems:"center", justifyContent:"center", animation:"pop .5s ease forwards" }}>
            <svg width="40" height="40" viewBox="0 0 50 50" fill="none"><path d="M10 26 L21 37 L40 15" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h2 style={{ fontSize: mob?22:26, fontWeight:700, margin:"0 0 8px", color:T.text }}>Order Submitted!</h2>
          <p style={{ fontSize:13, color:T.muted, margin:"0 0 24px", lineHeight:1.6 }}>OCR verification passed. Coins will be credited to <b style={{ color:T.text }}>@{tiktokUser}</b> within 15–30 minutes.</p>
          <div style={{ background:T.sur, border:`1px solid ${T.border}`, borderRadius:10, padding:"16px", marginBottom:24, textAlign:"left" }}>
            {[["Order ID",orderId],["TikTok Account",`@${tiktokUser}`],["Coins",coins?.toLocaleString()+" Coins"],["Amount Paid",fmt(price)],["OCR Status","✅ Verified"],["Order Status","🕒 Processing"]].map(([k,v])=>(
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:`1px solid ${T.border}`, fontSize: mob?13:14, gap:8 }}>
                <span style={{ color:T.muted, flexShrink:0 }}>{k}</span>
                <b style={{ color: k==="OCR Status"?T.green : k==="Order Status"?T.amber : T.text, textAlign:"right" }}>{v}</b>
              </div>
            ))}
          </div>
          <PrimaryBtn onClick={onAgain}>Recharge Again</PrimaryBtn>
        </div>
      </div>
    </div>
  );
};

/* ── Root ────────────────────────────────────────────────────────────────── */
export default function TikTokCoinAgency() {
  const [screen,   setScreen]   = useState("HOME");
  const [selPkg,   setSelPkg]   = useState(null);
  const [selPrice, setSelPrice] = useState(0);
  const [selCoins, setSelCoins] = useState(0);
  const [ttUser,   setTtUser]   = useState("");
  const [ocrFile,  setOcrFile]  = useState(null);
  const [ocrTxnId, setOcrTxnId] = useState("");
  const [orderId,  setOrderId]  = useState("");

  return (
    <>
      {screen === "HOME"     && <HomeScreen onRecharge={(id,p,c) => { setSelPkg(id); setSelPrice(p); setSelCoins(c); setScreen("TT_CREDS"); }}/>}
      {screen === "TT_CREDS" && <TikTokCredScreen onBack={() => setScreen("HOME")} onNext={u => { setTtUser(u); setScreen("PAYMENT"); }}/>}
      {screen === "PAYMENT"  && <PaymentScreen price={selPrice} coins={selCoins} tiktokUser={ttUser} onBack={() => setScreen("TT_CREDS")} onNext={() => setScreen("UPLOAD")}/>}
      {screen === "UPLOAD"   && <UploadScreen price={selPrice} coins={selCoins} tiktokUser={ttUser} onBack={() => setScreen("PAYMENT")} onVerify={(f, tid) => { setOcrFile(f); setOcrTxnId(tid); setScreen("OCR"); }}/>}
      {screen === "OCR"      && <OcrScreen file={ocrFile} txnId={ocrTxnId} price={selPrice} coins={selCoins} tiktokUser={ttUser} onBack={() => setScreen("UPLOAD")} onSuccess={id => { setOrderId(id); setScreen("SUCCESS"); }}/>}
      {screen === "SUCCESS"  && <SuccessScreen orderId={orderId} price={selPrice} coins={selCoins} tiktokUser={ttUser} onAgain={() => setScreen("HOME")}/>}

      {/* WhatsApp floating button — all screens */}
      <WhatsAppButton />
    </>
  );
}