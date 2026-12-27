import {NextRequest,NextResponse} from "next/server";
import {randomUUID} from "crypto";
import {ObjectId} from "mongodb";
import bcrypt from "bcryptjs";
import {z} from "zod";
import {db,seed} from "../../../lib/db";
import {admin,session} from "../../../lib/auth";
import {collections} from "../../../lib/data";
import {application,contact} from "../../../lib/validation";
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status});
async function limit(req:NextRequest,key:string){const d=await db();const ip=(req.headers.get("x-forwarded-for")||"local").split(",")[0].trim();const bucket=key+":"+ip+":"+Math.floor(Date.now()/600000);const r=await d.collection("limits").findOneAndUpdate({_id:bucket as unknown as ObjectId},{$inc:{count:1},$setOnInsert:{expires:new Date(Date.now()+1200000)}},{upsert:true,returnDocument:"after"});return (r?.count||0)<=10;}
export async function POST(req:NextRequest,ctx:{params:Promise<{path:string[]}>}){try{
 const path=(await ctx.params).path.join("/");
 const origin=req.headers.get("origin");if(origin&&origin!==req.nextUrl.origin)return reply({error:"Invalid origin"},403);
 const b=await req.json();
 if(path==="login"){if(!await limit(req,"login"))return reply({error:"Please try later"},429);if(!process.env.ADMIN_PASSWORD_HASH||b.email!==process.env.ADMIN_EMAIL||typeof b.password!=="string"||!await bcrypt.compare(b.password,process.env.ADMIN_PASSWORD_HASH))return reply({error:"Invalid credentials"},401);const s=await session();s.admin=true;await s.save();return reply({ok:true});}
 if(path==="logout"){const s=await session();s.destroy();return reply({ok:true});}
 if(path==="admission"||path==="contact"){
 if(!await limit(req,path))return reply({error:"অনুগ্রহ করে পরে চেষ্টা করুন"},429);
 const parsed=(path==="admission"?application:contact).safeParse(b);if(!parsed.success)return reply({error:"তথ্যগুলো সঠিকভাবে পূরণ করুন"},400);
 const d=await db();const token=z.string().uuid().parse(b.token);const ref="TC-"+randomUUID().slice(0,8).toUpperCase();
 const coll=d.collection(path==="admission"?"applications":"inquiries");
 await coll.updateOne({token},{$setOnInsert:{...parsed.data,token,ref,status:"New",createdAt:new Date()}},{upsert:true});const row=await coll.findOne({token});return reply({ok:true,ref:row?.ref});}
 if(!await admin())return reply({error:"Unauthorized"},401);
 const d=await db();if(path==="seed"){await seed();return reply({ok:true});}
 if(path==="manage"){
 const c=z.enum(["courses","teachers","routine","notices","testimonials","settings","applications","inquiries"]).parse(b.collection);
 if(c==="applications"||c==="inquiries"){const id=new ObjectId(b.id);const status=z.enum(["New","Contacted","Enrolled","Cancelled"]).parse(b.status);await d.collection(c).updateOne({_id:id},{$set:{status}});return reply({ok:true});}
 if(b.remove){if(c==="settings")return reply({error:"Cannot remove settings"},400);await d.collection(c).deleteOne({slug:z.string().parse(b.slug)});return reply({ok:true});}
 const fields:Record<string,string[]>={courses:["slug","name","en","subjectsBn","subjectsEn","descriptionBn","descriptionEn","benefitsBn","benefitsEn"],teachers:["slug","name","subjectBn","subjectEn","qualificationBn","qualificationEn","bio","bioEn","photo"],routine:["slug","class","dayBn","dayEn","time","subjectBn","subjectEn","teacherBn","teacherEn"],notices:["slug","title","titleEn","date","categoryBn","categoryEn","descriptionBn","descriptionEn"],testimonials:["slug","name","class","feedback","feedbackEn","verified"],settings:["slug","address","addressEn","phone","phone2","whatsapp","mapUrl","tagline","taglineEn"]};
 const obj:Record<string,string>={};for(const f of fields[c]){if(typeof b.item?.[f]==="string")obj[f]=b.item[f].slice(0,3000);}
 if(!obj.slug||!/^[a-z0-9-]+$/.test(obj.slug))return reply({error:"Invalid slug"},400);
 if(c==="settings"&&obj.slug!=="main")return reply({error:"Use main"},400);
 if(obj.mapUrl&&!/^https:\/\//.test(obj.mapUrl))return reply({error:"Use HTTPS URL"},400);
 await d.collection(c).updateOne({slug:obj.slug},{$set:obj},{upsert:true});return reply({ok:true});}
 return reply({error:"Not found"},404);
 }catch{return reply({error:"অনুরোধ সম্পন্ন হয়নি। সার্ভার কনফিগারেশন ও তথ্য যাচাই করুন।"},500)}}
export async function GET(req:NextRequest,ctx:{params:Promise<{path:string[]}>}){if(!await admin())return reply({error:"Unauthorized"},401);try{const c=(await ctx.params).path[0];if(![...collections,"applications","inquiries"].includes(c as never))return reply({error:"Not found"},404);const rows=await (await db()).collection(c).find({}).limit(5000).toArray();return reply(rows);}catch{return reply({error:"Database unavailable"},500)}}
