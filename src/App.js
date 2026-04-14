import { useState, useRef } from "react";
import { BookOpen, Users, Bell, PenLine, Wrench, Drama, CalendarDays, Calendar, Megaphone, Menu, Scale, Calculator, GraduationCap, Phone, Clock, MapPin, Star, MessageCircle, ThumbsUp, AlertCircle, Lightbulb, Building2, Mail, Check, Flag } from "lucide-react";

const C = {
  blue:'#1565A8',blueDark:'#0d4f8a',blueLight:'#e3eef8',
  orange:'#E8840A',orangeLight:'#fef3e2',
  green:'#5A9E2F',greenLight:'#edf6e3',
  text:'#1a2a3a',textMid:'#4a6b8a',textLight:'#8aa4be',
  border:'#e0e8f0',bg:'#f5f7fa',white:'white',
  red:'#d93025',redLight:'#fdecea',
  purple:'#6b4fcf',purpleLight:'#eeebfb',
  fb:'#1877F2',fbLight:'#e7f0fd',
  ig:'#C13584',igLight:'#fce8f5',
};

const APP_TAGLINE = 'שותפים איתך לדרך';

function nameHTML(size, whiteMode) {
  const nameColor = whiteMode ? 'white' : C.blue;
  const scaledSize = Math.round(size * 1.4);
  const plusSize = Math.round(scaledSize * 1.2);
  const topOffset = Math.round(scaledSize * 0.06);
  size = scaledSize;
  return `<span style="display:inline-flex;align-items:center;white-space:nowrap;line-height:1;">
    <span style="font-size:${size}px;font-weight:900;color:${nameColor};line-height:1;font-family:'Ploni','Assistant',sans-serif;">יומן המורה</span>
    <span style="font-size:${plusSize}px;font-weight:900;color:#E8840A;line-height:1;position:relative;top:${topOffset}px;font-family:'Ploni','Assistant',sans-serif;">+</span>
  </span>`;
}

const logoSVG = `<svg width="32" height="28" viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg">
  <path d="M25 8 L8 40 L25 72" stroke="#00AEEF" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M52 8 L35 40 L52 72" stroke="#F7941D" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M79 8 L62 40 L79 72" stroke="#8DC63F" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`;

const messagesData = [
  { id:1, source:'org', title:'פתיחת הרשמה — יום עיון ארצי', body:'ההרשמה ליום העיון הארצי נפתחת ב-15.3. מוגבל ל-200 משתתפים!', date:'08.03', time:'09:15', read:false, urgent:true },
  { id:2, source:'org', title:'שינוי מיקום — סדנת הערכה', body:'מיקום הסדנה השתנה לאוניברסיטת ת״א, בניין גילמן.', date:'07.03', time:'14:30', read:false, urgent:true },
  { id:3, source:'facebook', title:'ארגון המורים העל יסודיים', body:'📢 חברות וחברים יקרים,\nארגון המורים זכה בעתירה לבג״ץ: עתירת האוצר לבג״ץ בדרישה לאפשר לו לנכות שכר של מורי התיכונים, שנקטו בעיצומים בשנת 2024 – נדחתה והמדינה לא תוכל לנכות משכר המורים בגין העיצומים שנקטו.\n\n⚖️ שופטי בית המשפט העליון, הנשיא יצחק עמית והשופטים יחיאל כשר ורות רונן, דחו על הסף את ערעור המדינה.\n\n📝 ארגון המורים פנה לבית הדין הארצי לעבודה, אשר קיבל את מלוא טענותיו וביטל את ההוראה לנכות משכר המורים. אתמול דחה בג״ץ את העתירה על הסף והטיל על המדינה לשלם 10,000 ש״ח כהוצאות משפט.\n\n🤝 תודה לעורכי הדין: סיגל פעיל, זוהר גיפס וטל איסק.\n\nהאמת יצאה לאור. העיצומים שלנו היו צודקים.\nנמשיך להיאבק למען זכויות המורים ותנאי שכרם.\n\nשלכם,\nיו״ר ארגון המורים רן ארז', date:'10.02', time:'12:00', read:false, likes:1240, comments:187, imgSrc:'/posts/fb1.jpg' },
  { id:7, source:'facebook', title:'ארגון המורים העל יסודיים', body:'🎙️ יו״ר ארגון המורים, רן ארז, התראיין לתוכנית "בחצי היום" ברשת ב׳, והתייחס לכוונת שרי האוצר והחינוך לפגוע בחופשת הקיץ של המורים.\n\nכותרות הדברים:\n✱ משרד האוצר מנהל את משרד החינוך\n✱ יחידת העבודה של המורים היא שנת לימודים — שכר שנתי המחולק ל-12 חודשים\n✱ סמוטריץ׳ רוצה להכניס יד לכיס המורים ולגזול את שכרם\n✱ עבדנו באינטנסיביות להכין תלמידים לבגרויות — העבודה נמדדת בבחינות\n✱ באמצעות הלמידה המקוונת יצרנו מסגרת חינוכית, לא שלחנו תלמידים לרחובות\n✱ חברי הכנסת בפגרה לא מנוכה להם שכר — למה מנכים למורים?\n✱ תרמנו את חלקנו במלחמה. מאף סקטור אחר לא דורשים לעבוד בחופשות\n\n▶️ האזינו לראיון המלא', date:'25.03', time:'14:00', read:true, likes:874, comments:213, imgSrc:'/posts/fb2.png' },
  { id:4, source:'instagram', title:'irgun_hamorim@', body:'חברות וחברים יקרים,\nבשל המצב הבטחוני, מבוטלים כל הנופשונים, האירועים והמופעים שהוזמנו באמצעות ארגון המורים עד ליום שבת 28.3.26.\nיום המשפחה בסופרלנד לא יתקיים.\n\n📌 הכספים יוחזרו למזמינים בהקדם.', date:'24.03', time:'11:00', read:false, likes:183, comments:42, imgSrc:'/posts/ig1.png' },
  { id:6, source:'instagram', title:'irgun_hamorim@', body:'חברות וחברים יקרים,\nאנחנו עוברים ימים קשים מאוד כמו כל עם ישראל.\nמתח המלחמה, האזעקות, השינה הטרופה ובנוסף עבודה מתמשכת יום יום, עם תלמידינו בלימוד מרחוק.\n\n📄 הציבור הרחב, פוליטיקאים ואנשי תקשורת לא מודעים לעבודה הקשה או שמתעלמים ממנה במכוון.\nכל שקל שאנו מקבלים כמשכורת, הנו פחות בהרבה מערך העבודה הנוספת החשובה שנעשית על ידינו באמצעים הדיגיטליים בחינוך העל יסודי.\n\n📌 לא ניתן יד לפגיעה בתנאי העבודה של המורים והמורות.\n\nבברכת ימים שקטים ובשורות טובות,\nיו״ר ארגון המורים רן ארז', date:'23.03', time:'09:30', read:true, likes:856, comments:123, imgSrc:'/posts/ig2.png' },
  { id:5, source:'org', title:'לוח חופשות תשפ״ו — עדכון', body:'פורסם לוח החופשות המעודכן לשנת הלימודים תשפ״ו.', date:'01.03', time:'11:00', read:true, urgent:false },
];

const todayItems = [
  { id:1, time:'08:00', end:'08:45', title:'היסטוריה — י״א5', place:'כיתה 208', type:'lesson' },
  { id:2, time:'09:00', end:'09:45', title:'היסטוריה — י״ב3', place:'כיתה 115', type:'lesson' },
  { id:3, time:'10:00', end:'11:00', title:'ישיבת רכזים', place:'חדר המורים', type:'meeting' },
  { id:4, time:'12:00', end:'12:00', title:'תזכורת: להגיש ציונים', place:'', type:'reminder' },
  { id:5, time:'13:00', end:'14:30', title:'מבחן — ט״ז1', place:'כיתה 302', type:'test' },
];

const orgEventsData = [
  { id:1, title:'יום עיון ארצי', date:'18.3', place:'תל אביב', type:'conference', reg:false },
  { id:2, title:'סדנת הערכה חלופית', date:'22.3', place:'ירושלים', type:'workshop', reg:true },
  { id:3, title:'נשף חנוכה', date:'24.12', place:'אולם אווניו, קריית שדה התעופה', type:'vacation', reg:false },
];

const holidays = [
  { title:'פורים', start:'13.3', end:'14.3', days:5 },
  { title:'ערב פסח', start:'12.4', end:'12.4', days:35 },
  { title:'חופשת פסח', start:'13.4', end:'20.4', days:36 },
  { title:'ל״ג בעומר', start:'16.5', end:'16.5', days:60 },
  { title:'שבועות', start:'2.6', end:'3.6', days:77 },
  { title:'ראש השנה', start:'22.9', end:'24.9', days:189 },
  { title:'יום כיפור', start:'1.10', end:'1.10', days:198 },
  { title:'סוכות', start:'6.10', end:'13.10', days:203 },
];

const trainingsData = [
  { id:1, title:'הוראה בעידן הבינה המלאכותית', org:'מכון מופ״ת', date:'25.3', hours:8, place:'אונ׳ תל אביב', registered:false, cat:'טכנולוגיה' },
  { id:2, title:'הערכה חלופית בכיתה', org:'ארגון המורים', date:'5.4', hours:6, place:'מרכז פדגוגי ירושלים', registered:true, cat:'פדגוגיה' },
  { id:3, title:'ניהול כיתה מאתגרת', org:'האוניברסיטה העברית', date:'28.4', hours:12, place:'הר הצופים', registered:false, cat:'ניהול כיתה' },
  { id:4, title:'פגישה עם מזכיר הסניף', org:'ארגון המורים — סניף ירושלים', date:'10.4', hours:2, place:'ירושלים', registered:false, cat:'ארגוני' },
  { id:5, title:'כינוס ועדים', org:'ארגון המורים העל יסודיים', date:'15.5', hours:4, place:'אולם אווניו, קריית שדה התעופה', registered:false, cat:'ארגוני' },
];

const contactsData = [
  { id:1, name:'רונית לוי', role:'רכזת סניף תל אביב', phone:'03-7654321', cat:'org', initial:'ר' },
  { id:2, name:'אורי כהן', role:'מוקד תמיכה', phone:'*3456', cat:'org', initial:'א' },
  { id:3, name:'מיכל דוד', role:'מחלקת השתלמויות', phone:'03-5554321', cat:'org', initial:'מ' },
  { id:4, name:'מירב שמעוני', role:'מפקחת אזורית', phone:'04-9876543', cat:'edu', initial:'מ' },
  { id:5, name:'משה ישראלי', role:'פקיד שכר', phone:'02-3456789', cat:'edu', initial:'מ' },
];

const weekItems = [
  { day:'ראשון', date:'17.3', today:true, items:[
    { id:1, time:'08:00', end:'08:45', title:'היסטוריה — י״א5', place:'כיתה 208', type:'lesson' },
    { id:2, time:'09:00', end:'09:45', title:'היסטוריה — י״ב3', place:'כיתה 115', type:'lesson' },
    { id:3, time:'10:00', end:'11:00', title:'ישיבת רכזים', place:'חדר המורים', type:'meeting' },
    { id:4, time:'12:00', end:'12:00', title:'תזכורת: להגיש ציונים', place:'', type:'reminder' },
    { id:5, time:'13:00', end:'14:30', title:'מבחן — ט״ז1', place:'כיתה 302', type:'test' },
  ]},
  { day:'שני', date:'18.3', today:false, items:[
    { id:6, time:'08:00', end:'08:45', title:'היסטוריה — י׳2', place:'כיתה 105', type:'lesson' },
    { id:7, time:'10:00', end:'11:00', title:'יום עיון ארצי', place:'תל אביב', type:'conference' },
  ]},
  { day:'שלישי', date:'19.3', today:false, items:[
    { id:8, time:'08:00', end:'08:45', title:'היסטוריה — י״ב1', place:'כיתה 210', type:'lesson' },
    { id:9, time:'09:00', end:'09:45', title:'היסטוריה — י״א3', place:'כיתה 115', type:'lesson' },
  ]},
  { day:'רביעי', date:'20.3', today:false, items:[
    { id:10, time:'09:00', end:'10:30', title:'ישיבת מורים', place:'אולם ישיבות', type:'meeting' },
    { id:11, time:'12:00', end:'12:00', title:'תזכורת: בדיקת מחברות', place:'', type:'reminder' },
  ]},
  { day:'חמישי', date:'21.3', today:false, items:[
    { id:12, time:'08:00', end:'08:45', title:'היסטוריה — י׳4', place:'כיתה 108', type:'lesson' },
    { id:13, time:'11:00', end:'12:30', title:'מבחן — י״א5', place:'כיתה 208', type:'test' },
  ]},
  { day:'שישי', date:'22.3', today:false, items:[] },
];

const typeStyle = {
  lesson:    {color:C.blue,   bg:C.blueLight,   label:'שיעור',   Icon:BookOpen},
  meeting:   {color:C.purple, bg:C.purpleLight,  label:'פגישה',   Icon:Users},
  reminder:  {color:C.orange, bg:C.orangeLight,  label:'תזכורת',  Icon:Bell},
  test:      {color:C.red,    bg:C.redLight,     label:'מבחן',    Icon:PenLine},
  conference:{color:C.blue,   bg:C.blueLight,    label:'כנס',     Icon:Flag},
  workshop:  {color:C.blue,   bg:C.blueLight,    label:'סדנה',    Icon:Wrench},
  vacation:  {color:C.orange, bg:C.orangeLight,  label:'נשף',     Icon:Drama},
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;500;600;700;800;900&display=swap');
  @font-face { font-family:'Ploni'; src:url('/ploni-ultrabold-aaa.otf') format('opentype'); font-weight:800; font-style:normal; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:'Assistant',sans-serif; direction:rtl; background:${C.bg}; }
  .fade { animation:fadeIn 0.25s ease; }
  @keyframes fadeIn { from{opacity:0;transform:translateY(5px)} to{opacity:1;transform:translateY(0)} }
  .btn-main { background:${C.blue};color:white;border:none;border-radius:12px;padding:14px 20px;font-size:16px;font-weight:700;font-family:'Assistant',sans-serif;cursor:pointer;width:100%;transition:all 0.2s; }
  .btn-main:hover { background:${C.blueDark}; }
  .inp { width:100%;padding:13px 15px;border:1.5px solid #cdd8e8;border-radius:12px;font-size:15px;font-family:'Assistant',sans-serif;direction:rtl;background:white;color:${C.text};outline:none;box-sizing:border-box; }
  .inp:focus { border-color:${C.blue}; }
  .card { background:white;border-radius:16px;padding:15px;border:1px solid ${C.border};margin-bottom:10px; }
  .tag { display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700; }
  .chip { padding:6px 13px;border-radius:20px;font-size:12px;font-weight:700;border:1.5px solid #cdd8e8;background:white;cursor:pointer;font-family:'Assistant',sans-serif;color:${C.textMid};white-space:nowrap; }
  .chip.active { background:${C.blueLight};border-color:${C.blue};color:${C.blue}; }
  .page-hdr { background:white;padding:13px 17px;border-bottom:1px solid ${C.border};display:flex;align-items:center;gap:10px; }
  .page-hdr span { font-family:'Ploni','Assistant',sans-serif; font-size:21px !important; }
  .back-btn { background:#f0f4f8;border:none;border-radius:9px;width:33px;height:33px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:15px;flex-shrink:0; }
  .sel { width:100%;padding:12px 15px;border:1.5px solid #cdd8e8;border-radius:12px;font-size:14px;font-family:'Assistant',sans-serif;direction:rtl;background:white;color:${C.text};outline:none;box-sizing:border-box; }
  .form-lbl { font-size:12px;font-weight:700;color:#5a7a9a;margin-bottom:6px;display:block; }
  .toast { position:fixed;bottom:82px;left:50%;transform:translateX(-50%);background:${C.text};color:white;padding:10px 20px;border-radius:11px;font-size:13px;font-weight:600;z-index:300;font-family:'Assistant',sans-serif;white-space:nowrap;animation:fadeIn 0.3s ease; }
  .sms-box { width:56px;height:56px;text-align:center;font-size:24px;font-weight:800;border:2px solid #cdd8e8;border-radius:13px;font-family:'Assistant',sans-serif;color:${C.text};outline:none;background:white; }
  .sms-box:focus { border-color:${C.blue}; }
  .bottom-nav { position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:420px;background:white;border-top:1.5px solid ${C.border};display:flex;padding:7px 0 13px;z-index:100; }
  .nav-it { flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:3px; }
  .nav-ico { font-size:19px;line-height:1; }
  .nav-lbl { font-size:10px;font-weight:700; }
  .scr { overflow-y:auto;height:calc(100vh - 68px);padding-bottom:20px; }
  .app-shell { max-width:420px;margin:0 auto;min-height:100vh;background:${C.bg};position:relative;box-shadow:0 0 60px rgba(0,0,0,0.12);overflow:hidden; }
  .main-content { flex:1;min-width:0;overflow:hidden;position:relative; }
  .side-nav { display:none; }
  .side-nav-logo { padding:16px 14px 14px;border-bottom:1px solid ${C.border};margin-bottom:8px; }
  .side-nav-icon { font-size:17px;flex-shrink:0; }
  .side-nav-item { display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;font-family:'Assistant',sans-serif;border:none;background:none;width:100%;font-size:13px;font-weight:700;color:${C.textMid};text-align:right;direction:rtl;transition:background 0.15s; }
  .side-nav-item:hover { background:${C.bg}; }
  .side-nav-item.active { background:${C.blueLight};color:${C.blue};border-left:3px solid ${C.blue}; }
  @media (min-width:768px) {
    .app-shell { max-width:100%;overflow:visible;display:flex;flex-direction:row;border-radius:0;box-shadow:none;margin:0;min-height:100vh; }
    .bottom-nav { display:none !important; }
    .side-nav { display:flex;flex-direction:column;width:240px;background:white;border-left:1.5px solid ${C.border};flex-shrink:0;border-radius:0;min-height:100vh; }
    .side-nav-logo { padding:24px 20px 20px; }
    .side-nav-item { font-size:16px;padding:15px 22px;gap:13px; }
    .side-nav-icon svg { width:22px;height:22px; }
    .main-content { border-radius:0; zoom:1.25; }
    .scr { height:100vh; }
  }
`;

export default function App() {
  const [screen, setScreen] = useState('login');
  const [tab, setTab] = useState('day');
  const [calView, setCalView] = useState('day');
// eslint-disable-next-line no-unused-vars
const [selectedDay] = useState('א׳');
  const [idInput, setIdInput] = useState('');
  const [smsCode, setSmsCode] = useState(['','','','']);
  const [messages, setMessages] = useState(messagesData);
  const [msgFilter, setMsgFilter] = useState('all');
  const [orgEvents, setOrgEvents] = useState(orgEventsData);
  const [trainings, setTrainings] = useState(trainingsData);
  const [grades, setGrades] = useState([
    {id:1,name:'נועה לוי',score:95,note:''},
    {id:2,name:'אורי כהן',score:88,note:''},
    {id:3,name:'יעל מזרחי',score:91,note:'שיפור ניכר'},
    {id:4,name:'דניאל אברהם',score:76,note:'צריך חיזוק'},
    {id:5,name:'מיה שפירא',score:82,note:''},
  ]);
  const [toastMsg, setToastMsg] = useState('');
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showGrades, setShowGrades] = useState(false);
  const [showCalcResult, setShowCalcResult] = useState(false);
  const [showHolidays, setShowHolidays] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const [showTrainings, setShowTrainings] = useState(false);
  const [selectedOrgEvent, setSelectedOrgEvent] = useState(null);
  const [selectedMsg, setSelectedMsg] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [salaryForm] = useState({reform:'אופק חדש',seniority:'12',scope:'100%'});
  const [contactFilter, setContactFilter] = useState('org');
  const [showRights, setShowRights] = useState(false);
  const [showChairNotif, setShowChairNotif] = useState(true);
  const [rightsSearch, setRightsSearch] = useState('');
  const smsRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const showToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(''), 2500); };
  const goTo = (s) => { setScreen(s); resetSubs(); };
  const switchTab = (t) => { setTab(t); resetSubs(); };
  const resetSubs = () => { setShowAddEvent(false); setShowGrades(false); setShowCalcResult(false); setShowHolidays(false); setShowContacts(false); setShowTrainings(false); setSelectedOrgEvent(null); setSelectedMsg(null); };

  const nameBar = (subtitle) => (
    <div style={{display:'flex',alignItems:'center',gap:9}}>
      <div dangerouslySetInnerHTML={{__html:logoSVG}} style={{flexShrink:0,display:'flex'}}/>
      <div>
        <div dangerouslySetInnerHTML={{__html:nameHTML(14,false)}}/>
        <div style={{fontSize:10,color:C.textLight}}>{subtitle||APP_TAGLINE}</div>
      </div>
    </div>
  );

  if (screen === 'login') return (
    <div className="fade" style={{minHeight:'100vh',background:'linear-gradient(160deg,#ddeeff,#f5f7fa 55%,#e8f5e8)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:28,fontFamily:"'Assistant',sans-serif",direction:'rtl'}}>
      <style>{css}</style>
      <div style={{textAlign:'center',marginBottom:28}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:12,marginBottom:8}}>
          <div dangerouslySetInnerHTML={{__html:logoSVG}} style={{flexShrink:0,display:'flex'}}/>
          <div style={{textAlign:'right'}}>
            <div dangerouslySetInnerHTML={{__html:nameHTML(26,false)}}/>
            <div style={{fontSize:12,color:C.textMid}}>{APP_TAGLINE}</div>
          </div>
        </div>
      </div>
      <div style={{width:'100%',maxWidth:400,background:'white',borderRadius:20,padding:24,border:`1px solid ${C.border}`}}>
        <div style={{marginBottom:16}}>
          <label className="form-lbl">תעודת זהות</label>
          <input className="inp" type="tel" placeholder="הזן מספר ת״ז" value={idInput} onChange={e=>setIdInput(e.target.value)} style={{textAlign:'center',fontSize:20,letterSpacing:3}}/>
        </div>
        <button className="btn-main" onClick={()=>idInput.length>=5?goTo('sms'):showToast('נא להזין תעודת זהות תקינה')}>שלחו לי קוד</button>
        <p style={{textAlign:'center',marginTop:12,fontSize:12,color:C.textLight}}>נשלח קוד אימות לנייד הרשום</p>
        <button style={{background:'none',border:'none',color:C.blue,fontSize:13,fontWeight:600,cursor:'pointer',display:'block',margin:'8px auto 0',fontFamily:"'Assistant',sans-serif"}} onClick={()=>showToast('קישור נשלח לנייד שלך')}>קיבלתי קישור אישי</button>
      </div>
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );

  if (screen === 'sms') return (
    <div className="fade" style={{minHeight:'100vh',background:'linear-gradient(160deg,#ddeeff,#f5f7fa)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:28,position:'relative',fontFamily:"'Assistant',sans-serif",direction:'rtl'}}>
      <style>{css}</style>
      <button className="back-btn" onClick={()=>goTo('login')} style={{position:'absolute',top:20,right:20}}>→</button>
      <div style={{textAlign:'center',marginBottom:8}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:10,marginBottom:18}}>
          <div dangerouslySetInnerHTML={{__html:logoSVG}} style={{flexShrink:0,display:'flex'}}/>
          <div dangerouslySetInnerHTML={{__html:nameHTML(20,false)}}/>
        </div>
        <div style={{fontSize:28,fontWeight:800,color:C.text,marginBottom:5,fontFamily:"'Ploni','Assistant',sans-serif"}}>אימות בקוד SMS</div>
        <p style={{fontSize:13,color:C.textMid}}>קוד נשלח לנייד שלך</p>
      </div>
      <div style={{display:'flex',gap:10,margin:'22px 0',direction:'ltr'}}>
        {[0,1,2,3].map(i=>(
          <input key={i} ref={smsRefs[i]} className="sms-box" maxLength={1} type="tel" value={smsCode[i]}
            onChange={e=>{const n=[...smsCode];n[i]=e.target.value;setSmsCode(n);if(e.target.value&&i<3)smsRefs[i+1].current.focus();}}
            style={{borderColor:smsCode[i]?C.blue:C.border}}/>
        ))}
      </div>
      <button className="btn-main" style={{maxWidth:260}} onClick={()=>goTo('main')}>כניסה למערכת</button>
      <button style={{background:'none',border:'none',color:C.blue,fontSize:13,fontWeight:600,cursor:'pointer',marginTop:14,fontFamily:"'Assistant',sans-serif"}} onClick={()=>showToast('קוד חדש נשלח!')}>לא קיבלת? שלח שוב</button>
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );

  const showNav = !showAddEvent && !showGrades && !showCalcResult && !showHolidays && !showContacts && !showTrainings && !selectedOrgEvent && !selectedMsg && !showRights;
  const unread = messages.filter(m=>!m.read).length;
  const navItems = [
    {id:'day',      Icon:CalendarDays, label:'היום'},
    {id:'calendar', Icon:Calendar,     label:'יומן'},
    {id:'events',   Icon:Flag,         label:'אירועים'},
    {id:'messages', Icon:Megaphone,    label:'הודעות', badge:unread},
    {id:'more',     Icon:Menu,         label:'עוד'},
  ];

  const renderContent = () => {
    if (showRights) return renderRights();
    if (showAddEvent) return renderAddEvent();
    if (showGrades) return renderGrades();
    if (showCalcResult) return renderCalcResult();
    if (showHolidays) return renderHolidays();
    if (showContacts) return renderContacts();
    if (showTrainings) return renderTrainings();
    if (selectedOrgEvent) return renderOrgEventDetail();
    if (selectedMsg) return renderMsgDetail();
    if (tab==='day') return renderDay();
    if (tab==='calendar') return renderCalendar();
    if (tab==='events') return renderEvents();
    if (tab==='messages') return renderMessages();
    if (tab==='more') return renderMore();
  };

  const renderDay = () => (
    <div>
      <div style={{background:`linear-gradient(135deg,${C.blue},#1e7fd4)`,padding:'15px 17px 13px',overflow:'hidden',position:'relative'}}>
        <div style={{position:'absolute',top:-25,left:-25,width:110,height:110,background:'rgba(255,255,255,0.06)',borderRadius:'50%'}}/>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',position:'relative'}}>
          <div style={{display:'flex',alignItems:'center',gap:9}}>
            <div dangerouslySetInnerHTML={{__html:logoSVG}} style={{flexShrink:0,display:'flex'}}/>
            <div>
              <div dangerouslySetInnerHTML={{__html:nameHTML(15,true)}}/>
              <div style={{fontSize:10,color:'rgba(255,255,255,0.7)'}}>{APP_TAGLINE}</div>
            </div>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <div style={{textAlign:'left'}}>
              <div style={{fontSize:12,color:'rgba(255,255,255,0.9)',fontWeight:700}}>יום ראשון</div>
              <div style={{fontSize:11,color:'rgba(255,255,255,0.8)'}}>ד׳ באדר תשפ״ו</div>
              <div style={{fontSize:10,color:'rgba(255,255,255,0.65)'}}>17.3.2026</div>
            </div>
            <a href="https://www.igm.org.il/" target="_blank" rel="noreferrer"><img src="/irgun.png" alt="ארגון המורים" style={{height:26,display:'block'}}/></a>
          </div>
        </div>
        <div style={{marginTop:10,background:'rgba(255,255,255,0.14)',borderRadius:9,padding:'7px 12px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{color:'white',fontSize:13,fontWeight:700}}>שלום, יוסי 👋</span>
          <span style={{color:'rgba(255,255,255,0.8)',fontSize:11}}>תיכון אמי | ת״א</span>
        </div>
      </div>
      <div style={{background:'white',borderBottom:`1px solid ${C.border}`,display:'flex'}}>
        {[{Icon:Scale,label:'זכויות המורה',act:()=>setShowRights(true)},{Icon:Calculator,label:'מחשבון שכר',act:()=>setShowCalcResult(true)},{Icon:GraduationCap,label:'ההשתלמויות שלי',act:()=>setShowTrainings(true)}].map((t,i)=>(
          <div key={i} onClick={t.act} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:5,cursor:'pointer',padding:'11px 4px',borderRight:i<2?`1px solid ${C.border}`:'none'}}>
            <t.Icon size={14} color={C.blue}/>
            <span style={{fontSize:11,fontWeight:700,color:C.blue,whiteSpace:'nowrap'}}>{t.label}</span>
          </div>
        ))}
      </div>
      {showChairNotif && <div style={{background:'#fffbea',borderBottom:`1px solid #f5d99a`,padding:'9px 13px',display:'flex',alignItems:'center',gap:9}}>
        <Bell size={15} color={C.orange} style={{flexShrink:0}}/>
        <span style={{flex:1,fontSize:12,fontWeight:600,color:C.text}}>הודעה חדשה מיו״ר ארגון המורים רן ארז</span>
        <a href="https://www.igm.org.il/site/pg/igm_news,452842&p1=12400" target="_blank" rel="noreferrer" style={{background:C.orange,color:'white',border:'none',borderRadius:7,padding:'4px 10px',fontSize:11,fontWeight:700,cursor:'pointer',textDecoration:'none',whiteSpace:'nowrap'}}>לצפייה</a>
        <button onClick={()=>setShowChairNotif(false)} style={{background:'none',border:'none',cursor:'pointer',color:C.textLight,padding:'2px',display:'flex',alignItems:'center',flexShrink:0}}>✕</button>
      </div>}
      <div className="scr" style={{padding:'13px 15px 90px'}}>
        <div className="card" style={{borderRight:`4px solid ${C.orange}`,marginBottom:12}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
            <span style={{fontSize:13,fontWeight:800,color:C.text,display:'inline-flex',alignItems:'center',gap:5}}><Clock size={14}/> האירוע הבא</span>
            <span style={{fontSize:11,color:C.textLight}}>בעוד 2:15 שעות</span>
          </div>
          <div style={{fontSize:15,fontWeight:900,color:C.text}}>ישיבת רכזים</div>
          <div style={{fontSize:12,color:C.textMid,marginTop:2}}>10:00 | חדר המורים</div>
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <span style={{fontSize:20,fontWeight:800,color:C.text,fontFamily:"'Ploni','Assistant',sans-serif"}}>לוח שעות — היום</span>
          <button style={{background:C.blue,color:'white',border:'none',borderRadius:9,padding:'6px 13px',fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>setShowAddEvent(true)}>+ הוסף</button>
        </div>
        <div className="card" style={{padding:10}}>
          {todayItems.map((ev,i)=>{
            const ts=typeStyle[ev.type]||typeStyle.lesson;
            return <div key={ev.id} style={{display:'flex',gap:9,padding:'9px 6px',borderBottom:i<todayItems.length-1?`1px solid ${C.border}`:'none',borderRadius:7}}>
              <div style={{minWidth:40,textAlign:'right'}}><div style={{fontSize:12,fontWeight:800,color:C.textMid}}>{ev.time}</div><div style={{fontSize:10,color:C.textLight}}>{ev.end}</div></div>
              <div style={{width:3,borderRadius:2,background:ts.color,minHeight:34,flexShrink:0}}/>
              <div style={{flex:1,background:ts.bg,borderRadius:9,padding:'7px 11px'}}>
                <div style={{fontSize:13,fontWeight:800,color:ts.color}}>{ev.title}</div>
                {ev.place && <div style={{fontSize:11,color:C.textLight,marginTop:1,display:'flex',alignItems:'center',gap:3}}><MapPin size={10}/> {ev.place}</div>}
              </div>
            </div>;
          })}
        </div>
        <div className="card" style={{marginTop:10,background:'linear-gradient(135deg,#fff8ec,#fff3e0)',borderColor:'#f5d99a'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
            <span style={{fontSize:13,fontWeight:800,color:C.orange,display:'inline-flex',alignItems:'center',gap:5}}><Star size={13}/> חופשות קרובות</span>
            <button style={{background:'none',border:'none',color:C.blue,fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>setShowHolidays(true)}>לכל הלוח ›</button>
          </div>
          {holidays.slice(0,3).map((h,i)=>(
            <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'5px 0',borderBottom:i<2?'1px solid rgba(0,0,0,0.06)':'none'}}>
              <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{h.title}</div><div style={{fontSize:10,color:C.textLight}}>{h.start}{h.end!==h.start?` – ${h.end}`:''}</div></div>
              <div style={{background:C.orange,color:'white',borderRadius:9,padding:'3px 9px',fontSize:11,fontWeight:800}}>עוד {h.days} ימים</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderMessages = () => {
    const filters=[{id:'all',label:'הכל'},{id:'org',label:'הארגון'},{id:'facebook',label:'פייסבוק'},{id:'instagram',label:'אינסטגרם'},{id:'urgent',label:'דחוף'}];
    const filtered=msgFilter==='all'?messages:msgFilter==='urgent'?messages.filter(m=>m.urgent):messages.filter(m=>m.source===msgFilter);
    const urgents=messages.filter(m=>m.urgent&&!m.read);
    return (
      <div>
        <div style={{background:'white',padding:'13px 17px 11px',borderBottom:`1px solid ${C.border}`}}>{nameBar('הודעות הארגון')}</div>
        <div className="scr" style={{padding:'0 0 90px'}}>
          {urgents.length>0 && <div style={{background:C.redLight,padding:'11px 15px',borderBottom:'1px solid #f5c0bc'}}>
            <div style={{fontSize:12,fontWeight:800,color:C.red,marginBottom:6,display:'flex',alignItems:'center',gap:5}}><AlertCircle size={13}/> הודעות דחופות</div>
            {urgents.map(m=>(
              <div key={m.id} style={{background:'white',borderRadius:10,padding:'10px 12px',marginBottom:6,cursor:'pointer',borderRight:`3px solid ${C.red}`}} onClick={()=>{setMessages(messages.map(msg=>msg.id===m.id?{...msg,read:true}:msg));setSelectedMsg(m);}}>
                <div style={{fontSize:13,fontWeight:800,color:C.text}}>{m.title}</div>
                <div style={{fontSize:11,color:C.textMid,marginTop:2}}>{m.body.substring(0,60)}...</div>
              </div>
            ))}
          </div>}
          <div style={{padding:'10px 14px 8px',display:'flex',gap:8,overflowX:'auto',borderBottom:`1px solid ${C.border}`}}>
            {filters.map(f=><button key={f.id} className={`chip ${msgFilter===f.id?'active':''}`} onClick={()=>setMsgFilter(f.id)}>{f.label}</button>)}
          </div>
          <div style={{padding:'10px 14px'}}>
            {filtered.map(m=>{
              const isFb=m.source==='facebook',isIg=m.source==='instagram';
              return <div key={m.id} style={{background:'white',borderRadius:14,marginBottom:10,overflow:'hidden',border:`1px solid ${C.border}`,cursor:'pointer',...(!m.read?{borderRight:`3px solid ${C.blue}`}:{})}} onClick={()=>{setMessages(messages.map(msg=>msg.id===m.id?{...msg,read:true}:msg));setSelectedMsg(m);}}>
                <div style={{padding:'12px 14px'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:6}}>
                    <div style={{display:'flex',alignItems:'center',gap:7}}>
                      {!m.read && <div style={{width:7,height:7,borderRadius:'50%',background:C.blue,flexShrink:0}}/>}
                      {isFb && <div style={{width:22,height:22,borderRadius:'50%',background:C.fbLight,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,color:C.fb,fontWeight:800}}>f</div>}
                      {isIg && <div style={{width:22,height:22,borderRadius:'50%',background:C.igLight,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,color:C.ig,fontWeight:800}}>ig</div>}
                      {!isFb&&!isIg && <div style={{width:22,height:22,borderRadius:'50%',background:C.blueLight,display:'flex',alignItems:'center',justifyContent:'center'}}><Building2 size={11} color={C.blue}/></div>}
                      <div>
                        <div style={{fontSize:13,fontWeight:m.read?600:800,color:C.text}}>{m.title}</div>
                        {m.urgent && <span className="tag" style={{background:C.redLight,color:C.red,fontSize:10,marginTop:2}}>דחוף</span>}
                      </div>
                    </div>
                    <div style={{textAlign:'left',flexShrink:0}}><div style={{fontSize:10,color:C.textLight}}>{m.date}</div><div style={{fontSize:10,color:C.textLight}}>{m.time}</div></div>
                  </div>
                  {m.imgSrc && <div style={{width:'100%',aspectRatio:'1',borderRadius:9,overflow:'hidden',marginBottom:7}}><img src={m.imgSrc} alt="" style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/></div>}
                  {m.img && !m.imgSrc && <div style={{background:isFb?C.fbLight:isIg?C.igLight:C.blueLight,borderRadius:9,height:60,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:7}}>{isFb?<Megaphone size={28} color={C.fb}/>:isIg?<MessageCircle size={28} color={C.ig}/>:<Building2 size={28} color={C.blue}/>}</div>}
                  <div style={{fontSize:12,color:C.textMid,lineHeight:1.55,display:'-webkit-box',WebkitLineClamp:3,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{m.body}</div>
                  {(m.likes||m.comments) && <div style={{display:'flex',gap:12,marginTop:7,paddingTop:7,borderTop:`1px solid ${C.border}`}}>
                    {m.likes && <span style={{fontSize:11,color:C.textLight,display:'inline-flex',alignItems:'center',gap:3}}><ThumbsUp size={11}/> {m.likes}</span>}
                    {m.comments && <span style={{fontSize:11,color:C.textLight,display:'inline-flex',alignItems:'center',gap:3}}><MessageCircle size={11}/> {m.comments}</span>}
                  </div>}
                </div>
              </div>;
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderMsgDetail = () => {
    const m=selectedMsg,isFb=m.source==='facebook',isIg=m.source==='instagram';
    return <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setSelectedMsg(null)}>→</button><span style={{fontSize:14,fontWeight:800,color:C.text}}>{m.title}</span></div>
      <div className="scr" style={{padding:'16px 17px 40px'}}>
        {m.imgSrc && <div style={{width:'100%',aspectRatio:'1',borderRadius:14,overflow:'hidden',marginBottom:14}}><img src={m.imgSrc} alt="" style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/></div>}
        {m.img && !m.imgSrc && <div style={{background:isFb?C.fbLight:isIg?C.igLight:C.blueLight,borderRadius:14,height:140,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:14}}>{isFb?<Megaphone size={52} color={C.fb}/>:isIg?<MessageCircle size={52} color={C.ig}/>:<Building2 size={52} color={C.blue}/>}</div>}
        <p style={{fontSize:15,lineHeight:1.7,color:C.text,whiteSpace:'pre-line'}}>{m.body}</p>
        <div style={{marginTop:12,fontSize:12,color:C.textLight}}>{m.date} בשעה {m.time}</div>
        {m.urgent && <div style={{marginTop:14,background:C.redLight,borderRadius:12,padding:'12px 14px'}}><div style={{fontSize:13,fontWeight:700,color:C.red,display:'flex',alignItems:'center',gap:6}}><AlertCircle size={14}/> הודעה זו מסומנת כדחופה</div></div>}
        <button className="btn-main" style={{marginTop:16}} onClick={()=>showToast('פותח במקור...')}>צפה בפוסט המקורי ↗</button>
      </div>
    </div>;
  };

  const renderCalendar = () => (
    <div>
      <div style={{background:'white',padding:'13px 17px 11px',borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
          {nameBar()}
          <button style={{background:C.blue,color:'white',border:'none',borderRadius:9,padding:'6px 13px',fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>setShowAddEvent(true)}>+ הוסף</button>
        </div>
        <div style={{display:'flex',gap:7}}>
          {['day','week','month'].map(v=><button key={v} className={`chip ${calView===v?'active':''}`} onClick={()=>setCalView(v)}>{v==='day'?'יום':v==='week'?'שבוע':'חודש'}</button>)}
        </div>
      </div>
      <div className="scr" style={{padding:'13px 15px 90px'}}>
        {calView==='day' && <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <button style={{background:'#f0f4f8',border:'none',borderRadius:9,padding:'7px 11px',fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif",color:C.textMid}}>▶ אתמול</button>
            <div style={{textAlign:'center'}}><div style={{fontSize:14,fontWeight:800,color:C.text}}>יום ראשון</div><div style={{fontSize:11,color:C.textLight}}>ד׳ אדר תשפ״ו | 17.3.2026</div></div>
            <button style={{background:'#f0f4f8',border:'none',borderRadius:9,padding:'7px 11px',fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif",color:C.textMid}}>מחר ◀</button>
          </div>
          <div className="card" style={{padding:10}}>
            {todayItems.map((ev,i)=>{const ts=typeStyle[ev.type]||typeStyle.lesson;return<div key={ev.id} style={{display:'flex',gap:9,padding:'9px 6px',borderBottom:i<todayItems.length-1?`1px solid ${C.border}`:'none'}}><div style={{minWidth:40}}><div style={{fontSize:12,fontWeight:800,color:C.textMid}}>{ev.time}</div><div style={{fontSize:10,color:C.textLight}}>{ev.end}</div></div><div style={{width:3,borderRadius:2,background:ts.color,minHeight:34,flexShrink:0}}/><div style={{flex:1,background:ts.bg,borderRadius:9,padding:'7px 11px'}}><div style={{fontSize:13,fontWeight:800,color:ts.color,display:'flex',alignItems:'center',gap:5}}><ts.Icon size={13} color={ts.color}/> {ev.title}</div>{ev.place&&<div style={{fontSize:11,color:C.textLight,marginTop:1,display:'flex',alignItems:'center',gap:3}}><MapPin size={10}/> {ev.place}</div>}</div></div>;})}
          </div>
        </div>}
        {calView==='week' && <div>
          {weekItems.map((wd,wi)=>(
            <div key={wi} style={{marginBottom:12}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
                <div style={{width:34,height:34,borderRadius:10,background:wd.today?C.blue:'#f0f4f8',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  <span style={{fontSize:9,fontWeight:700,color:wd.today?'rgba(255,255,255,0.8)':C.textLight,lineHeight:1}}>{wd.day}</span>
                  <span style={{fontSize:13,fontWeight:800,color:wd.today?'white':C.text,lineHeight:1.2}}>{wd.date}</span>
                </div>
                {wd.items.length===0 && <span style={{fontSize:12,color:C.textLight}}>אין אירועים</span>}
              </div>
              {wd.items.length>0 && <div className="card" style={{padding:8}}>
                {wd.items.map((ev,i)=>{const ts=typeStyle[ev.type]||typeStyle.lesson;return<div key={ev.id} style={{display:'flex',gap:8,padding:'7px 4px',borderBottom:i<wd.items.length-1?`1px solid ${C.border}`:'none'}}>
                  <div style={{minWidth:38}}><div style={{fontSize:11,fontWeight:800,color:C.textMid}}>{ev.time}</div><div style={{fontSize:10,color:C.textLight}}>{ev.end}</div></div>
                  <div style={{width:3,borderRadius:2,background:ts.color,minHeight:28,flexShrink:0}}/>
                  <div style={{flex:1,background:ts.bg,borderRadius:8,padding:'5px 9px'}}>
                    <div style={{fontSize:12,fontWeight:800,color:ts.color,display:'flex',alignItems:'center',gap:4}}><ts.Icon size={11} color={ts.color}/> {ev.title}</div>
                    {ev.place&&<div style={{fontSize:10,color:C.textLight,marginTop:1,display:'flex',alignItems:'center',gap:2}}><MapPin size={9}/> {ev.place}</div>}
                  </div>
                </div>;})}
              </div>}
            </div>
          ))}
        </div>}
        {calView==='month' && <div className="card">
          <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:3,marginBottom:5}}>
            {['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'].map(d=><div key={d} style={{textAlign:'center',fontSize:10,fontWeight:700,color:C.textLight,padding:'3px 0'}}>{d}</div>)}
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:3}}>
            {[...Array(31)].map((_,i)=>{const d=i+1,isT=d===17,has=[3,5,8,10,14,17,18,22,25].includes(d);return<div key={i} style={{aspectRatio:'1',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',borderRadius:8,background:isT?C.blue:'transparent',cursor:'pointer'}}><span style={{fontSize:12,fontWeight:isT?800:400,color:isT?'white':C.text}}>{d}</span>{has&&<div style={{width:3,height:3,borderRadius:'50%',background:isT?'rgba(255,255,255,0.7)':C.blue,marginTop:1}}/>}</div>;})}
          </div>
        </div>}
      </div>
    </div>
  );

  const renderEvents = () => (
    <div>
      <div style={{background:'white',padding:'13px 17px 11px',borderBottom:`1px solid ${C.border}`}}>{nameBar('אירועי הארגון')}</div>
      <div className="scr" style={{padding:'12px 14px 90px'}}>
        {orgEvents.map(ev=>{const ts=typeStyle[ev.type]||{color:C.blue,bg:C.blueLight,label:'אירוע',Icon:Flag};return<div key={ev.id} className="card">
          <div style={{display:'flex',gap:11}}>
            <div style={{width:50,height:50,background:ts.bg,borderRadius:13,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><ts.Icon size={24} color={ts.color}/></div>
            <div style={{flex:1}}>
              <div style={{display:'flex',justifyContent:'space-between'}}><div style={{fontSize:14,fontWeight:800,color:C.text}}>{ev.title}</div>{ev.reg&&<span className="tag" style={{background:'#e3f5e9',color:'#2e7d46',display:'inline-flex',alignItems:'center',gap:3}}><Check size={10}/> נרשמת</span>}</div>
              <div style={{fontSize:11,color:C.textLight,marginTop:3,display:'flex',alignItems:'center',gap:4}}><Calendar size={11}/> {ev.date} <span style={{margin:'0 2px'}}>|</span> <MapPin size={11}/> {ev.place}</div>
              <div style={{display:'flex',gap:7,marginTop:9}}>
                <button style={{background:ev.reg?'#f0f4f8':C.blue,color:ev.reg?C.textMid:'white',border:'none',borderRadius:8,padding:'7px 12px',fontSize:11,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>{setOrgEvents(orgEvents.map(o=>o.id===ev.id?{...o,reg:!o.reg}:o));showToast(ev.reg?'ביטול הרשמה':'נרשמת בהצלחה! 🎉');}}>{ev.reg?'בטל הרשמה':'הירשם'}</button>
                <button style={{background:'#f0f4f8',color:C.textMid,border:'none',borderRadius:8,padding:'7px 10px',fontSize:11,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>showToast('האירוע נוסף ליומן')}>+ יומן</button>
                <button style={{background:ts.bg,color:ts.color,border:'none',borderRadius:8,padding:'7px 10px',fontSize:11,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>setSelectedOrgEvent(ev)}>פרטים</button>
              </div>
            </div>
          </div>
        </div>;})}
      </div>
    </div>
  );

  const renderOrgEventDetail = () => {
    const ev=selectedOrgEvent,ts=typeStyle[ev.type]||{color:C.blue,bg:C.blueLight,label:'אירוע',Icon:Flag};
    return <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setSelectedOrgEvent(null)}>→</button><span style={{fontSize:15,fontWeight:800,color:C.text}}>פרטי אירוע</span></div>
      <div className="scr" style={{paddingBottom:30}}>
        <div style={{height:130,background:`linear-gradient(135deg,${ts.color}33,${ts.bg})`,display:'flex',alignItems:'center',justifyContent:'center'}}><ts.Icon size={60} color={ts.color} strokeWidth={1.5}/></div>
        <div style={{padding:'18px 17px'}}>
          <h2 style={{fontSize:20,fontWeight:900,color:C.text,margin:'0 0 7px'}}>{ev.title}</h2>
          {[{Icon:CalendarDays,v:`${ev.date} | 17:00`},{Icon:MapPin,v:ev.place},{Icon:Users,v:'פתוח לכלל המורים'}].map((it,i)=><div key={i} style={{display:'flex',gap:9,alignItems:'center',padding:'7px 0',fontSize:13,color:C.textMid}}><it.Icon size={17} color={C.textMid}/><span style={{fontWeight:600}}>{it.v}</span></div>)}
          <div style={{display:'flex',gap:9,marginTop:14}}>
            <button className="btn-main" style={{flex:2}} onClick={()=>{setOrgEvents(orgEvents.map(o=>o.id===ev.id?{...o,reg:true}:o));showToast('נרשמת בהצלחה! 🎉');setSelectedOrgEvent(null);}}>הירשם לאירוע</button>
            <button style={{flex:1,background:'transparent',color:C.blue,border:`2px solid ${C.blue}`,borderRadius:12,padding:12,fontSize:13,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>{showToast('האירוע נוסף ליומן');setSelectedOrgEvent(null);}}>+ יומן</button>
          </div>
        </div>
      </div>
    </div>;
  };

  const renderHolidays = () => {
    const mn=m=>({'3':'מרץ','4':'אפריל','5':'מאי','6':'יוני','9':'ספטמ׳','10':'אוקטובר'}[m]||'');
    return <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setShowHolidays(false)}>→</button><span style={{fontSize:15,fontWeight:800,color:C.text}}>לוח חופשות שנתי — תשפ״ו</span></div>
      <div className="scr" style={{padding:'14px 16px 40px'}}>
        <div style={{background:C.orangeLight,borderRadius:12,padding:'11px 14px',marginBottom:13,border:'1px solid #f5d99a'}}><div style={{fontSize:11,fontWeight:700,color:C.orange}}>מותאם אישית | מגזר יהודי | תיכון</div></div>
        {holidays.map((h,i)=><div key={i} className="card" style={{marginBottom:8,display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:46,height:46,background:C.orangeLight,borderRadius:12,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            <div style={{fontSize:15,fontWeight:900,color:C.orange}}>{h.start.split('.')[0]}</div>
            <div style={{fontSize:9,color:C.textLight}}>{mn(h.start.split('.')[1])}</div>
          </div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:800,color:C.text}}>{h.title}</div><div style={{fontSize:11,color:C.textLight}}>{h.start}{h.end!==h.start?` – ${h.end}`:''}</div></div>
          <div style={{background:h.days<30?C.redLight:C.orangeLight,color:h.days<30?C.red:C.orange,borderRadius:9,padding:'4px 9px',fontSize:11,fontWeight:800}}>עוד {h.days}י׳</div>
        </div>)}
      </div>
    </div>;
  };

  const renderContacts = () => {
    const filtered=contactsData.filter(c=>c.cat===contactFilter);
    return <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setShowContacts(false)}>→</button><span style={{fontSize:15,fontWeight:800,color:C.text}}>אנשי קשר</span></div>
      <div style={{padding:'10px 15px',background:'white',borderBottom:`1px solid ${C.border}`,display:'flex',gap:8}}>
        {[{id:'org',label:'הארגון'},{id:'edu',label:'משרד החינוך'}].map(f=><button key={f.id} className={`chip ${contactFilter===f.id?'active':''}`} onClick={()=>setContactFilter(f.id)}>{f.label}</button>)}
      </div>
      <div className="scr" style={{padding:'12px 15px 40px',height:'calc(100vh - 120px)'}}>
        {filtered.map(c=><div key={c.id} className="card" style={{marginBottom:8,display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:42,height:42,background:c.cat==='org'?C.blueLight:C.greenLight,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,fontWeight:800,color:c.cat==='org'?C.blue:C.green,flexShrink:0}}>{c.initial}</div>
          <div style={{flex:1}}><div style={{fontSize:13,fontWeight:800,color:C.text}}>{c.name}</div><div style={{fontSize:11,color:C.textLight}}>{c.role}</div><div style={{fontSize:11,color:C.blue,marginTop:1}}>{c.phone}</div></div>
          <div style={{display:'flex',gap:6}}>
            <button style={{background:C.blueLight,color:C.blue,border:'none',borderRadius:9,width:33,height:33,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}} onClick={()=>showToast(`מחייג ל${c.name}`)}><Phone size={15} color={C.blue}/></button>
            <button style={{background:'#e3f0fd',color:C.blue,border:'none',borderRadius:9,width:33,height:33,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}} onClick={()=>showToast(`שולח מייל ל${c.name}`)}><Mail size={15} color={C.blue}/></button>
          </div>
        </div>)}
      </div>
    </div>;
  };

  const renderTrainings = () => (
    <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setShowTrainings(false)}>→</button><span style={{fontSize:15,fontWeight:800,color:C.text}}>השתלמויות</span></div>
      <div className="scr" style={{padding:'12px 15px 40px'}}>
        <div style={{background:C.blueLight,borderRadius:12,padding:'11px 14px',marginBottom:13,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div><div style={{fontSize:11,fontWeight:700,color:C.blue}}>שעות השתלמות שצברת</div><div style={{fontSize:20,fontWeight:900,color:C.blue}}>24 שעות</div></div>
          <GraduationCap size={26} color={C.blue}/>
        </div>
        {trainings.map(t=><div key={t.id} className="card" style={{marginBottom:10}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:5}}>
            <div style={{fontSize:14,fontWeight:800,color:C.text,flex:1}}>{t.title}</div>
            {t.registered && <span className="tag" style={{background:'#e3f5e9',color:'#2e7d46',marginRight:8,display:'inline-flex',alignItems:'center',gap:3}}><Check size={10}/> נרשמת</span>}
          </div>
          <div style={{fontSize:11,color:C.textLight,marginBottom:6}}>{t.org}</div>
          <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:9}}>
            <span style={{fontSize:11,color:C.textMid,display:'inline-flex',alignItems:'center',gap:3}}><Calendar size={11}/> {t.date}</span>
            <span style={{fontSize:11,color:C.textMid,display:'inline-flex',alignItems:'center',gap:3}}><Clock size={11}/> {t.hours} שעות</span>
            <span style={{fontSize:11,color:C.textMid,display:'inline-flex',alignItems:'center',gap:3}}><MapPin size={11}/> {t.place}</span>
            <span className="tag" style={{background:C.blueLight,color:C.blue,fontSize:10}}>{t.cat}</span>
          </div>
          <button style={{background:t.registered?'#f0f4f8':C.blue,color:t.registered?C.textMid:'white',border:'none',borderRadius:9,padding:'8px 14px',fontSize:12,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>{setTrainings(trainings.map(tr=>tr.id===t.id?{...tr,registered:!tr.registered}:tr));showToast(t.registered?'ביטול הרשמה':'נרשמת להשתלמות! 🎓');}}>{t.registered?'בטל הרשמה':'הירשם להשתלמות'}</button>
        </div>)}
      </div>
    </div>
  );

  const renderMore = () => (
    <div>
      <div style={{background:'white',padding:'13px 17px 11px',borderBottom:`1px solid ${C.border}`}}>{nameBar()}</div>
      <div className="scr" style={{padding:'12px 14px 90px'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:14}}>
          {[{Icon:CalendarDays,label:'לוח חופשות שנתי',act:()=>setShowHolidays(true),color:C.orange,bg:C.orangeLight},
            {Icon:GraduationCap,label:'השתלמויות',act:()=>setShowTrainings(true),color:C.blue,bg:C.blueLight},
            {Icon:Phone,label:'אנשי קשר',act:()=>setShowContacts(true),color:C.green,bg:C.greenLight},
            {Icon:Calculator,label:'מחשבון שכר',act:()=>setShowCalcResult(true),color:C.purple,bg:C.purpleLight}].map((t,i)=>(
            <div key={i} style={{background:t.bg,borderRadius:14,padding:'16px 13px',display:'flex',alignItems:'center',gap:9,cursor:'pointer'}} onClick={t.act}>
              <t.Icon size={24} color={t.color}/>
              <span style={{fontSize:13,fontWeight:800,color:t.color}}>{t.label}</span>
            </div>
          ))}
        </div>
        <div className="card" style={{marginBottom:12}}>
          <div style={{fontSize:13,fontWeight:800,color:C.text,marginBottom:10}}>רשימות תלמידים</div>
          {[{name:"י׳2 אנגלית",count:31},{name:"ט׳1 היסטוריה",count:28}].map((l,i)=>(
            <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'9px 0',borderBottom:`1px solid ${C.border}`,cursor:'pointer'}} onClick={()=>setShowGrades(true)}>
              <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{l.name}</div><div style={{fontSize:11,color:C.textLight}}>{l.count} תלמידים</div></div>
              <span style={{fontSize:12,color:C.blue,fontWeight:600}}>צפייה ›</span>
            </div>
          ))}
        </div>
        <div className="card" style={{marginBottom:12}}>
          <div style={{fontSize:13,fontWeight:800,color:C.text,marginBottom:10}}>הגדרות</div>
          {['פרופיל אישי','הגדרות התראות','סנכרון יומן חיצוני','עזרה ותמיכה'].map((s,i)=>(
            <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'11px 0',borderBottom:i<3?`1px solid ${C.border}`:'none',cursor:'pointer'}}>
              <span style={{fontSize:13,fontWeight:500,color:C.text}}>{s}</span><span style={{color:C.textLight}}>›</span>
            </div>
          ))}
          <button style={{background:C.redLight,color:C.red,border:'none',borderRadius:10,padding:11,fontFamily:"'Assistant',sans-serif",fontWeight:700,fontSize:13,cursor:'pointer',width:'100%',marginTop:11}} onClick={()=>goTo('login')}>יציאה מהמערכת</button>
        </div>
      </div>
    </div>
  );

  const renderAddEvent = () => (
    <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setShowAddEvent(false)}>→</button><span style={{fontSize:15,fontWeight:800,color:C.text}}>הוסף אירוע</span></div>
      <div className="scr" style={{padding:'16px 17px 40px'}}>
        {[{l:'כותרת',ph:'שם האירוע',t:'text'},{l:'סוג',t:'sel',opts:['שיעור','פגישה','מבחן','תזכורת','אישי']},{l:'תאריך',t:'date'},{l:'שעת התחלה',t:'time'},{l:'שעת סיום',t:'time'},{l:'מקום',ph:'כיתה / חדר',t:'text'},{l:'תזכורת',t:'sel',opts:['חצי שעה לפני','שעה לפני','יום לפני']}].map((f,i)=>(
          <div key={i} style={{marginBottom:14}}>
            <label className="form-lbl">{f.l}</label>
            {f.t==='sel'?<select className="sel"><option>בחר...</option>{f.opts?.map(o=><option key={o}>{o}</option>)}</select>
            :<input className="inp" type={f.t} placeholder={f.ph||''} defaultValue={f.t==='date'?'2026-03-17':f.t==='time'?'10:00':''}/>}
          </div>
        ))}
        <button className="btn-main" onClick={()=>{setShowAddEvent(false);showToast('האירוע נשמר! 🎉');}}>שמור אירוע</button>
      </div>
    </div>
  );

  const renderGrades = () => (
    <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setShowGrades(false)}>→</button><span style={{fontSize:15,fontWeight:800,color:C.text}}>הזנת ציונים</span></div>
      <div className="scr" style={{padding:'14px 16px 40px'}}>
        <div style={{background:C.blueLight,borderRadius:12,padding:'10px 13px',marginBottom:13,display:'flex',justifyContent:'space-between'}}>
          <span style={{fontSize:13,fontWeight:700,color:C.blue}}>מבחן מחצית | י׳2 אנגלית</span>
          <span style={{fontSize:11,color:C.textMid}}>17.3.2026</span>
        </div>
        <div style={{background:'white',borderRadius:16,padding:12,border:`1px solid ${C.border}`}}>
          {grades.map((s,i)=>(
            <div key={s.id} style={{display:'grid',gridTemplateColumns:'1fr auto',gap:8,alignItems:'center',padding:'8px 0',borderBottom:i<grades.length-1?`1px solid ${C.border}`:'none'}}>
              <div><div style={{fontSize:13,fontWeight:700,color:C.text}}>{s.name}</div>{s.note&&<div style={{fontSize:10,color:C.textLight}}>{s.note}</div>}</div>
              <input type="number" min="0" max="100" value={s.score}
                onChange={e=>setGrades(grades.map((g,gi)=>gi===i?{...g,score:e.target.value}:g))}
                style={{width:54,textAlign:'center',padding:7,border:`2px solid ${s.score>=90?C.blue:s.score>=70?C.border:C.red}`,borderRadius:9,fontFamily:"'Assistant',sans-serif",fontWeight:800,fontSize:14,color:C.text,outline:'none',background:s.score>=90?C.blueLight:s.score>=70?'white':C.redLight}}/>
            </div>
          ))}
        </div>
        <div style={{marginTop:12,background:'white',borderRadius:12,padding:'11px 13px',border:`1px solid ${C.border}`,display:'flex',justifyContent:'space-between'}}>
          <span style={{fontSize:13,color:C.textMid}}>ממוצע כיתה</span>
          <span style={{fontSize:16,fontWeight:900,color:C.blue}}>{Math.round(grades.reduce((a,s)=>a+Number(s.score),0)/grades.length)}</span>
        </div>
        <button className="btn-main" style={{marginTop:14}} onClick={()=>{setShowGrades(false);showToast('הציונים נשמרו ✅');}}>שמור ציונים</button>
      </div>
    </div>
  );

  const renderRights = () => {
    const sections = [
      {id:1, title:'פרק 1: הארגון', content:[
        {type:'p', text:'ארגון המורים בבתי הספר העל-יסודיים ובמכללות נוסד בשנת 1958. הוא מהווה את הגוף המאגד את כלל המורים במערכת החינוך העל-יסודי, הסמינרים והמכללות.'},
        {type:'h3', text:'מטרות הארגון'},
        {type:'ul', items:['מתן הגנה מקצועית לעובד הוראה ושיפור תנאי עבודתו ושכרו','העלאת הרמה החינוכית ורמת הלמידה במוסדות החינוך העל-יסודי']},
        {type:'h3', text:'מבנה הארגון'},
        {type:'ul', items:['הוועידה הארצית – המוסד העליון, נבחרת בבחירות אישיות וחשאיות','המועצה (53 חברים) – הגוף העליון בין ועידה לועידה; בוחרת את יו"ר ההנהלה ו-8 חברי הנהלה','ההנהלה הארצית – 9 חברים; מרכזים את הפעולות בתחומים: מינהל, פנסיה, קרנות השתלמות, כספים ועוד','ועדת ביקורת – מבקרת את הפעילות הכספית והמנהלית ומגישה דוחות שנתיים','בית דין חברים – דן בסכסוכים בין חברים ובהפרות משמעת','14 סניפים ברחבי הארץ, מנוהלים ע"י מזכירי הסניפים']},
        {type:'h3', text:'ועד המורים בבית הספר'},
        {type:'ul', items:['נבחר בבחירות אישיות וחשאיות (אחת לשנה או לשנתיים); 3–5 נבחרים; מורים קבועים בלבד','פועל כגוף מקשר בין המורים ומוסדות הארגון','אינו רשאי להכריז על סכסוך עבודה או לחתום הסכמי עבודה – סמכות זו שמורה להנהלה הארצית','רשאי לגבות מסים, לקבל דמי שתייה (8.20 ₪/חודש/מורה), ולארגן פעילויות תרבות']},
      ]},
      {id:2, title:'פרק 2: קבלת עבודה והפסקתה', content:[
        {type:'h3', text:'כניסה לעבודה ורישיון הוראה'},
        {type:'ul', items:['בקבלה לעבודה יש לדרוש כתב מינוי הכולל: היקף משרה, תנאי עבודה, ימי עבודה ותפקידים','רישיון הוראה קבוע – לבעלי תואר אקדמי ראשון + השכלה פדגוגית; מוגש לאגף כוח אדם','רישיון הוראה זמני – ניתן לשלוש השנים הראשונות לעבודה, על סמך פניית המנהל']},
        {type:'h3', text:'תקופת ניסיון וקביעות'},
        {type:'ul', items:['שנה ראשונה – ניסיון; ניתן לפטר ללא הנמקה','שנה שנייה (לבעל רישיון קבוע) – פיטורים רק בהמלצת 2 מפקחים שביקרו לפחות 6 שיעורים','קביעות בחטיבה העליונה – לאחר 2 שנות עבודה ללא פיטורים (לבעל רישיון קבוע)','קביעות ללא רישיון קבוע – לאחר 3 שנות עבודה ללא פיטורים']},
        {type:'h3', text:'נוהלי פיטורים'},
        {type:'ul', items:['הודעת פיטורים – בכתב עד 31 במאי; הפיטורים נכנסים לתוקף ב-1 בספטמבר','חובה לקיים שימוע לפני פיטורים','3 סוגי פיטורים למורה קבוע – תקציביים, משמעתיים, פדגוגיים; כולם מצריכים ועדה פריטטית','פיטורים פדגוגיים – תהליך של שנתיים, כולל "אזהרת מנכ"ל" בשנה הראשונה','אין לפטר עובדת הוראה בהיריון ללא הליך מיוחד ואישור שר העבודה','אין לפטר עובדת העוברת טיפולי פוריות']},
        {type:'h3', text:'הפחתת שעות ופיצויי פיטורים'},
        {type:'ul', items:['אין להפחית שעות באמצע שנת לימודים (גם לא ממורה לא קבוע)','אין להפחית שעות ממורה קבוע ללא מו"מ עם הארגון – לא יאוחר מ-31 במאי','פיצויי פיטורים (100%) מגיעים ל: עובד זמני שפוטר לאחר 12 חודשים, עובד שהתפטר עקב הרעת תנאים מוחשית, עובד קבוע שפוטר','התפטרות עקב הרעת תנאים – להתייעץ עם מזכיר הסניף לפני הגשתה']},
      ]},
      {id:3, title:'פרק 3: המשרה', content:[
        {type:'h3', text:'בסיס המשרה'},
        {type:'ul', items:["כיתות ז'–י\"ב: 24 שעות שבועיות","כיתות י\"ג–י\"ד: 17–21 שעות שבועיות","מורי של\"ח: 24 ש\"ש; מורי חינוך מבוגרים: 28 ש\"ש"]},
        {type:'h3', text:'שעות גיל (הנחה בבסיס המשרה)'},
        {type:'ul', items:['גיל 50 – הנחה של 2 שעות שבועיות','גיל 55 – הנחה נוספת של 2 שעות (סה"כ 4 שעות)','ההנחה חלה גם על מורה במשרה חלקית ועל מי שפרש וחזר להוראה','מורה שהיא גם "מורה-אם" (ילד עד גיל 14) – זכאית לשעות גיל ולתוספת אם במקביל']},
        {type:'h3', text:'כללי תזמון'},
        {type:'ul', items:['יום עבודה מתחיל ב-08:00','לא יותר מ-6 שעות הוראה פרונטליות ליום ללא הסכמת המורה','לא יותר מ-3 חלונות (הפסקות פנויות) במשרה מלאה','מורה עד 12 ש"ש – ריכוז ב-2 ימים; 13–16 ש"ש – ריכוז ב-3 ימים']},
        {type:'h3', text:'עבודה נוספת/פרטית'},
        {type:'ul', items:['מותרת, בתנאי שאינה בניגוד עניינים עם עבודת ההוראה','בחל"ת חלקי – ניתן לעבוד עד 140% משרה כוללת']},
      ]},
      {id:4, title:'פרק 4: השכר ומרכיביו', content:[
        {type:'h3', text:'מרכיבי השכר העיקריים'},
        {type:'ul', items:['שכר משולב חדש – לפי דרגה וותק (כולל ותק צבאי)','תוספת תגבור הוראה – סכום שקלי קבוע','תוספות קיבוציות: 3% (מ-2001), 5% (מ-2008)','גמולי השתלמות – עד 24 גמולים (29.7% מהשכר המשולב)','גמול M.A – 5%; גמול דוקטור – 10%','גמולי תפקיד: ייעוץ, חינוך מיוחד, בגרות, מנהל, פיקוח ועוד','תוספת "משרת אם" – 10% למורה-אם (ילד עד גיל 14, משרה 79%+)','קצובת הבראה, דמי נסיעה, דמי טלפון']},
        {type:'h3', text:'גמול הכנה לבחינות בגרות'},
        {type:'ul', items:['ניתן לכל כיתה בנפרד ולכל מקצוע בנפרד; אין הגבלה במספר הגמולים','הגמול הוא פנסיוני ומשולם בשנת הבחינה']},
        {type:'h3', text:'מורה ממלא מקום'},
        {type:'ul', items:['שכר לפי דרגה + ותק + 24% בגין חלקיות החופש','ממלא מקום עד חודשיים – שכר נמוך יחסית; מעל חודשיים – שכר מלא']},
      ]},
      {id:5, title:'פרק 5: שעות עבודה, חופשות וביטוחים', content:[
        {type:'h3', text:'ימי מחלה'},
        {type:'ul', items:['מכסה שנתית: בסיס המשרה × 4 (בשעות); עודפים נגררים משנה לשנה','הודעה על העדרות מחלה – חובה ביום הראשון, בתחילת היום','שמירת היריון – יש למצות ימי מחלה לפני מעבר לגמלת ביטוח לאומי','היעדרות בשל מחלת ילד במחלה ממארת – עד 60 יום לשנה','עובד שנפסל לשירות ב-100% נכות – יכול לנצל ימי מחלה מצטברים עד גיל 65']},
        {type:'h3', text:'חופשת לידה'},
        {type:'ul', items:['חופשה קצובה בתשלום – כ-26 שבועות','ניתן לפצל את חופשת הלידה; חובה להודיע 4 ימים לפני החזרה','עובדת שאושפזה מעל שבועיים במהלך חופשת הלידה – זכאית להמיר לחופשת מחלה']},
        {type:'h3', text:'ביטוחים'},
        {type:'ul', items:['ביטוח תאונות אישיות בטיולים ומסעות – ע"י חב\' ענבל; מכסה מיציאת המורה מביתו','פיצוי שבועי בנכות עבודה – עד 450 דולר/שבוע','ביטוח אובדן כושר עבודה – לחברי קרן "מבטחים החדשה", ללא תשלום נוסף','בגין פגיעה בעבודה – הפרש בין משכורת לדמי פגיעה ישולם ע"י המעסיק עד 26 שבועות']},
      ]},
      {id:6, title:'פרק 6: לימודים, השתלמויות וגמולי השתלמות', content:[
        {type:'ul', items:['כל יחידת גמול השתלמות = 1.2% מהשכר המשולב; ישולם על כל היקף המשרה','מרובי מעסיקים – כל מעסיק משלם גמול בנפרד','לימודים לתואר אקדמי מוכר מזכים בגמול – כולל לימודים בחו"ל','כפל תואר (M.A + B.Ed) מזכה בגמול נוסף','לימודים שהובילו להעלאת דרגה – אינם מזכים בגמול השתלמות במקביל','קרן השתלמות (שבתון): חיסכון מינימלי 6 שנים; מענק 66.6% מהשכר (7 שנים: 77.77%; 8 שנים: 88.88%)','בקשת חל"ת לשבתון – עד 31 במרס; ללא אישור מעסיק – לא ניתן לממש','גיל 55 – אינו נדרש לשבתון ויכול לפדות את הקרן']},
      ]},
      {id:7, title:'פרק 7: מנהלים, מפקחים ומדריכים', content:[
        {type:'ul', items:['גמול ניהול – באחוזים מהשכר המשולב, לפי מספר כיתות','היקף משרת מנהל: 36 ש"ש (1.5 משרה); סגן מנהל: 34 ש"ש','מנהל חטיבת ביניים בבית ספר שש-שנתי – גמול של 85% מגמול מנהל ע"י','מנהל מכללה – גמול מיוחד לפי ותק בניהול: 51.7%–65.2%']},
      ]},
      {id:8, title:'פרק 8: קרן השתלמות – תנאי הצטרפות', content:[
        {type:'ul', items:['זכאים: מורים, מנהלים, מדריכים ומפקחים בדירוג עובדי הוראה על-יסודי','תנאי: לפחות שליש משרה (8 ש"ש) כמשרה יחידה/עיקרית','גיל עד 53 שנה; מעל גיל זה – בכפוף להסכמת המעסיק','תקופת חיסכון מינימלית: 6 שנים (ניתן להאריך ללא הגבלה)','בשנת שבתון – זכאות לדמי לידה; ניתן לתבוע עד שנה מהלידה']},
      ]},
      {id:9, title:'פרק 9: פנסיה', content:[
        {type:'h3', text:'פנסיה תקציבית – תקופות מזכות'},
        {type:'ul', items:['עבודה בהיקף של לפחות 1/3 משרה','שנת שבתון, חופשת לידה, שעות השתלמות, שירות סדיר צבאי','ניצולי שואה – תוספת 3% לקצבה','עבודה בבתי ספר יהודיים בחו"ל – 0.5% לכל שנת הוראה']},
        {type:'h3', text:'חישוב הקצבה'},
        {type:'ul', items:['קצבה = משכורת קובעת × שיעור קצבה (2% לשנה) × חלקיות משרה משוקללת','מקסימום 70% לאחר 35 שנה במשרה מלאה','משכורת קובעת כוללת: שכר משולב, תוספות קיבוציות, גמולי השתלמות, גמולי תפקיד']},
        {type:'h3', text:'הגבלות בפרישה מוקדמת'},
        {type:'ul', items:['קצבה + משכורת חדשה לא יעלו על המשכורת הקובעת','בגיל 57–60: הפרש מנוכה מהקצבה במלואו; בגיל 60+: ניכוי חלקי']},
      ]},
    ];

    const q = rightsSearch.trim().toLowerCase();
    const filtered = q
      ? sections.filter(s => s.title.includes(q) || s.content.some(c => c.text?.includes(q) || c.items?.some(i => i.includes(q))))
      : sections;

    const renderBlock = (block, i) => {
      if (block.type==='p') return <p key={i} style={{fontSize:13,color:C.textMid,lineHeight:1.7,margin:'0 0 10px'}}>{block.text}</p>;
      if (block.type==='h3') return <div key={i} style={{fontSize:13,fontWeight:800,color:C.text,margin:'14px 0 6px',fontFamily:"'Assistant',sans-serif"}}>{block.text}</div>;
      if (block.type==='ul') return <ul key={i} style={{margin:'0 0 4px',paddingRight:18,paddingLeft:0}}>{block.items.map((item,j)=><li key={j} style={{fontSize:13,color:C.textMid,lineHeight:1.75,paddingBottom:2}}>{item}</li>)}</ul>;
      return null;
    };

    return (
      <div>
        <div className="page-hdr">
          <button className="back-btn" onClick={()=>{setShowRights(false);setRightsSearch('');}}>→</button>
          <span style={{fontSize:15,fontWeight:800,color:C.text}}>זכויות המורה</span>
        </div>
        <div style={{position:'sticky',top:0,background:'white',zIndex:10,padding:'10px 16px',borderBottom:`1px solid ${C.border}`}}>
          <input
            className="inp"
            type="text"
            placeholder="חיפוש בתוך המדריך..."
            value={rightsSearch}
            onChange={e=>setRightsSearch(e.target.value)}
            style={{width:'100%',boxSizing:'border-box'}}
          />
        </div>
        <div className="scr" style={{padding:'14px 16px 40px'}}>
          <div style={{background:`linear-gradient(135deg,${C.blueLight},white)`,borderRadius:14,padding:'14px 16px',marginBottom:14,border:`1px solid ${C.border}`}}>
            <div style={{fontSize:18,fontWeight:900,color:C.blue,fontFamily:"'Ploni','Assistant',sans-serif",marginBottom:4}}>מדריך לזכויות המורה</div>
            <div style={{fontSize:12,color:C.textMid}}>ארגון המורים בבתי הספר העל-יסודיים, בסמינרים ובמכללות</div>
          </div>
          {filtered.length===0 && <div style={{textAlign:'center',color:C.textLight,fontSize:13,marginTop:40}}>לא נמצאו תוצאות</div>}
          {filtered.map(section=>(
            <div key={section.id} className="card" style={{marginBottom:12}}>
              <div style={{fontSize:15,fontWeight:900,color:C.blue,fontFamily:"'Ploni','Assistant',sans-serif",marginBottom:10,paddingBottom:8,borderBottom:`1px solid ${C.border}`}}>{section.title}</div>
              {section.content.map((block,i)=>renderBlock(block,i))}
            </div>
          ))}
          <div style={{fontSize:11,color:C.textLight,textAlign:'center',marginTop:8,lineHeight:1.6}}>המידע מבוסס על מדריך לזכויות המורה – ארגון המורים בבתי הספר העל-יסודיים, בסמינרים ובמכללות</div>
        </div>
      </div>
    );
  };

  const renderCalcResult = () => (
    <div>
      <div className="page-hdr"><button className="back-btn" onClick={()=>setShowCalcResult(false)}>→</button><span style={{fontSize:15,fontWeight:800,color:C.text}}>תוצאת חישוב שכר</span></div>
      <div className="scr" style={{padding:'18px 17px 40px'}}>
        <div style={{background:`linear-gradient(135deg,${C.blue},#1e7fd4)`,borderRadius:20,padding:24,textAlign:'center',marginBottom:16,color:'white'}}>
          <div style={{fontSize:13,fontWeight:600,marginBottom:5,opacity:0.85}}>שכר משוער לחודש</div>
          <div style={{fontSize:62,fontWeight:900,marginBottom:3,fontFamily:"'Ploni','Assistant',sans-serif"}}>₪14,850</div>
          <div style={{fontSize:11,opacity:0.75}}>{salaryForm.reform} | ותק {salaryForm.seniority} שנים | {salaryForm.scope}</div>
        </div>
        <div className="card" style={{marginBottom:11}}>
          {[{l:'שכר בסיס',v:'₪12,900'},{l:'תוספת ותק',v:'₪1,200'},{l:'תוספות נוספות',v:'₪750'}].map((it,i)=>(
            <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:i<2?`1px solid ${C.border}`:'none'}}>
              <span style={{fontSize:13,color:C.textMid}}>{it.l}</span>
              <span style={{fontSize:13,fontWeight:800,color:C.text}}>{it.v}</span>
            </div>
          ))}
        </div>
        <div className="card" style={{background:C.orangeLight,borderColor:'#f5d99a',marginBottom:11}}>
          <div style={{fontSize:13,fontWeight:800,color:C.orange,marginBottom:7,display:'flex',alignItems:'center',gap:5}}><Lightbulb size={13}/> מה כדאי לבדוק?</div>
          {['גמולי השתלמות שלא נרשמו','תפקיד נוסף שמגיע לך','הסכמי שכר מיוחדים'].map((t,i)=>(
            <div key={i} style={{fontSize:12,color:C.text,padding:'3px 0'}}>• {t}</div>
          ))}
        </div>
        <div style={{display:'flex',gap:9}}>
          <button className="btn-main" style={{flex:1}} onClick={()=>showToast('התוצאה נשמרה')}>שמור</button>
          <button style={{flex:1,background:'transparent',color:C.blue,border:`2px solid ${C.blue}`,borderRadius:12,padding:12,fontSize:13,fontWeight:700,cursor:'pointer',fontFamily:"'Assistant',sans-serif"}} onClick={()=>setShowCalcResult(false)}>חשב שוב</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app-shell" style={{fontFamily:"'Assistant',sans-serif",direction:'rtl'}}>
      <style>{css}</style>
      {showNav && (
        <div className="side-nav">
          <div className="side-nav-logo">{nameBar()}</div>
          {navItems.map(item=>(
            <button key={item.id} className={`side-nav-item${tab===item.id?' active':''}`} onClick={()=>switchTab(item.id)}>
              <span className="side-nav-icon"><item.Icon size={18}/></span>
              <span style={{flex:1}}>{item.label}</span>
              {item.badge>0 && <span style={{background:C.red,color:'white',borderRadius:'50%',width:16,height:16,display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:800,flexShrink:0}}>{item.badge}</span>}
            </button>
          ))}
        </div>
      )}
      <div className="main-content">
        {renderContent()}
        {showNav && (
          <div className="bottom-nav">
            {navItems.map(item=>(
              <div key={item.id} className="nav-it" onClick={()=>switchTab(item.id)}>
                <div style={{position:'relative'}}>
                  <span className="nav-ico"><item.Icon size={20}/></span>
                  {item.badge>0 && <span style={{position:'absolute',top:-3,right:-5,background:C.red,color:'white',borderRadius:'50%',width:13,height:13,display:'flex',alignItems:'center',justifyContent:'center',fontSize:8,fontWeight:800}}>{item.badge}</span>}
                </div>
                <span className="nav-lbl" style={{color:tab===item.id?C.blue:C.textLight}}>{item.label}</span>
                {tab===item.id && <div style={{width:4,height:4,borderRadius:'50%',background:C.blue,marginTop:1}}/>}
              </div>
            ))}
          </div>
        )}
      </div>
      {toastMsg && <div className="toast">{toastMsg}</div>}
    </div>
  );
}
