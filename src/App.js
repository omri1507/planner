import { useState } from "react";

const COLORS = {
  primary: "#2D6A4F",
  primaryLight: "#52B788",
  primaryPale: "#D8F3DC",
  accent: "#F4A261",
  accentLight: "#FFE8D6",
  bg: "#F8FAF9",
  surface: "#FFFFFF",
  surfaceAlt: "#F0F7F4",
  text: "#1B2D27",
  textMid: "#4A6B5E",
  textLight: "#8FA89F",
  border: "#D8E8E2",
  danger: "#E63946",
  warning: "#F4A261",
  success: "#52B788",
  purple: "#7B6CF6",
  purpleLight: "#EDE9FF",
  blue: "#3A86FF",
  blueLight: "#E3EEFF",
};

const mockData = {
  user: { name: "יוסי כהן", branch: "תל אביב", sector: "יהודי", school: "תיכון אמי" },
  todayEvents: [
    { id: 1, time: "08:00", title: 'שיעור י׳2 אנגלית', place: 'כיתה 14', type: 'lesson', duration: 45 },
    { id: 2, time: "10:30", title: 'ישיבת צוות', place: 'חדר מורים', type: 'meeting', duration: 60 },
    { id: 3, time: "12:00", title: 'תזכורת: להכין מבחן', place: '', type: 'reminder', duration: 0 },
    { id: 4, time: "13:30", title: 'מבחן בהיסטוריה', place: "כיתה ט׳1", type: 'test', duration: 90 },
  ],
  orgEvents: [
    { id: 1, title: 'יום עיון ארצי', date: '18.3', place: 'תל אביב', type: 'conference', registered: false },
    { id: 2, title: 'סדנת הערכה חלופית', date: '22.3', place: 'ירושלים', type: 'workshop', registered: true },
    { id: 3, title: 'נופש חנוכה למורים', date: '24.12', place: 'ים המלח', type: 'vacation', registered: false },
    { id: 4, title: 'יום משפחה', date: '5.4', place: 'פארק הירקון', type: 'family', registered: true },
  ],
  holidays: [
    { title: 'פורים', start: '13.3', end: '14.3', daysLeft: 5 },
    { title: 'ערב פסח', start: '12.4', end: '12.4', daysLeft: 35 },
    { title: 'חופשת פסח', start: '13.4', end: '20.4', daysLeft: 36 },
  ],
  studentLists: [
    { id: 1, name: "י׳2 אנגלית", subject: 'אנגלית', grade: "י׳", count: 31 },
    { id: 2, name: "ט׳1 היסטוריה", subject: 'היסטוריה', grade: "ט׳", count: 28 },
    { id: 3, name: "י׳1 אנגלית", subject: 'אנגלית', grade: "י׳", count: 29 },
  ],
  students: [
    { id: 1, name: 'נועה לוי', score: 95, note: '' },
    { id: 2, name: 'אורי כהן', score: 88, note: '' },
    { id: 3, name: 'יעל מזרחי', score: 91, note: 'שיפור ניכר' },
    { id: 4, name: 'דניאל אברהם', score: 76, note: 'צריך חיזוק' },
    { id: 5, name: 'מיה שפירא', score: 82, note: '' },
    { id: 6, name: 'תום לרנר', score: 79, note: '' },
    { id: 7, name: 'שירה גבאי', score: 94, note: 'מצוינת' },
    { id: 8, name: 'רועי נסים', score: 67, note: 'להתמקד יותר' },
  ],
  contacts: [
    { id: 1, name: 'רונית לוי', role: 'רכזת סניף תל אביב', phone: '03-7654321', email: 'ronit@org.org.il', cat: 'org' },
    { id: 2, name: 'אורי כהן', role: 'מוקד תמיכה', phone: '03-1234567', email: 'uri@org.org.il', cat: 'org' },
    { id: 3, name: 'מירב שמעוני', role: 'מפקחת', phone: '04-9876543', email: 'merav@edu.gov.il', cat: 'edu' },
    { id: 4, name: 'משה ישראלי', role: 'פקיד שכר', phone: '02-3456789', email: 'moshe@edu.gov.il', cat: 'edu' },
  ],
  messages: [
    { id: 1, title: 'עדכון על פתיחת הרשמה', body: 'ההרשמה ליום העיון הארצי נפתחת ב-15.3. מוגבל ל-200 משתתפים!', date: '08.03', urgent: true, read: false },
    { id: 2, title: 'שינוי בסדנת הערכה חלופית', body: 'מיקום הסדנה השתנה לאוניברסיטת ת"א, בניין גילמן.', date: '07.03', urgent: false, read: false },
    { id: 3, title: 'לוח חופשות עדכני 2026', body: 'פורסם לוח החופשות המעודכן לשנת הלימודים תשפ"ו.', date: '01.03', urgent: false, read: true },
  ],
};

const typeConfig = {
  lesson: { color: COLORS.blue, bg: COLORS.blueLight, label: 'שיעור', icon: '📚' },
  meeting: { color: COLORS.purple, bg: COLORS.purpleLight, label: 'פגישה', icon: '👥' },
  reminder: { color: COLORS.warning, bg: COLORS.accentLight, label: 'תזכורת', icon: '🔔' },
  test: { color: COLORS.danger, bg: '#FFE5E7', label: 'מבחן', icon: '✏️' },
  org: { color: COLORS.primary, bg: COLORS.primaryPale, label: 'ארגון', icon: '🏢' },
  holiday: { color: '#9C6B98', bg: '#F3E8F7', label: 'חופשה', icon: '🌟' },
  personal: { color: COLORS.textMid, bg: COLORS.surfaceAlt, label: 'אישי', icon: '📌' },
  conference: { color: COLORS.primary, bg: COLORS.primaryPale, label: 'כנס', icon: '🎤' },
  workshop: { color: COLORS.blue, bg: COLORS.blueLight, label: 'סדנה', icon: '🛠️' },
  vacation: { color: '#E76F51', bg: '#FDE8E0', label: 'נופש', icon: '🏖️' },
  family: { color: '#E9C46A', bg: '#FEF9E7', label: 'משפחה', icon: '👨‍👩‍👧' },
};

const weekDays = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
const weekDates = [8, 9, 10, 11, 12, 13, 14];

export default function App() {
  const [screen, setScreen] = useState('login_id');
  const [activeTab, setActiveTab] = useState('home');
  const [calView, setCalView] = useState('day');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedList, setSelectedList] = useState(null);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showAddTest, setShowAddTest] = useState(false);
  const [showGrades, setShowGrades] = useState(false);
  const [selectedOrgEvent, setSelectedOrgEvent] = useState(null);
  const [showCalcResult, setShowCalcResult] = useState(false);
  const [idInput, setIdInput] = useState('');
  const [smsCode, setSmsCode] = useState(['', '', '', '']);
  const [orgEvents, setOrgEvents] = useState(mockData.orgEvents);
  const [messages, setMessages] = useState(mockData.messages);
  const [grades, setGrades] = useState(mockData.students.map(s => ({ ...s })));
  const [salaryForm, setSalaryForm] = useState({ reform: 'אופק חדש', seniority: '12', scope: '100%', role: 'ללא' });
  const [toast, setToast] = useState('');

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800;900&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    .fade-in { animation: fadeIn 0.3s ease; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
    .btn-primary { background: ${COLORS.primary}; color: white; border: none; border-radius: 14px; padding: 16px 24px; font-size: 17px; font-weight: 700; font-family: 'Heebo', sans-serif; cursor: pointer; width: 100%; transition: all 0.2s; }
    .btn-primary:hover { background: #1F5038; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(45,106,79,0.35); }
    .btn-secondary { background: transparent; color: ${COLORS.primary}; border: 2px solid ${COLORS.primary}; border-radius: 14px; padding: 14px 24px; font-size: 16px; font-weight: 600; font-family: 'Heebo', sans-serif; cursor: pointer; width: 100%; transition: all 0.2s; }
    .input-field { width: 100%; padding: 16px 18px; border: 2px solid ${COLORS.border}; border-radius: 14px; font-size: 18px; font-family: 'Heebo', sans-serif; direction: rtl; background: white; color: ${COLORS.text}; transition: border 0.2s; outline: none; }
    .input-field:focus { border-color: ${COLORS.primaryLight}; }
    .card { background: white; border-radius: 20px; padding: 18px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .tag { display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .bottom-nav { position: absolute; bottom: 0; right: 0; left: 0; background: white; border-top: 1px solid ${COLORS.border}; display: flex; padding: 8px 0 12px; z-index: 100; }
    .nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; padding: 4px; transition: all 0.15s; }
    .nav-icon { font-size: 22px; line-height: 1; }
    .nav-label { font-size: 11px; font-weight: 600; color: ${COLORS.textLight}; }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .section-title { font-size: 17px; font-weight: 800; color: ${COLORS.text}; }
    .see-all { font-size: 13px; color: ${COLORS.primaryLight}; font-weight: 600; cursor: pointer; background: none; border: none; font-family: 'Heebo', sans-serif; }
    .chip { padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 600; border: 1.5px solid ${COLORS.border}; background: white; cursor: pointer; font-family: 'Heebo', sans-serif; transition: all 0.15s; color: ${COLORS.textMid}; }
    .chip.active { background: ${COLORS.primaryPale}; border-color: ${COLORS.primaryLight}; color: ${COLORS.primary}; }
    .timeline-item { display: flex; gap: 14px; padding: 10px; border-bottom: 1px solid ${COLORS.border}; cursor: pointer; transition: background 0.15s; border-radius: 8px; }
    .timeline-item:hover { background: ${COLORS.surfaceAlt}; }
    .timeline-time { font-size: 13px; font-weight: 700; color: ${COLORS.textMid}; min-width: 44px; padding-top: 2px; }
    .timeline-dot { width: 10px; height: 10px; border-radius: 50%; margin-top: 6px; flex-shrink: 0; }
    .event-title { font-size: 15px; font-weight: 700; color: ${COLORS.text}; }
    .event-sub { font-size: 13px; color: ${COLORS.textLight}; margin-top: 2px; }
    .page-header { background: white; padding: 16px 20px 14px; border-bottom: 1px solid ${COLORS.border}; display: flex; align-items: center; gap: 12px; }
    .back-btn { background: ${COLORS.surfaceAlt}; border: none; border-radius: 10px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 18px; flex-shrink: 0; }
    .page-title { font-size: 18px; font-weight: 800; color: ${COLORS.text}; }
    .form-group { margin-bottom: 18px; }
    .form-label { font-size: 14px; font-weight: 700; color: ${COLORS.textMid}; margin-bottom: 8px; display: block; }
    .select-field { width: 100%; padding: 14px 18px; border: 2px solid ${COLORS.border}; border-radius: 14px; font-size: 16px; font-family: 'Heebo', sans-serif; direction: rtl; background: white; color: ${COLORS.text}; outline: none; }
    .select-field:focus { border-color: ${COLORS.primaryLight}; }
    .toast { position: absolute; bottom: 90px; left: 50%; transform: translateX(-50%); background: ${COLORS.text}; color: white; padding: 12px 24px; border-radius: 14px; font-size: 14px; font-weight: 600; z-index: 200; animation: fadeIn 0.3s ease; font-family: 'Heebo', sans-serif; white-space: nowrap; }
  `;

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };
  const goTo = (s) => setScreen(s);

  if (screen === 'login_id') return (
    <div style={{ fontFamily: "'Heebo', sans-serif", direction: 'rtl', minHeight: '100vh', background: 'linear-gradient(160deg, #D8F3DC 0%, #F8FAF9 50%, #E3EEFF 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32 }} className="fade-in">
      <style>{css}</style>
      <div style={{ marginBottom: 40, textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, background: 'linear-gradient(135deg, #2D6A4F, #52B788)', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 36, boxShadow: '0 8px 32px rgba(45,106,79,0.3)' }}>📅</div>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: COLORS.text, marginBottom: 8 }}>היומן הדיגיטלי</h1>
        <p style={{ fontSize: 16, color: COLORS.textMid }}>כל מה שחשוב למורה במקום אחד</p>
      </div>
      <div style={{ width: '100%', maxWidth: 360, background: 'white', borderRadius: 24, padding: 28, boxShadow: '0 4px 32px rgba(0,0,0,0.08)' }}>
        <div className="form-group">
          <label className="form-label">תעודת זהות</label>
          <input className="input-field" type="tel" placeholder="הזן מספר ת״ז" value={idInput} onChange={e => setIdInput(e.target.value)} style={{ textAlign: 'center', fontSize: 22, letterSpacing: 4 }} />
        </div>
        <button className="btn-primary" onClick={() => idInput.length >= 5 ? goTo('login_sms') : showToast('נא להזין תעודת זהות תקינה')}>שלחו לי קוד</button>
        <p style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: COLORS.textLight }}>נשלח קוד למספר הנייד הרשום</p>
        <button style={{ background: 'none', border: 'none', color: COLORS.primaryLight, fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'block', margin: '12px auto 0', fontFamily: "'Heebo', sans-serif" }} onClick={() => showToast('קישור נשלח לנייד שלך')}>קיבלתי קישור אישי</button>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );

  if (screen === 'login_sms') return (
    <div style={{ fontFamily: "'Heebo', sans-serif", direction: 'rtl', minHeight: '100vh', background: 'linear-gradient(160deg, #D8F3DC 0%, #F8FAF9 50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, position: 'relative' }} className="fade-in">
      <style>{css}</style>
      <button style={{ position: 'absolute', top: 20, right: 20, background: COLORS.surfaceAlt, border: 'none', borderRadius: 10, width: 36, height: 36, cursor: 'pointer', fontSize: 18 }} onClick={() => goTo('login_id')}>←</button>
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>📱</div>
        <h2 style={{ fontSize: 24, fontWeight: 900, color: COLORS.text, marginBottom: 8 }}>אימות בקוד SMS</h2>
        <p style={{ fontSize: 14, color: COLORS.textMid }}>קוד נשלח לנייד שלך</p>
      </div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 32, direction: 'ltr' }}>
        {[0,1,2,3].map(i => (
          <input key={i} type="tel" maxLength={1} value={smsCode[i]} onChange={e => { const n=[...smsCode]; n[i]=e.target.value; setSmsCode(n); }}
            style={{ width: 64, height: 64, textAlign: 'center', fontSize: 28, fontWeight: 800, border: `2px solid ${smsCode[i] ? COLORS.primaryLight : COLORS.border}`, borderRadius: 16, fontFamily: "'Heebo',sans-serif", color: COLORS.text, outline: 'none', background: 'white' }} />
        ))}
      </div>
      <button className="btn-primary" style={{ maxWidth: 280 }} onClick={() => goTo('home')}>כניסה למערכת</button>
      <button style={{ background: 'none', border: 'none', color: COLORS.primaryLight, fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 20, fontFamily: "'Heebo', sans-serif" }} onClick={() => showToast('קוד חדש נשלח!')}>לא קיבלת? שלח שוב</button>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );

  // Main app
  const renderContent = () => {
    if (selectedEvent) return renderEventDetail();
    if (selectedList && showGrades) return renderGrades();
    if (selectedList) return renderListDetail();
    if (showAddEvent) return renderAddEvent();
    if (showAddTest) return renderAddTest();
    if (selectedOrgEvent) return renderOrgEventDetail();
    if (showCalcResult) return renderCalcResult();
    switch (activeTab) {
      case 'home': return renderHome();
      case 'calendar': return renderCalendar();
      case 'events': return renderOrgEvents();
      case 'info': return renderInfoHub();
      case 'more': return renderMore();
      default: return renderHome();
    }
  };

  const renderHome = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div style={{ background: 'linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)', padding: '28px 20px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, left: -30, width: 120, height: 120, background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 4 }}>יום ראשון | 8 במרץ 2026</p>
            <h1 style={{ color: 'white', fontSize: 26, fontWeight: 900 }}>שלום יוסי 👋</h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, marginTop: 4 }}>תיכון אמי | תל אביב</p>
          </div>
          <div style={{ position: 'relative', cursor: 'pointer' }}>
            <div style={{ width: 42, height: 42, background: 'rgba(255,255,255,0.2)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🔔</div>
            <div style={{ position: 'absolute', top: 2, right: 2, width: 12, height: 12, background: COLORS.danger, borderRadius: '50%', border: '2px solid #2D6A4F' }} />
          </div>
        </div>
      </div>
      <div style={{ padding: '16px 16px 0' }}>
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-header">
            <span className="section-title">היום שלי</span>
            <button className="see-all" onClick={() => { setActiveTab('calendar'); setCalView('day'); }}>לכל היומן ›</button>
          </div>
          {mockData.todayEvents.map(ev => {
            const tc = typeConfig[ev.type] || typeConfig.personal;
            return (
              <div key={ev.id} className="timeline-item" onClick={() => setSelectedEvent(ev)}>
                <span className="timeline-time">{ev.time}</span>
                <div className="timeline-dot" style={{ background: tc.color }} />
                <div style={{ flex: 1 }}>
                  <div className="event-title">{ev.title}</div>
                  {ev.place && <div className="event-sub">📍 {ev.place}</div>}
                </div>
                <span className="tag" style={{ background: tc.bg, color: tc.color }}>{tc.label}</span>
              </div>
            );
          })}
        </div>

        <div className="card" style={{ marginBottom: 14, background: 'linear-gradient(135deg, #EDE9FF, #F3F0FF)', border: `1px solid ${COLORS.purpleLight}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.purple, marginBottom: 6 }}>⏰ האירוע הבא</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.text }}>ישיבת צוות</div>
              <div style={{ fontSize: 13, color: COLORS.textMid, marginTop: 4 }}>10:30 | חדר מורים</div>
              <div style={{ fontSize: 12, color: COLORS.purple, fontWeight: 700, marginTop: 6 }}>בעוד 2:15 שעות</div>
            </div>
            <div style={{ background: COLORS.purple, borderRadius: 12, padding: '8px 14px', cursor: 'pointer' }} onClick={() => setSelectedEvent(mockData.todayEvents[1])}>
              <span style={{ color: 'white', fontSize: 13, fontWeight: 700 }}>פרטים</span>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-header">
            <span className="section-title">אירועי ארגון קרובים</span>
            <button className="see-all" onClick={() => setActiveTab('events')}>הכל ›</button>
          </div>
          {orgEvents.slice(0, 2).map(ev => {
            const tc = typeConfig[ev.type] || typeConfig.org;
            return (
              <div key={ev.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${COLORS.border}`, cursor: 'pointer' }} onClick={() => setSelectedOrgEvent(ev)}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 40, height: 40, background: tc.bg, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{tc.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{ev.title}</div>
                    <div style={{ fontSize: 12, color: COLORS.textLight }}>{ev.date} | {ev.place}</div>
                  </div>
                </div>
                {ev.registered ? <span className="tag" style={{ background: COLORS.primaryPale, color: COLORS.primary }}>✓ נרשמת</span> : <span style={{ fontSize: 13, color: COLORS.primaryLight, fontWeight: 600 }}>פרטים ›</span>}
              </div>
            );
          })}
        </div>

        <div className="card" style={{ marginBottom: 14, background: 'linear-gradient(135deg, #FEF9E7, #FFF3E0)' }}>
          <div className="section-header">
            <span className="section-title">⭐ חופשות קרובות</span>
          </div>
          {mockData.holidays.map((h, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < mockData.holidays.length - 1 ? `1px solid rgba(0,0,0,0.06)` : 'none' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{h.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textLight }}>{h.start}{h.end !== h.start ? ` – ${h.end}` : ''}</div>
              </div>
              <div style={{ background: '#F4A261', color: 'white', borderRadius: 12, padding: '4px 12px', fontSize: 13, fontWeight: 800 }}>עוד {h.daysLeft} ימים</div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-title" style={{ marginBottom: 14 }}>כלים למורה</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[
              { icon: '⚖️', label: 'זכויות', action: () => setActiveTab('info') },
              { icon: '💰', label: 'שכר', action: () => setActiveTab('info') },
              { icon: '📞', label: 'אנשי קשר', action: () => setActiveTab('more') },
            ].map((t, i) => (
              <div key={i} style={{ background: COLORS.surfaceAlt, borderRadius: 14, padding: '14px 8px', textAlign: 'center', cursor: 'pointer' }} onClick={t.action}>
                <div style={{ fontSize: 26, marginBottom: 6 }}>{t.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>{t.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-title" style={{ marginBottom: 14 }}>פעולות מהירות</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '➕', label: 'הוסף אירוע', action: () => setShowAddEvent(true) },
              { icon: '📚', label: 'הוסף שיעור', action: () => setShowAddEvent(true) },
              { icon: '✏️', label: 'הוסף מבחן', action: () => setShowAddTest(true) },
            ].map((a, i) => (
              <button key={i} onClick={a.action} style={{ background: COLORS.surfaceAlt, border: `1.5px dashed ${COLORS.border}`, borderRadius: 14, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', fontFamily: "'Heebo', sans-serif" }}>
                <span style={{ fontSize: 20 }}>{a.icon}</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCalendar = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div style={{ background: 'white', padding: '16px 20px', borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: COLORS.text }}>יומן</h2>
          <button onClick={() => setShowAddEvent(true)} style={{ background: COLORS.primary, color: 'white', border: 'none', borderRadius: 12, padding: '8px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Heebo', sans-serif" }}>+ הוסף</button>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['day','week','month'].map(v => (
            <button key={v} className={`chip ${calView===v?'active':''}`} onClick={() => setCalView(v)}>
              {v==='day'?'יום':v==='week'?'שבוע':'חודש'}
            </button>
          ))}
        </div>
      </div>
      {calView === 'day' && (
        <div style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <button style={{ background: COLORS.surfaceAlt, border: 'none', borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Heebo', sans-serif", color: COLORS.textMid }}>◀ אתמול</button>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.text }}>יום ראשון</div>
              <div style={{ fontSize: 13, color: COLORS.textLight }}>8 במרץ 2026</div>
            </div>
            <button style={{ background: COLORS.surfaceAlt, border: 'none', borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Heebo', sans-serif", color: COLORS.textMid }}>מחר ▶</button>
          </div>
          <div style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            {mockData.todayEvents.map(ev => {
              const tc = typeConfig[ev.type] || typeConfig.personal;
              return (
                <div key={ev.id} className="timeline-item" onClick={() => setSelectedEvent(ev)}>
                  <span className="timeline-time">{ev.time}</span>
                  <div style={{ width: 3, background: tc.color, borderRadius: 2, minHeight: 40 }} />
                  <div style={{ background: tc.bg, borderRadius: 12, padding: '10px 14px', flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: tc.color }}>{tc.icon} {ev.title}</div>
                    {ev.place && <div style={{ fontSize: 12, color: COLORS.textLight, marginTop: 2 }}>📍 {ev.place}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {calView === 'week' && (
        <div style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto' }}>
            {weekDays.map((d,i) => (
              <div key={i} style={{ flex: '0 0 auto', textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: 12, color: COLORS.textLight, marginBottom: 4 }}>{d}</div>
                <div style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: i===0?COLORS.primary:'transparent', color: i===0?'white':COLORS.text, fontWeight: i===0?800:500, fontSize: 15 }}>{weekDates[i]}</div>
              </div>
            ))}
          </div>
          {['יום ראשון','יום שני','יום שלישי'].map((day,di) => (
            <div key={di} style={{ background: 'white', borderRadius: 16, padding: 16, marginBottom: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.textMid, marginBottom: 10 }}>{day}</div>
              {mockData.todayEvents.slice(di, di+2).map(ev => {
                const tc = typeConfig[ev.type]||typeConfig.personal;
                return (
                  <div key={ev.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 0', borderBottom: `1px solid ${COLORS.border}`, cursor: 'pointer' }} onClick={() => setSelectedEvent(ev)}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.textLight, minWidth: 38 }}>{ev.time}</span>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: tc.color }} />
                    <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.text, flex: 1 }}>{ev.title}</span>
                    <span className="tag" style={{ background: tc.bg, color: tc.color, fontSize: 11 }}>{tc.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
      {calView === 'month' && (
        <div style={{ padding: '16px 20px' }}>
          <div style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 8 }}>
              {weekDays.map(d => <div key={d} style={{ textAlign: 'center', fontSize: 12, fontWeight: 700, color: COLORS.textLight, padding: '4px 0' }}>{d}</div>)}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
              {[...Array(31)].map((_,i) => {
                const d = i+1;
                const isToday = d===8;
                const hasEvent = [8,10,15,18,22].includes(d);
                return (
                  <div key={i} style={{ aspectRatio:'1', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', borderRadius:10, background: isToday?COLORS.primary:'transparent', cursor:'pointer' }}>
                    <span style={{ fontSize:14, fontWeight:isToday?800:400, color:isToday?'white':COLORS.text }}>{d}</span>
                    {hasEvent && <div style={{ width:4, height:4, borderRadius:'50%', background:isToday?'rgba(255,255,255,0.7)':COLORS.primaryLight, marginTop:2 }} />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderOrgEvents = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div style={{ background: 'white', padding: '16px 20px 12px', borderBottom: `1px solid ${COLORS.border}` }}>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: COLORS.text, marginBottom: 12 }}>אירועי הארגון</h2>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
          {['הכל','כנסים','סדנאות','רווחה','נופשים'].map(f => (
            <button key={f} className={`chip ${f==='הכל'?'active':''}`} style={{ flexShrink: 0 }}>{f}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: '16px 20px' }}>
        {orgEvents.map(ev => {
          const tc = typeConfig[ev.type]||typeConfig.org;
          return (
            <div key={ev.id} className="card" style={{ marginBottom: 12, cursor: 'pointer' }} onClick={() => setSelectedOrgEvent(ev)}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{ width: 56, height: 56, background: tc.bg, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0 }}>{tc.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.text }}>{ev.title}</div>
                    {ev.registered && <span className="tag" style={{ background: COLORS.primaryPale, color: COLORS.primary }}>✓ נרשמת</span>}
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.textLight, marginTop: 4 }}>📅 {ev.date} | 📍 {ev.place}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    <button style={{ background: ev.registered?COLORS.surfaceAlt:COLORS.primary, color: ev.registered?COLORS.textMid:'white', border: 'none', borderRadius: 10, padding: '8px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Heebo', sans-serif" }}
                      onClick={e => { e.stopPropagation(); setOrgEvents(orgEvents.map(o => o.id===ev.id?{...o,registered:!o.registered}:o)); showToast(ev.registered?'ביטול הרשמה':'נרשמת בהצלחה! 🎉'); }}>
                      {ev.registered?'בטל הרשמה':'הירשם'}
                    </button>
                    <button style={{ background: COLORS.surfaceAlt, color: COLORS.textMid, border: 'none', borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Heebo', sans-serif" }}
                      onClick={e => { e.stopPropagation(); showToast('האירוע נוסף ליומן'); }}>+ יומן</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderInfoHub = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div style={{ background: 'white', padding: '16px 20px 14px', borderBottom: `1px solid ${COLORS.border}` }}>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: COLORS.text }}>מידע למורה</h2>
      </div>
      <div style={{ padding: '16px 20px' }}>
        <div style={{ background: 'white', borderRadius: 14, padding: '12px 16px', display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <span style={{ fontSize: 18 }}>🔍</span>
          <input placeholder="חפש נושא..." style={{ border: 'none', outline: 'none', flex: 1, fontSize: 15, fontFamily: "'Heebo', sans-serif", direction: 'rtl', background: 'transparent', color: COLORS.text }} />
        </div>
        <div className="card" style={{ marginBottom: 14, background: 'linear-gradient(135deg, #D8F3DC, #B7E4C7)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
            <div style={{ width: 52, height: 52, background: 'white', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>💰</div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.text }}>מחשבון שכר</div>
              <div style={{ fontSize: 13, color: COLORS.textMid }}>בדוק מה מגיע לך</div>
            </div>
          </div>
          {[
            { label: 'רפורמה', field: 'reform', opts: ['אופק חדש','עוז לתמורה','ניצן','קדמה'] },
            { label: 'ותק (שנים)', field: 'seniority', opts: ['5','8','10','12','15','20','25'] },
            { label: 'היקף משרה', field: 'scope', opts: ['50%','75%','100%'] },
          ].map(f => (
            <div key={f.field} className="form-group" style={{ marginBottom: 10 }}>
              <label className="form-label">{f.label}</label>
              <select className="select-field" value={salaryForm[f.field]} onChange={e => setSalaryForm(p => ({...p,[f.field]:e.target.value}))}>
                {f.opts.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <button className="btn-primary" onClick={() => setShowCalcResult(true)}>חשב שכר</button>
        </div>
        <div className="section-title" style={{ marginBottom: 12 }}>זכויות המורה</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          {[
            { icon: '💵', label: 'שכר וגמולים', color: COLORS.primary, bg: COLORS.primaryPale },
            { icon: '🏥', label: 'ימי מחלה', color: COLORS.blue, bg: COLORS.blueLight },
            { icon: '🌴', label: 'חופשות', color: '#E76F51', bg: '#FDE8E0' },
            { icon: '⏰', label: 'שעות עבודה', color: COLORS.purple, bg: COLORS.purpleLight },
            { icon: '📈', label: 'פנסיה', color: '#2D6A4F', bg: '#D8F3DC' },
            { icon: '🎓', label: 'השתלמויות', color: '#C78B2A', bg: '#FEF9E7' },
          ].map((cat,i) => (
            <div key={i} style={{ background: cat.bg, borderRadius: 16, padding: '16px 14px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => showToast(`פותח: ${cat.label}`)}>
              <span style={{ fontSize: 24 }}>{cat.icon}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: cat.color }}>{cat.label}</span>
            </div>
          ))}
        </div>
        <div className="section-title" style={{ marginBottom: 12 }}>נושאים נפוצים</div>
        {['זכאות לימי מחלה','חישוב גמול השתלמות','היקף משרה ושכר','תנאי פרישה'].map((t,i) => (
          <div key={i} style={{ background: 'white', borderRadius: 14, padding: '14px 16px', marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }} onClick={() => showToast(`פותח: ${t}`)}>
            <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.text }}>{t}</span>
            <span style={{ color: COLORS.textLight }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMore = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div style={{ background: 'white', padding: '16px 20px', borderBottom: `1px solid ${COLORS.border}` }}>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: COLORS.text }}>עוד</h2>
      </div>
      <div style={{ padding: '16px 20px' }}>
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-header">
            <span className="section-title">הודעות</span>
            <span style={{ background: COLORS.danger, color: 'white', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800 }}>{messages.filter(m=>!m.read).length}</span>
          </div>
          {messages.map(m => (
            <div key={m.id} style={{ padding: '12px 0', borderBottom: `1px solid ${COLORS.border}`, cursor: 'pointer' }} onClick={() => setMessages(messages.map(msg => msg.id===m.id?{...msg,read:true}:msg))}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {!m.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.primary, flexShrink: 0 }} />}
                  <span style={{ fontSize: 14, fontWeight: m.read?600:800, color: COLORS.text }}>{m.title}</span>
                  {m.urgent && <span className="tag" style={{ background: '#FFE5E7', color: COLORS.danger, fontSize: 11 }}>דחוף</span>}
                </div>
                <span style={{ fontSize: 12, color: COLORS.textLight }}>{m.date}</span>
              </div>
              <p style={{ fontSize: 13, color: COLORS.textLight, lineHeight: 1.5 }}>{m.body}</p>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-header">
            <span className="section-title">רשימות תלמידים</span>
          </div>
          {mockData.studentLists.map(l => (
            <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${COLORS.border}`, cursor: 'pointer' }} onClick={() => setSelectedList(l)}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{l.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textLight }}>{l.count} תלמידים | {l.subject}</div>
              </div>
              <span style={{ fontSize: 13, color: COLORS.primaryLight, fontWeight: 600 }}>צפייה ›</span>
            </div>
          ))}
          <button style={{ background: COLORS.surfaceAlt, border: `1.5px dashed ${COLORS.border}`, borderRadius: 12, padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer', fontFamily: "'Heebo', sans-serif", marginTop: 10, width: '100%' }} onClick={() => showToast('יצירת רשימה חדשה')}>
            <span style={{ fontSize: 18 }}>➕</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.textMid }}>צור רשימה חדשה</span>
          </button>
        </div>
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-title" style={{ marginBottom: 14 }}>חופשות קרובות</div>
          {mockData.holidays.map((h,i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i<mockData.holidays.length-1?`1px solid ${COLORS.border}`:'none' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>{h.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textLight, marginTop: 2 }}>{h.start}{h.end!==h.start?` – ${h.end}`:''}</div>
              </div>
              <div style={{ background: COLORS.accentLight, color: COLORS.accent, borderRadius: 12, padding: '6px 14px', fontSize: 13, fontWeight: 800 }}>עוד {h.daysLeft} ימים</div>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-title" style={{ marginBottom: 14 }}>אנשי קשר</div>
          {mockData.contacts.filter(c=>c.cat==='org').map(c => (
            <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, background: COLORS.primaryPale, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👤</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textLight }}>{c.role}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ background: COLORS.primaryPale, color: COLORS.primary, border: 'none', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }} onClick={() => showToast(`מחייג ל${c.name}`)}>📞</button>
                <button style={{ background: COLORS.blueLight, color: COLORS.blue, border: 'none', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }} onClick={() => showToast(`שולח מייל ל${c.name}`)}>✉️</button>
              </div>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-title" style={{ marginBottom: 14 }}>הגדרות</div>
          {['פרופיל אישי','הגדרות התראות','סנכרון יומן חיצוני','שאלות נפוצות','פנייה לתמיכה'].map((s,i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: i<4?`1px solid ${COLORS.border}`:'none', cursor: 'pointer' }} onClick={() => showToast(s)}>
              <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.text }}>{s}</span>
              <span style={{ color: COLORS.textLight, fontSize: 18 }}>›</span>
            </div>
          ))}
          <button style={{ background: '#FFE5E7', color: COLORS.danger, border: 'none', borderRadius: 12, padding: 12, fontFamily: "'Heebo', sans-serif", fontWeight: 700, fontSize: 14, cursor: 'pointer', width: '100%', marginTop: 12 }} onClick={() => goTo('login_id')}>יציאה מהמערכת</button>
        </div>
      </div>
    </div>
  );

  const renderEventDetail = () => {
    const ev = selectedEvent;
    const tc = typeConfig[ev.type]||typeConfig.personal;
    return (
      <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
        <div className="page-header">
          <button className="back-btn" onClick={() => setSelectedEvent(null)}>←</button>
          <span className="page-title">פרטי אירוע</span>
        </div>
        <div style={{ padding: '20px' }}>
          <div style={{ background: tc.bg, borderRadius: 20, padding: 20, marginBottom: 16, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>{tc.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: tc.color }}>{ev.title}</div>
            <span className="tag" style={{ background: 'white', color: tc.color, marginTop: 8 }}>{tc.label}</span>
          </div>
          {[
            { icon: '📅', label: 'תאריך', val: 'יום ראשון, 8 במרץ 2026' },
            { icon: '⏰', label: 'שעה', val: `${ev.time}${ev.duration?` – ${ev.duration} דקות`:''}` },
            ev.place && { icon: '📍', label: 'מקום', val: ev.place },
          ].filter(Boolean).map((item,i) => (
            <div key={i} style={{ background: 'white', borderRadius: 14, padding: '14px 16px', marginBottom: 10, display: 'flex', gap: 12, alignItems: 'center', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: 22 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 12, color: COLORS.textLight, fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>{item.val}</div>
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <button className="btn-primary" style={{ flex: 1 }} onClick={() => { showToast('תזכורת הוגדרה'); setSelectedEvent(null); }}>הוסף תזכורת</button>
            <button style={{ background: '#FFE5E7', color: COLORS.danger, border: 'none', borderRadius: 14, padding: '14px 20px', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Heebo', sans-serif" }} onClick={() => { showToast('האירוע נמחק'); setSelectedEvent(null); }}>מחק</button>
          </div>
        </div>
      </div>
    );
  };

  const renderOrgEventDetail = () => {
    const ev = selectedOrgEvent;
    const tc = typeConfig[ev.type]||typeConfig.org;
    return (
      <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
        <div className="page-header">
          <button className="back-btn" onClick={() => setSelectedOrgEvent(null)}>←</button>
          <span className="page-title">פרטי אירוע</span>
        </div>
        <div style={{ height: 160, background: `linear-gradient(135deg, ${tc.color}33, ${tc.bg})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72 }}>{tc.icon}</div>
        <div style={{ padding: '20px' }}>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: COLORS.text, marginBottom: 8 }}>{ev.title}</h2>
          <span className="tag" style={{ background: tc.bg, color: tc.color, marginBottom: 16, display: 'inline-block' }}>{tc.label}</span>
          {[{ icon:'📅',val:`${ev.date} | 17:00`},{icon:'📍',val:ev.place},{icon:'👥',val:'פתוח לכלל המורים'}].map((item,i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', color: COLORS.textMid, fontSize: 14 }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span style={{ fontWeight: 600 }}>{item.val}</span>
            </div>
          ))}
          <p style={{ fontSize: 14, color: COLORS.textMid, lineHeight: 1.7, margin: '16px 0', background: COLORS.surfaceAlt, borderRadius: 14, padding: 14 }}>אירוע מקצועי ומעשיר בנושא {ev.title} עם מיטב המומחים בתחום.</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-primary" style={{ flex: 2 }} onClick={() => { setOrgEvents(orgEvents.map(o => o.id===ev.id?{...o,registered:true}:o)); showToast('נרשמת בהצלחה! 🎉'); setSelectedOrgEvent(null); }}>הירשם לאירוע</button>
            <button className="btn-secondary" style={{ flex: 1 }} onClick={() => { showToast('האירוע נוסף ליומן'); setSelectedOrgEvent(null); }}>+ יומן</button>
          </div>
        </div>
      </div>
    );
  };

  const renderAddEvent = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => setShowAddEvent(false)}>←</button>
        <span className="page-title">הוסף אירוע</span>
      </div>
      <div style={{ padding: '20px' }}>
        {[
          { label: 'כותרת', placeholder: 'שם האירוע', type: 'text' },
          { label: 'סוג', type: 'select', opts: ['אישי','שיעור','מבחן','פגישה','תזכורת'] },
          { label: 'תאריך', type: 'date' },
          { label: 'שעת התחלה', type: 'time' },
          { label: 'שעת סיום', type: 'time' },
          { label: 'מקום', placeholder: 'כיתה / חדר', type: 'text' },
        ].map((f,i) => (
          <div key={i} className="form-group">
            <label className="form-label">{f.label}</label>
            {f.type==='select'
              ? <select className="select-field"><option>בחר...</option>{f.opts?.map(o=><option key={o}>{o}</option>)}</select>
              : <input className="input-field" type={f.type} placeholder={f.placeholder||''} defaultValue={f.type==='date'?'2026-03-08':f.type==='time'?'10:00':''} />}
          </div>
        ))}
        <div className="form-group">
          <label className="form-label">תזכורת</label>
          <select className="select-field"><option>חצי שעה לפני</option><option>שעה לפני</option><option>יום לפני</option></select>
        </div>
        <button className="btn-primary" onClick={() => { setShowAddEvent(false); showToast('האירוע נשמר! 🎉'); }}>שמור אירוע</button>
      </div>
    </div>
  );

  const renderAddTest = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => setShowAddTest(false)}>←</button>
        <span className="page-title">יצירת מבחן</span>
      </div>
      <div style={{ padding: '20px' }}>
        {[
          { label: 'שם המבחן', placeholder: 'מבחן מחצית א...', type: 'text' },
          { label: 'מקצוע', type: 'select', opts: ['אנגלית','היסטוריה','מתמטיקה','ספרות'] },
          { label: 'תאריך', type: 'date' },
          { label: 'שעה', type: 'time' },
          { label: 'רשימת תלמידים', type: 'select', opts: mockData.studentLists.map(l=>l.name) },
          { label: 'נושא', placeholder: 'נושא המבחן...', type: 'text' },
        ].map((f,i) => (
          <div key={i} className="form-group">
            <label className="form-label">{f.label}</label>
            {f.type==='select'
              ? <select className="select-field"><option>בחר...</option>{f.opts?.map(o=><option key={o}>{o}</option>)}</select>
              : <input className="input-field" type={f.type} placeholder={f.placeholder||''} defaultValue={f.type==='date'?'2026-03-12':f.type==='time'?'13:30':''} />}
          </div>
        ))}
        <button className="btn-primary" onClick={() => { setShowAddTest(false); showToast('המבחן נשמר! ✏️'); }}>שמור מבחן</button>
      </div>
    </div>
  );

  const renderListDetail = () => {
    const list = selectedList;
    return (
      <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
        <div className="page-header">
          <button className="back-btn" onClick={() => setSelectedList(null)}>←</button>
          <span className="page-title">{list.name}</span>
          <button style={{ background: COLORS.primaryPale, color: COLORS.primary, border: 'none', borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Heebo', sans-serif", marginRight: 'auto' }} onClick={() => setShowGrades(true)}>ציונים</button>
        </div>
        <div style={{ padding: '16px 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 14 }}>
            {[{label:'תלמידים',val:list.count,icon:'👥'},{label:'מקצוע',val:list.subject,icon:'📚'},{label:'שכבה',val:list.grade,icon:'🏫'}].map((s,i) => (
              <div key={i} style={{ background: 'white', borderRadius: 14, padding: '12px 8px', textAlign: 'center', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.text }}>{s.val}</div>
                <div style={{ fontSize: 11, color: COLORS.textLight }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginBottom: 14 }}>
            {mockData.students.map((s,i) => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i<mockData.students.length-1?`1px solid ${COLORS.border}`:'none' }}>
                <div style={{ width: 36, height: 36, background: COLORS.primaryPale, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: COLORS.primary }}>{s.name[0]}</div>
                <div style={{ flex: 1, fontSize: 14, fontWeight: 700, color: COLORS.text }}>{s.name}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-primary" style={{ flex: 1 }} onClick={() => showToast('תלמיד נוסף!')}>+ הוסף תלמיד</button>
            <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowAddTest(true)}>צור מבחן</button>
          </div>
        </div>
      </div>
    );
  };

  const renderGrades = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => setShowGrades(false)}>←</button>
        <span className="page-title">הזנת ציונים</span>
      </div>
      <div style={{ padding: '16px 20px' }}>
        <div style={{ background: COLORS.primaryPale, borderRadius: 16, padding: '12px 16px', marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.primary }}>מבחן מחצית | {selectedList?.name}</div>
          <div style={{ fontSize: 14, color: COLORS.textMid }}>12.3.2026</div>
        </div>
        <div style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          {grades.map((s,i) => (
            <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8, alignItems: 'center', padding: '8px 0', borderBottom: `1px solid ${COLORS.border}` }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{s.name}</div>
                {s.note && <div style={{ fontSize: 11, color: COLORS.textLight }}>{s.note}</div>}
              </div>
              <input type="number" min="0" max="100" value={s.score}
                onChange={e => setGrades(grades.map((g,gi) => gi===i?{...g,score:e.target.value}:g))}
                style={{ width: 64, textAlign: 'center', padding: '8px', border: `2px solid ${s.score>=90?COLORS.primaryLight:s.score>=70?COLORS.border:COLORS.danger}`, borderRadius: 10, fontFamily: "'Heebo',sans-serif", fontWeight: 800, fontSize: 16, color: COLORS.text, outline: 'none', background: s.score>=90?COLORS.primaryPale:s.score>=70?'white':'#FFE5E7' }} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, background: 'white', borderRadius: 16, padding: '14px 16px', boxShadow: '0 1px 6px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 14, color: COLORS.textMid }}>ממוצע כיתה</span>
          <span style={{ fontSize: 18, fontWeight: 900, color: COLORS.primary }}>{Math.round(grades.reduce((a,s)=>a+Number(s.score),0)/grades.length)}</span>
        </div>
        <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => { setShowGrades(false); showToast('הציונים נשמרו בהצלחה ✅'); }}>שמור ציונים</button>
      </div>
    </div>
  );

  const renderCalcResult = () => (
    <div className="fade-in" style={{ overflowY: 'auto', height: 'calc(100% - 68px)', paddingBottom: 20 }}>
      <div className="page-header">
        <button className="back-btn" onClick={() => setShowCalcResult(false)}>←</button>
        <span className="page-title">תוצאת חישוב שכר</span>
      </div>
      <div style={{ padding: '20px' }}>
        <div style={{ background: 'linear-gradient(135deg, #2D6A4F, #52B788)', borderRadius: 24, padding: 28, textAlign: 'center', marginBottom: 20, color: 'white' }}>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, opacity: 0.85 }}>שכר משוער לחודש</div>
          <div style={{ fontSize: 52, fontWeight: 900, marginBottom: 4 }}>₪14,850</div>
          <div style={{ fontSize: 13, opacity: 0.75 }}>{salaryForm.reform} | ותק {salaryForm.seniority} שנים | {salaryForm.scope}</div>
        </div>
        <div className="card" style={{ marginBottom: 14 }}>
          <div className="section-title" style={{ marginBottom: 14 }}>פירוט</div>
          {[{label:'שכר בסיס',val:'₪12,900'},{label:'תוספת ותק',val:'₪1,200'},{label:'תוספות נוספות',val:'₪750'}].map((item,i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: i<2?`1px solid ${COLORS.border}`:'none' }}>
              <span style={{ fontSize: 14, color: COLORS.textMid }}>{item.label}</span>
              <span style={{ fontSize: 14, fontWeight: 800, color: COLORS.text }}>{item.val}</span>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginBottom: 14, background: COLORS.accentLight }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: COLORS.accent, marginBottom: 10 }}>💡 מה כדאי לבדוק?</div>
          {['גמולי השתלמות שלא נרשמו','תפקיד נוסף שמגיע לך','הסכמי שכר מיוחדים לסניף'].map((t,i) => (
            <div key={i} style={{ fontSize: 13, color: COLORS.text, padding: '4px 0' }}>• {t}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-primary" style={{ flex: 1 }} onClick={() => showToast('התוצאה נשמרה')}>שמור</button>
          <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowCalcResult(false)}>חשב שוב</button>
        </div>
      </div>
    </div>
  );

  const navItems = [
    { id: 'home', icon: '🏠', label: 'בית' },
    { id: 'calendar', icon: '📅', label: 'יומן' },
    { id: 'events', icon: '🎤', label: 'אירועים', badge: orgEvents.filter(e=>!e.registered).length },
    { id: 'info', icon: '📖', label: 'מידע' },
    { id: 'more', icon: '☰', label: 'עוד', badge: messages.filter(m=>!m.read).length },
  ];

  return (
    <div style={{ maxWidth: 390, margin: '0 auto', height: '100vh', background: COLORS.bg, position: 'relative', fontFamily: "'Heebo', sans-serif", direction: 'rtl', boxShadow: '0 0 60px rgba(0,0,0,0.12)', overflow: 'hidden' }}>
      <style>{css}</style>
      {renderContent()}
      {!selectedEvent && !selectedList && !showAddEvent && !showAddTest && !selectedOrgEvent && !showCalcResult && (
        <div className="bottom-nav">
          {navItems.map(item => (
            <div key={item.id} className={`nav-item ${activeTab===item.id?'active':''}`} onClick={() => setActiveTab(item.id)}>
              <div style={{ position: 'relative' }}>
                <span className="nav-icon">{item.icon}</span>
                {item.badge > 0 && <span style={{ position: 'absolute', top: -4, right: -6, background: COLORS.danger, color: 'white', borderRadius: '50%', width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800 }}>{item.badge}</span>}
              </div>
              <span className="nav-label" style={{ color: activeTab===item.id?COLORS.primary:COLORS.textLight }}>{item.label}</span>
              {activeTab===item.id && <div style={{ width: 4, height: 4, borderRadius: '50%', background: COLORS.primary, marginTop: 2 }} />}
            </div>
          ))}
        </div>
      )}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}