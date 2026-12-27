import {getIronSession} from "iron-session";
import {cookies} from "next/headers";
export async function session(){if(!process.env.SESSION_PASSWORD||process.env.SESSION_PASSWORD.length<32)throw Error("Configure SESSION_PASSWORD");return getIronSession<{admin?:boolean}>(await cookies(),{password:process.env.SESSION_PASSWORD,cookieName:"toppers_admin",cookieOptions:{secure:process.env.NODE_ENV==="production",httpOnly:true,sameSite:"lax",path:"/"}});}
export async function admin(){try{return (await session()).admin===true}catch{return false}}
