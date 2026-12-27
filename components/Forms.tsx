"use client";
import {useState,useRef,useEffect} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {classes,Item} from "../lib/data";
import {phone} from "../lib/validation";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {ArrowRight,Check,MessageCircle,Phone} from "lucide-react";
import {copy} from "../lib/translations";
type Translate=(bn:string,en:string)=>string;
async function post(path:string,body:unknown){const r=await fetch("/api/"+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const d=await r.json();if(!r.ok)throw Error(d.error||"Request failed");return d;}
const schema=z.object({student:z.string().min(2),guardian:z.string().min(2),phone,studentPhone:z.union([phone,z.literal("")]),class:z.enum(["6","7","8","9","10"]),course:z.string(),school:z.string().min(2),address:z.string(),message:z.string(),consent:z.literal(true)});
type Form=z.infer<typeof schema>;
export function Admission({courses,whatsapp,t}:{courses:Item[];whatsapp:string;t:Translate}){
 const params=useSearchParams();const [submittedWhatsApp,setSubmittedWhatsApp]=useState("");
 const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<Form>({resolver:zodResolver(schema),defaultValues:{student:"",guardian:"",phone:"",studentPhone:"",course:params.get("course")||"",school:"",address:"",message:""}});
 const fields:[keyof Form,{bn:string;en:string}][]=[["student",copy.forms.studentName],["guardian",copy.forms.guardianName],["phone",copy.forms.guardianPhone],["studentPhone",copy.forms.studentPhone],["school",copy.forms.school],["address",copy.forms.address],["message",copy.forms.message]];
 const submit=handleSubmit(v=>{
  const courseItem=courses.find(c=>c.slug===v.course);
  const course=courseItem?t(courseItem.name,courseItem.en||courseItem.name):v.course||t(copy.forms.unspecified.bn,copy.forms.unspecified.en);
  const details=[
   t(copy.forms.application.bn,copy.forms.application.en),
   `${t(copy.forms.studentName.bn,copy.forms.studentName.en)}: ${v.student}`,
   `${t(copy.forms.guardianName.bn,copy.forms.guardianName.en)}: ${v.guardian}`,
   `${t(copy.forms.guardianPhone.bn,copy.forms.guardianPhone.en)}: ${v.phone}`,
   `${t(copy.forms.studentMobileLabel.bn,copy.forms.studentMobileLabel.en)}: ${v.studentPhone||t(copy.forms.unspecified.bn,copy.forms.unspecified.en)}`,
   `${t(copy.forms.classLabel.bn,copy.forms.classLabel.en)}: ${v.class}`,
   `${t(copy.forms.courseLabel.bn,copy.forms.courseLabel.en)}: ${course}`,
   `${t(copy.forms.schoolLabel.bn,copy.forms.schoolLabel.en)}: ${v.school}`,
   `${t(copy.forms.addressLabel.bn,copy.forms.addressLabel.en)}: ${v.address||t(copy.forms.unspecified.bn,copy.forms.unspecified.en)}`,
   `${t(copy.forms.extraMessageLabel.bn,copy.forms.extraMessageLabel.en)}: ${v.message||t(copy.forms.noMessage.bn,copy.forms.noMessage.en)}`,
  ].join("\n");
  const chatUrl=new URL(whatsapp);chatUrl.searchParams.set("text",details);
  setSubmittedWhatsApp(chatUrl.toString());
 });
 return submittedWhatsApp
  ? <AdmissionProgress whatsappUrl={submittedWhatsApp} t={t}/>
  : <form className="panel form" onSubmit={submit}><h1>{t(copy.forms.admissionTitle.bn,copy.forms.admissionTitle.en)}</h1><div className="formgrid">{fields.map(([k,label])=><label key={k}>{t(label.bn,label.en)}<input {...register(k)}/><small>{errors[k]?t(copy.forms.validInfo.bn,copy.forms.validInfo.en):""}</small></label>)}<label>{t(copy.forms.classLabel.bn,copy.forms.classLabel.en)}<select {...register("class")}><option value="">{t(copy.forms.chooseOption.bn,copy.forms.chooseOption.en)}</option>{classes.map((c,index)=><option key={c} value={c}>{t(["৬ষ্ঠ শ্রেণি","৭ম শ্রেণি","৮ম শ্রেণি","৯ম শ্রেণি","১০ম শ্রেণি"][index],"Class "+c)}</option>)}</select><small>{errors.class&&t(copy.forms.chooseClass.bn,copy.forms.chooseClass.en)}</small></label><label>{t(copy.forms.courseSubject.bn,copy.forms.courseSubject.en)}<select {...register("course")}><option value="">{t(copy.forms.chooseOption.bn,copy.forms.chooseOption.en)}</option>{courses.map(c=><option key={c.slug} value={c.slug}>{t(c.name,c.en||c.name)}</option>)}</select></label></div><label className="check"><input type="checkbox" {...register("consent")}/> {t(copy.forms.consent.bn,copy.forms.consent.en)}</label>{errors.consent&&<small>{t(copy.forms.consentRequired.bn,copy.forms.consentRequired.en)}</small>}<button className="btn" disabled={isSubmitting}>{isSubmitting?t(copy.forms.preparing.bn,copy.forms.preparing.en):t(copy.forms.prepareApplication.bn,copy.forms.prepareApplication.en)}</button></form>
}
export function AdmissionProgress({whatsappUrl,t}:{whatsappUrl:string;t:Translate}){
 const steps=[
  {title:t("আবেদন ফর্ম পূরণ","Complete the application form"),description:t(copy.forms.applicationPrepared.bn,copy.forms.applicationPrepared.en),complete:true},
  {title:t("আবেদন প্রস্তুত","Application prepared"),description:t(copy.forms.whatsappPrepared.bn,copy.forms.whatsappPrepared.en),complete:true},
  {title:t("আবেদন পাঠান","Send application"),description:t(copy.forms.sendApplication.bn,copy.forms.sendApplication.en),complete:false},
 ];
 return <section className="panel form admission-progress" aria-labelledby="admission-progress-title">
  <div className="admission-progress-heading"><h1 id="admission-progress-title">{t(copy.forms.admissionTitle.bn,copy.forms.admissionTitle.en)}</h1><p>{t(copy.forms.oneStepLeft.bn,copy.forms.oneStepLeft.en)}</p></div>
  <ol className="admission-steps">{steps.map((step,index)=><li className={`admission-step${step.complete?" is-complete":index===2?" is-current":""}`} key={step.title}>
   <span className="admission-step-icon" aria-hidden="true">{step.complete?<Check size={19} strokeWidth={3}/>:<span/>}</span>
   <div><h3>{step.title}</h3><p>{step.description}</p></div>
  </li>)}</ol>
  <a className="btn admission-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="admission-whatsapp-icon" aria-hidden="true"><MessageCircle size={23}/><Phone size={11}/></span><span>{t(copy.forms.sendOnWhatsApp.bn,copy.forms.sendOnWhatsApp.en)}</span><ArrowRight className="admission-arrow" size={20}/></a>
  <p className="admission-send-note">{t(copy.forms.sendNote.bn,copy.forms.sendNote.en)}</p>
 </section>
}
export function ContactForm({configured,whatsapp,t}:{configured:boolean;whatsapp:string;t:Translate}){
 const [msg,setMsg]=useState("");const [busy,setBusy]=useState(false);const token=useRef("");
 if(!configured)return <a className="btn" href={whatsapp}>{t(copy.contact.whatsapp.bn,copy.contact.whatsapp.en)}</a>;
 return <form className="panel form" onSubmit={async e=>{e.preventDefault();setBusy(true);const f=new FormData(e.currentTarget);try{token.current||=crypto.randomUUID();await post("contact",{name:f.get("name"),phone:f.get("phone"),message:f.get("message"),consent:f.get("consent")==="on",token:token.current});setMsg(t(copy.forms.sent.bn,copy.forms.sent.en))}catch{setMsg(t(copy.forms.submitFailed.bn,copy.forms.submitFailed.en))}finally{setBusy(false)}}}><h2>{t(copy.forms.contactTitle.bn,copy.forms.contactTitle.en)}</h2><label>{t(copy.forms.name.bn,copy.forms.name.en)}<input name="name" required/></label><label>{t(copy.forms.phone.bn,copy.forms.phone.en)}<input name="phone" required/></label><label>{t(copy.forms.messageLabel.bn,copy.forms.messageLabel.en)}<textarea name="message" required/></label><label className="check"><input type="checkbox" name="consent" required/> {t("যোগাযোগের জন্য তথ্য ব্যবহারে সম্মতি দিচ্ছি।","I consent to the use of my information for contact purposes.")}</label><button className="btn" disabled={busy}>{t(copy.forms.submit.bn,copy.forms.submit.en)}</button><p role="status">{msg}</p></form>
}
const fields:Record<string,string[]>={courses:["slug","name","en","subjectsBn","subjectsEn","descriptionBn","descriptionEn","benefitsBn","benefitsEn"],teachers:["slug","name","subjectBn","subjectEn","qualificationBn","qualificationEn","bio","bioEn","photo"],routine:["slug","class","dayBn","dayEn","time","subjectBn","subjectEn","teacherBn","teacherEn"],notices:["slug","title","titleEn","date","categoryBn","categoryEn","descriptionBn","descriptionEn"],testimonials:["slug","name","class","feedback","feedbackEn","verified"],settings:["slug","address","addressEn","phone","phone2","whatsapp","mapUrl","tagline","taglineEn"]};
const adminSections:Record<string,[string,string]>={applications:["আবেদনসমূহ","Applications"],inquiries:["জিজ্ঞাসা","Inquiries"],courses:["কোর্স","Courses"],teachers:["শিক্ষকবৃন্দ","Teachers"],routine:["রুটিন","Routine"],notices:["নোটিশ","Notices"],testimonials:["মতামত","Testimonials"],settings:["সেটিংস","Settings"]};
const adminFields:Record<string,[string,string]>={slug:["স্লাগ","Slug"],name:["বাংলা নাম","Name (Bangla)"],en:["ইংরেজি নাম","Name (English)"],title:["বাংলা শিরোনাম","Title (Bangla)"],titleEn:["ইংরেজি শিরোনাম","Title (English)"],subjectsBn:["বাংলা বিষয়সমূহ","Subjects (Bangla)"],subjectsEn:["ইংরেজি বিষয়সমূহ","Subjects (English)"],descriptionBn:["বাংলা বিবরণ","Description (Bangla)"],descriptionEn:["ইংরেজি বিবরণ","Description (English)"],benefitsBn:["বাংলা সুবিধাসমূহ","Benefits (Bangla)"],benefitsEn:["ইংরেজি সুবিধাসমূহ","Benefits (English)"],subjectBn:["বাংলা বিষয়","Subject (Bangla)"],subjectEn:["ইংরেজি বিষয়","Subject (English)"],qualificationBn:["বাংলা যোগ্যতা","Qualification (Bangla)"],qualificationEn:["ইংরেজি যোগ্যতা","Qualification (English)"],bio:["বাংলা পরিচিতি","Biography (Bangla)"],bioEn:["ইংরেজি পরিচিতি","Biography (English)"],photo:["ছবি","Photo"],class:["শ্রেণি","Class"],dayBn:["বাংলা বার","Day (Bangla)"],dayEn:["ইংরেজি বার","Day (English)"],time:["সময়","Time"],teacherBn:["বাংলা শিক্ষক","Teacher (Bangla)"],teacherEn:["ইংরেজি শিক্ষক","Teacher (English)"],date:["তারিখ","Date"],categoryBn:["বাংলা বিভাগ","Category (Bangla)"],categoryEn:["ইংরেজি বিভাগ","Category (English)"],feedback:["বাংলা মতামত","Feedback (Bangla)"],feedbackEn:["ইংরেজি মতামত","Feedback (English)"],verified:["যাচাইকৃত","Verified"],address:["বাংলা ঠিকানা","Address (Bangla)"],addressEn:["ইংরেজি ঠিকানা","Address (English)"],phone:["ফোন","Phone"],phone2:["বিকল্প ফোন","Alternate phone"],whatsapp:["WhatsApp নম্বর","WhatsApp number"],mapUrl:["মানচিত্রের লিংক","Map URL"],tagline:["বাংলা স্লোগান","Tagline (Bangla)"],taglineEn:["ইংরেজি স্লোগান","Tagline (English)"]};
const statusLabels:Record<string,[string,string]>={New:["নতুন","New"],Contacted:["যোগাযোগ করা হয়েছে","Contacted"],Enrolled:["ভর্তি হয়েছে","Enrolled"],Cancelled:["বাতিল","Cancelled"]};
function adminLabel(t:Translate,labels:Record<string,[string,string]>,key:string){
 const pair=labels[key]||[key,key];
 return t(pair[0],pair[1]);
}
export function Admin({section,t}:{section:string;t:Translate}){
 const [query,setQuery]=useState("");const [statusFilter,setStatusFilter]=useState("all");
 const [logged,setLogged]=useState(false),[rows,setRows]=useState<Record<string,string>[]>([]),[edit,setEdit]=useState<Record<string,string>>({}),[msg,setMsg]=useState("");
 const load=async()=>{const r=await fetch("/api/"+section);if(r.ok){setRows(await r.json());setLogged(true)}else setLogged(false)};
 useEffect(()=>{void load()},[section]);
 async function action(path:string,b:unknown){try{await post(path,b);setMsg(t("সংরক্ষিত হয়েছে","Saved"));await load()}catch{setMsg(t(copy.forms.saveFailed.bn,copy.forms.saveFailed.en))}}
 if(!logged)return <form className="panel form" onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget);await action("login",{email:f.get("email"),password:f.get("password")})}}><h1>{t("অ্যাডমিন লগইন","Admin login")}</h1><label>{t("ইমেইল","Email")}<input name="email" type="email" required/></label><label>{t("পাসওয়ার্ড","Password")}<input name="password" type="password" required/></label><button className="btn">{t("লগইন","Login")}</button><p>{msg}</p></form>;
 const app=section==="applications"||section==="inquiries";
 const exportCSV=()=>{const keys=["ref","student","guardian","phone","class","course","school","address","message","status"];const cell=(v:string)=>'"'+String(v||"").replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"';const csv=[keys.join(","),...rows.map(r=>keys.map(k=>cell(r[k])).join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv"}));a.download="applications.csv";a.click();URL.revokeObjectURL(a.href)};
 return <><h1>{t("অ্যাডমিন ড্যাশবোর্ড","Admin dashboard")}</h1><div className="actions">{["applications","inquiries","courses","teachers","routine","notices","testimonials","settings"].map(s=><Link key={s} className="btn outline" href={"/admin/"+s}>{adminLabel(t,adminSections,s)}</Link>)}<button className="btn" onClick={()=>action("seed",{})}>{t("প্রাথমিক তথ্য যোগ করুন","Seed initial content")}</button><button className="btn outline" onClick={async()=>{await post("logout",{});setLogged(false)}}>{t("লগআউট","Logout")}</button></div><h2>{adminLabel(t,adminSections,section)}</h2><p role="status">{msg}</p>{section==="applications"&&<button className="btn" onClick={exportCSV}>{t("CSV ডাউনলোড","Export CSV")}</button>}
 {app?<div className="form"><input placeholder={t("আবেদন খুঁজুন","Search applications")} value={query} onChange={e=>setQuery(e.target.value)}/><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option value="all">{t("সব অবস্থা","All statuses")}</option>{["New","Contacted","Enrolled","Cancelled"].map(s=><option key={s} value={s}>{adminLabel(t,statusLabels,s)}</option>)}</select>{rows.filter(r=>(statusFilter==="all"||r.status===statusFilter)&&[r.student,r.guardian,r.phone,r.ref,r.name].some(v=>(v||"").toLowerCase().includes(query.toLowerCase()))).map(r=><div className="panel" key={r._id}><p>{t("রেফারেন্স","Ref")}: {r.ref} · {r.student||r.name} · {r.phone} · {r.class}</p><p>{r.school} {r.guardian} {r.message}</p><select value={r.status} onChange={e=>action("manage",{collection:section,id:r._id,status:e.target.value})}>{["New","Contacted","Enrolled","Cancelled"].map(s=><option key={s} value={s}>{adminLabel(t,statusLabels,s)}</option>)}</select></div>)}</div>:<><form className="panel form" onSubmit={async e=>{e.preventDefault();await action("manage",{collection:section,item:edit});setEdit({})}}>{(fields[section]||[]).map(k=><label key={k}>{adminLabel(t,adminFields,k)}<input required={k==="slug"} value={edit[k]||""} onChange={e=>setEdit({...edit,[k]:e.target.value})}/></label>)}<button className="btn">{t("সংরক্ষণ","Save")}</button><button type="button" className="btn outline" onClick={()=>setEdit({})}>{t("মুছুন","Clear")}</button></form>{rows.map(r=><div className="panel" key={r.slug}><strong>{r.name||r.title||r.slug}</strong><div className="actions"><button className="btn outline" onClick={()=>setEdit(r)}>{t("সম্পাদনা","Edit")}</button>{section!=="settings"&&<button className="btn outline" onClick={()=>{if(confirm(t("এই তথ্যটি সরাতে চান?","Remove this item?")))void action("manage",{collection:section,slug:r.slug,remove:true})}}>{t("সরান","Remove")}</button>}</div></div>)}</>}</>
}
