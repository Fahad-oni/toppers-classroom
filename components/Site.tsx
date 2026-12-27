"use client";
import {useState,useEffect,useRef} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {BookOpen,Menu,X,GraduationCap,ClipboardCheck,Users,ArrowRight,Phone,MapPin,MessageCircle,CalendarDays,CheckCircle2,ChevronDown,HeartHandshake,BookMarked,Clock,ShieldCheck,Target,ChartNoAxesCombined,MessagesSquare,ArrowUp} from "lucide-react";
import type {LucideIcon} from "lucide-react";
import {motion,useReducedMotion} from "framer-motion";
import {Item,classes} from "../lib/data";
import {WHATSAPP_LINK_NUMBER} from "../lib/config";
import {copy} from "../lib/translations";
import {Admission,ContactForm,Admin} from "./Forms";
type Data={courses:Item[];teachers:Item[];routine:Item[];notices:Item[];testimonials:Item[];settings:Item};
type Translate=(bn:string,en:string)=>string;
const nav=[["/","হোম","Home"],["/courses","কোর্সসমূহ","Courses"],["/about","আমাদের সম্পর্কে","About"],["/teachers","শিক্ষকবৃন্দ","Teachers"],["/routine","ক্লাস রুটিন","Routine"],["/notices","নোটিশ","Notices"],["/contact","যোগাযোগ","Contact"]];
const whyIcons=[Users,ClipboardCheck,Target,GraduationCap,ChartNoAxesCombined,MessagesSquare];
function WhyChooseCard({feature,Icon,t}:{feature:(typeof copy.why.features)[number];Icon:LucideIcon;t:Translate}){
 return <article className="why-card">
  <div className="why-card-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true"/></div>
  <h3>{t(feature.title.bn,feature.title.en)}</h3>
  <p>{t(feature.description.bn,feature.description.en)}</p>
 </article>;
}
function WhyChooseSection({t}:{t:Translate}){
 return <section className="section why-section">
  <div className="wrap">
   <div className="why-heading"><p className="why-eyebrow">{t(copy.why.eyebrow.bn,copy.why.eyebrow.en)}</p><h2 className="why-title">{t(copy.why.heading.bn,copy.why.heading.en)}</h2></div>
   <div className="why-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">{copy.why.features.map((feature,index)=><WhyChooseCard key={feature.title.bn} feature={feature} Icon={whyIcons[index]} t={t}/>)}</div>
  </div>
 </section>;
}
function teacherPhoto(teacher:Item){
 const name=(teacher.name||"").toLowerCase();
 if(teacher.slug==="sajib-ahmed"||name.includes("sojib")||name.includes("sajib"))return "/teachers/sojib.jpg";
 if(teacher.slug==="maruf-islam"||name.includes("maruf"))return "/teachers/maruf.png";
 return teacher.photo&&teacher.photo.startsWith("https://")?teacher.photo:"";
}
function localized(item:Item,bnKey:string,enKey:string,legacyKey:string,t:Translate){
 const bn=item[bnKey]||item[legacyKey]||"";
 return t(bn,item[enKey]||bn);
}
function TeacherCard({teacher,onOpen,t}:{teacher:Item;onOpen:(teacher:Item,trigger:HTMLButtonElement)=>void;t:Translate}){
 const photo=teacherPhoto(teacher);
 return <article className="teacher-card">
  <div className="teacher-card-photo">{photo?<img src={photo} alt={`${teacher.name} portrait`} loading="lazy"/>:<Users size={42} aria-hidden="true"/>}</div>
  <div className="teacher-card-info">
   <h3>{teacher.name}</h3>
   <p className="teacher-card-subject">{localized(teacher,"subjectBn","subjectEn","subject",t)}</p>
   <p className="teacher-card-qualification">{localized(teacher,"qualificationBn","qualificationEn","qualification",t)}</p>
   <button className="teacher-profile-link" type="button" aria-haspopup="dialog" onClick={event=>onOpen(teacher,event.currentTarget)}>{t(copy.teachers.profile.bn,copy.teachers.profile.en)} <ArrowRight size={17} aria-hidden="true"/></button>
  </div>
 </article>;
}
function TeacherProfileModal({teacher,onClose,t}:{teacher:Item;onClose:()=>void;t:Translate}){
 const dialogRef=useRef<HTMLDialogElement>(null);
 const closeRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const dialog=dialogRef.current;
  if(!dialog)return;
  if(!dialog.open)dialog.showModal();
  closeRef.current?.focus();
  return ()=>{if(dialog.open)dialog.close()};
 },[]);
 const defaultBio=teacher.slug==="sajib-ahmed"?copy.teachers.mathBio:teacher.slug==="maruf-islam"?copy.teachers.physicsBio:copy.teachers.bioFallback;
 const bio=t(teacher.bio||defaultBio.bn,teacher.bioEn||teacher.bio||defaultBio.en);
 return <dialog ref={dialogRef} className="teacher-profile-dialog" aria-labelledby={`teacher-profile-title-${teacher.slug}`} onCancel={event=>{event.preventDefault();onClose()}} onClick={event=>{if(event.target===event.currentTarget)onClose()}}>
  <div className="teacher-profile-content">
   <button className="teacher-profile-close" type="button" aria-label={t(copy.teachers.close.bn,copy.teachers.close.en)} ref={closeRef} onClick={onClose}><X size={21}/></button>
   <div className="teacher-profile-photo">{teacherPhoto(teacher)?<img src={teacherPhoto(teacher)} alt={`${teacher.name} portrait`}/>:<Users size={48} aria-hidden="true"/>}</div>
   <h2 id={`teacher-profile-title-${teacher.slug}`}>{teacher.name}</h2>
   <p className="teacher-profile-subject">{localized(teacher,"subjectBn","subjectEn","subject",t)}</p>
   <p className="teacher-profile-qualification">{localized(teacher,"qualificationBn","qualificationEn","qualification",t)}</p>
   <p className="teacher-profile-bio">{bio}</p>
  </div>
 </dialog>;
}
function TeacherGrid({teachers,t}:{teachers:Item[];t:Translate}){
 const [selectedTeacher,setSelectedTeacher]=useState<Item|null>(null);
 const triggerRef=useRef<HTMLButtonElement|null>(null);
 const closeProfile=()=>{setSelectedTeacher(null);window.requestAnimationFrame(()=>triggerRef.current?.focus())};
 const orderedTeachers=[...teachers];
 const marufIndex=orderedTeachers.findIndex(teacher=>teacher.slug==="maruf-islam"||(teacher.name||"").toLowerCase().includes("maruf"));
 if(marufIndex>0){const [maruf]=orderedTeachers.splice(marufIndex,1);if(maruf)orderedTeachers.unshift(maruf);}
 return <>
  <div className="teacher-grid">{orderedTeachers.map(teacher=><TeacherCard key={teacher.slug} teacher={teacher} t={t} onOpen={(selected,trigger)=>{triggerRef.current=trigger;setSelectedTeacher(selected)}}/>)}</div>
  {selectedTeacher&&<TeacherProfileModal teacher={selectedTeacher} t={t} onClose={closeProfile}/>}
 </>;
}
function TeachersSection({teachers,t}:{teachers:Item[];t:Translate}){
 return <section className="section teachers-section"><div className="wrap"><h2 className="teacher-section-title">{t(copy.teachers.heading.bn,copy.teachers.heading.en)}</h2><TeacherGrid teachers={teachers} t={t}/></div></section>;
}
function AboutSection({t}:{t:Translate}){
 const reducedMotion=useReducedMotion();
 const benefits=[[BookOpen,"মানসম্মত পাঠদান","Quality teaching"],[GraduationCap,"শিক্ষার্থীবান্ধব পরিবেশ","Student-friendly environment"],[HeartHandshake,"ব্যক্তিগত যত্ন","Individual care"],[ClipboardCheck,"নিয়মিত মূল্যায়ন","Regular assessment"],[Users,"অভিভাবকদের সঙ্গে যোগাযোগ","Communication with guardians"]] as const;
 return <motion.section className="about-section" initial={reducedMotion?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,ease:"easeOut"}}>
  <div className="wrap about-layout">
   <figure className="about-photo">
    <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85" alt={t("আধুনিক শ্রেণিকক্ষে শিক্ষার্থীরা মনোযোগ দিয়ে পড়াশোনা করছে","Students studying attentively in a modern classroom")} loading="lazy"/>
    <div className="about-photo-shade"/>
    <figcaption>Toppers Classroom</figcaption>
    <div className="about-badge"><GraduationCap size={19} aria-hidden="true"/><span>{t("শিক্ষার্থীবান্ধব পরিবেশ","Student-friendly environment")}</span></div>
   </figure>
   <div className="about-content">
    <span className="about-eyebrow">{t("আমাদের সম্পর্কে","About us")}</span>
    <h2>Toppers Classroom</h2>
    <p className="about-description">{t("মানসম্মত পাঠদান ও ব্যক্তিগত যত্নের মাধ্যমে শিক্ষার্থীদের একাডেমিক প্রস্তুতি আরও কার্যকর করে তুলি। আমাদের লক্ষ্য একটি শিক্ষার্থীবান্ধব পরিবেশে প্রতিটি শিক্ষার্থীর শেখার পথকে সহজ ও আত্মবিশ্বাসপূর্ণ করা।","We make academic preparation more effective through quality teaching and individual care. Our goal is to make every student’s learning journey easier and more confident in a student-friendly environment.")}</p>
    <ul className="about-benefits">{benefits.map(([Icon,bn,enLabel])=><li key={bn}><span className="about-benefit-icon"><Icon size={20} aria-hidden="true"/></span><span>{t(bn,enLabel)}</span></li>)}</ul>
    <Link href="/admission" className="btn about-cta">{t("ভর্তি আবেদন করুন","Apply for admission")}<ArrowRight size={19} aria-hidden="true"/></Link>
   </div>
  </div>
 </motion.section>;
}
export default function Site({data,page,slug,configured}:{data:Data;page:string;slug:string;configured:boolean}){
 const [en,setEn]=useState(false),[menu,setMenu]=useState(false),[filter,setFilter]=useState("all"),[subject,setSubject]=useState("all"),[search,setSearch]=useState(""),[category,setCategory]=useState("all"),[slide,setSlide]=useState(0);
 useEffect(()=>{const english=localStorage.getItem("language")==="en";document.documentElement.lang=english?"en":"bn";setEn(english)},[]);
 const t=(bn:string,eng:string)=>en?eng:bn;
 const {settings:s}=data;
 const whatsapp="https://wa.me/"+WHATSAPP_LINK_NUMBER+"?text="+encodeURIComponent(t("ভর্তি সম্পর্কে জানতে চাই।","I would like to know about admission."));
 const link=(href:string,label:string,cls="btn")=><Link href={href} className={cls}>{label}</Link>;
 const title=(bn:string,eng:string)=><h2 className="section-title">{t(bn,eng)}</h2>;
 const courseCards=<div className="cards">{data.courses.filter(c=>filter==="all"||filter==="6-8"&&c.slug==="class-6-8"||filter==="9-10"&&c.slug==="class-9-10").map(c=><article className="panel" key={c.slug}><div className="symbol"><BookOpen/></div><h3>{localized(c,"name","en","name",t)}</h3><p>{localized(c,"subjectsBn","subjectsEn","subjects",t)}</p><p className="muted">{localized(c,"descriptionBn","descriptionEn","description",t)}</p><p className="small">{localized(c,"benefitsBn","benefitsEn","benefits",t)}</p><p className="small">{t("ফি ও বিস্তারিত জানতে যোগাযোগ করুন","Contact us for fees and details")}</p><div className="actions">{link("/courses/"+c.slug,t("বিস্তারিত দেখুন","Details"),"btn outline")}{link("/admission?course="+c.slug,t("ভর্তি হোন","Apply"))}</div></article>)}</div>;
 const noticeList=<div className="cards">{data.notices.filter(n=>((n.title||"")+" "+(n.titleEn||"")).toLowerCase().includes(search.toLowerCase())&&(category==="all"||(n.categoryBn||n.category||n.categoryEn)===category)).map(n=><article className="panel" key={n.slug}><span className="tag">{localized(n,"categoryBn","categoryEn","category",t)}</span><p className="muted">{n.date}</p><h3>{localized(n,"title","titleEn","title",t)}</h3><p>{localized(n,"descriptionBn","descriptionEn","description",t)}</p>{link("/notices/"+n.slug,t("আরও পড়ুন","Read more"),"btn outline")}</article>)}</div>;
 const faq=<div className="faq">{copy.faq.map(({question,answer})=><details key={question.bn}><summary>{t(question.bn,question.en)}<ChevronDown size={18}/></summary><p>{t(answer.bn,answer.en)}</p></details>)}</div>;
 const contact=<div className="panel"><h3><MapPin size={20}/> Toppers Classroom</h3><p>{t(s.address,s.addressEn||s.address)}</p><div className="actions"><a className="btn" href={"tel:"+s.phone}><Phone size={16}/> {s.phone}</a><a className="btn outline" href={"tel:"+s.phone2}>{s.phone2}</a><a className="btn outline" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>{s.mapUrl&&<a className="btn outline" href={s.mapUrl} target="_blank" rel="noreferrer">{t(copy.contact.directions.bn,copy.contact.directions.en)}</a>}</div></div>;
 const filters=<div className="actions filters">{[["all","সব কোর্স","All courses"],["6-8","৬ষ্ঠ–৮ম","Classes 6–8"],["9-10","৯ম–১০ম","Classes 9–10"]].map(([v,bn,enLabel])=><button key={v} className={filter===v?"btn":"btn outline"} onClick={()=>setFilter(v)}>{t(bn,enLabel)}</button>)}</div>;
 const routineSubjects=Array.from(new Map(data.routine.map(row=>[row.subjectBn||row.subject||row.subjectEn||"",localized(row,"subjectBn","subjectEn","subject",t)])).entries()).filter(([value])=>value);
 const noticeCategories=Array.from(new Map(data.notices.map(notice=>[notice.categoryBn||notice.category||notice.categoryEn||"",localized(notice,"categoryBn","categoryEn","category",t)])).entries()).filter(([value])=>value);
 const courseDetail=data.courses.find(course=>course.slug===slug);
 const noticeDetail=data.notices.find(notice=>notice.slug===slug);
 return <><header className="site-header"><div className="nav wrap"><Link href="/" className="brand"><span className="logo"><GraduationCap/></span><span>Toppers Classroom</span></Link><nav className={menu?"open":""}>{nav.filter(([url])=>url!=="/routine"&&url!=="/notices").map(([url,b,e])=><Link key={url} className={(page==="home"?url==="/":url==="/"+page)?"active":""} href={url} onClick={()=>setMenu(false)}>{t(b,e)}</Link>)}</nav><button className="lang" aria-label={en?"Switch to Bangla":"Switch to English"} onClick={()=>{const english=!en;localStorage.setItem("language",english?"en":"bn");document.documentElement.lang=english?"en":"bn";setEn(english)}}>{en?"বাংলা":"EN"}</button>{link("/admission",t("ভর্তি হোন","Apply"),"btn navapply")}<button className="hamb" aria-label={t("মেনু","Menu")} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 {page==="home"&&<><section className="hero"><div className="wrap hero-inner"><motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span className="pill"><span className="dot"/> {t("ভর্তি চলছে","Admission open")}</span><h1>{t(s.tagline,s.taglineEn||"Your trusted partner on the path to success")}</h1><p>{t("৬ষ্ঠ থেকে ১০ম শ্রেণির শিক্ষার্থীদের জন্য মানসম্মত পাঠদান, নিয়মিত পরীক্ষা এবং ব্যক্তিগত যত্ন।","Quality teaching, regular assessments and individual care for students in classes 6–10.")}</p><div className="actions">{link("/admission",t("এখনই ভর্তি হোন","Apply now"),"btn gold")} {link("/courses",t("কোর্সসমূহ দেখুন","Explore courses"),"btn light")}</div></motion.div><div className="hero-photo"><img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85" alt={t("শিক্ষার্থীরা শ্রেণিকক্ষে পড়াশোনা করছে","Students learning in a classroom")}/><div className="photo-label"><BookOpen/> {t("শিক্ষার পরিবেশ","Learning environment")}</div></div></div></section>
 <div className="wrap strip">{[[ClipboardCheck,"নিয়মিত পরীক্ষা","Regular exams"],[Users,"অভিজ্ঞ শিক্ষক","Teachers"],[Target,"ব্যক্তিগত যত্ন","Individual care"]].map(([I,b,e])=>{const Icon=I as typeof Users;return <div key={String(b)}><Icon/> {t(String(b),String(e))}</div>})}</div>
 <AboutSection t={t}/><section className="section soft"><div className="wrap">{title("আমাদের কোর্সসমূহ","Our courses")}{filters}{courseCards}</div></section><WhyChooseSection t={t}/><TeachersSection teachers={data.teachers} t={t}/><section className="section wrap">{title("পরীক্ষা ও মূল্যায়ন","Assessment")}<div className="timeline">{[["পাঠদান","Teaching"],["অনুশীলন","Practice"],["পরীক্ষা","Testing"],["মূল্যায়ন","Evaluation"],["উন্নতি","Progress"]].map(([bn,enLabel],i)=><span key={bn}>{i+1}. {t(bn,enLabel)}</span>)}</div>{link("/routine",t("ক্লাস রুটিন দেখুন","View routine"),"btn outline")}</section>
 <section className="section soft"><div className="wrap">{title("নোটিশ ও ঘোষণা","Notices")}{data.notices.length?noticeList:<p className="muted">{t("এখনো কোনো নোটিশ প্রকাশিত হয়নি।","No notices published yet.")}</p>}{link("/notices",t("সব নোটিশ","All notices"),"btn outline")}</div></section>
 {data.testimonials.length>0&&<section className="section wrap">{title("শিক্ষার্থী ও অভিভাবকদের মতামত","Testimonials")}<div className="panel"><p>{localized(data.testimonials[slide%data.testimonials.length],"feedback","feedbackEn","feedback",t)}</p><strong>{data.testimonials[slide%data.testimonials.length].name}</strong><button className="btn outline" onClick={()=>setSlide(slide+1)}>{t("পরবর্তী","Next")}</button></div></section>}
 <section className="section wrap">{title("সাধারণ প্রশ্ন","FAQ")}{faq}</section><section className="section soft"><div className="wrap">{title("যোগাযোগ","Contact")}{contact}</div></section></>}
 {page!=="home"&&<main className="section wrap inner">
 {page==="about"&&<><AboutSection t={t}/><WhyChooseSection t={t}/></>}
 {page==="courses"&&(slug?<><h1>{courseDetail?localized(courseDetail,"name","en","name",t):""}</h1>{courseCards}</>:<>{title("কোর্সসমূহ","Courses")}{filters}{courseCards}</>)}
 {page==="teachers"&&<TeachersSection teachers={data.teachers} t={t}/>}
 {page==="routine"&&<>{title("ক্লাস রুটিন","Class routine")}<div className="actions"><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">{t("সব শ্রেণি","All classes")}</option>{classes.map(c=><option key={c} value={c}>{t("শ্রেণি "+c,"Class "+c)}</option>)}</select><select value={subject} onChange={e=>setSubject(e.target.value)}><option value="all">{t("সব বিষয়","All subjects")}</option>{routineSubjects.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></div>{data.routine.filter(r=>(filter==="all"||r.class===filter)&&(subject==="all"||(r.subjectBn||r.subject||r.subjectEn)===subject)).map(r=><div className="panel" key={r.slug}>{localized(r,"dayBn","dayEn","day",t)} · {r.time} · {localized(r,"subjectBn","subjectEn","subject",t)} · {localized(r,"teacherBn","teacherEn","teacher",t)}</div>)}{!data.routine.length&&<p>{t("রুটিন এখনো প্রকাশিত হয়নি।","The class routine has not been published yet.")}</p>}</>}
 {page==="notices"&&(slug?<><h1>{noticeDetail?localized(noticeDetail,"title","titleEn","title",t):""}</h1><p>{noticeDetail?localized(noticeDetail,"descriptionBn","descriptionEn","description",t):""}</p></>:<>{title("নোটিশ ও ঘোষণা","Notices")}<div className="actions"><input placeholder={t("নোটিশ খুঁজুন","Search notices")} value={search} onChange={e=>setSearch(e.target.value)}/><select value={category} onChange={e=>setCategory(e.target.value)}><option value="all">{t("সব বিভাগ","All categories")}</option>{noticeCategories.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></div>{noticeList}{!data.notices.length&&<p>{t("এখনো কোনো নোটিশ প্রকাশিত হয়নি।","No notices have been published yet.")}</p>}</>)}
 {page==="admission"&&<Admission courses={data.courses} whatsapp={whatsapp} t={t}/>}
 {page==="contact"&&<>{title("যোগাযোগ","Contact")}{contact}<ContactForm configured={configured} whatsapp={whatsapp} t={t}/></>}
 {page==="admin"&&<Admin section={slug||"applications"} t={t}/>}
 </main>}
 <footer><div className="wrap foot"><div><h3>Toppers Classroom</h3><p>{t(s.tagline,s.taglineEn||s.tagline)}</p><p>{t(s.address,s.addressEn||s.address)}</p></div><div><strong>{t(copy.footer.quickLinks.bn,copy.footer.quickLinks.en)}</strong>{nav.map(([u,b,e])=><Link key={u} href={u}>{t(b,e)}</Link>)}</div><div><strong>{t(copy.footer.contact.bn,copy.footer.contact.en)}</strong><a href={"tel:"+s.phone}>{s.phone}</a><a href={"tel:"+s.phone2}>{s.phone2}</a><Link href="/admin">{t(copy.footer.admin.bn,copy.footer.admin.en)}</Link></div></div><div className="wrap small">© {new Date().getFullYear()} Toppers Classroom</div></footer><a className="float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a><button className="top" aria-label={t("উপরে যান","Back to top")} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUp/></button></>;
}
