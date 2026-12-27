import {notFound} from "next/navigation";
import {items,settings} from "../../lib/db";
import Site from "../../components/Site";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{route?:string[]}>}){
 const path=(await params).route||[];const [page,slug]=path;
 const valid=["about","courses","teachers","routine","notices","admission","contact","admin"];
 if(path.length>2||page&&!valid.includes(page))notFound();
 if(slug&&!["courses","notices","admin"].includes(page))notFound();
 const data={courses:await items("courses"),teachers:await items("teachers"),routine:await items("routine"),notices:await items("notices"),testimonials:(await items("testimonials")).filter(x=>x.verified==="yes"),settings:await settings()};
 if(page==="courses"&&slug&&!data.courses.some(x=>x.slug===slug)||page==="notices"&&slug&&!data.notices.some(x=>x.slug===slug))notFound();
 if(page==="admin"&&slug&&!["applications","courses","teachers","routine","notices","settings","testimonials","inquiries"].includes(slug))notFound();
 return <Site data={data} page={page||"home"} slug={slug||""} configured={!!process.env.MONGODB_URI}/>;
}
