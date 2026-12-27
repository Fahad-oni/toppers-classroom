import {MongoClient} from "mongodb";
import {initial,collections,Collection,Item} from "./data";
let client:Promise<MongoClient>|undefined;
export async function db(){if(!process.env.MONGODB_URI)throw Error("Database not configured"); client??=new MongoClient(process.env.MONGODB_URI).connect();return (await client).db(process.env.MONGODB_DB||"toppers");}
export async function items(c:Collection):Promise<Item[]>{if(!process.env.MONGODB_URI)return initial[c] as Item[];const d=await db(); const rows=await d.collection(c).find({}).toArray();return rows.map(({_id,...r})=>r) as Item[];}
export async function seed(){const d=await db();for(const c of collections){for(const r of initial[c]){await d.collection(c).updateOne({slug:r.slug},{$setOnInsert:r},{upsert:true});}}}
export async function settings(){return (await items("settings"))[0]||initial.settings[0];}
