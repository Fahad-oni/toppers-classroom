import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={title:{default:"Toppers Classroom | ভাঙ্গা",template:"%s | Toppers Classroom"},description:"৬ষ্ঠ থেকে ১০ম শ্রেণির একাডেমিক প্রস্তুতি, নিয়মিত পরীক্ষা ও ব্যক্তিগত যত্ন। ভাঙ্গা, ফরিদপুর।",openGraph:{title:"Toppers Classroom",description:"সাফল্যের পথে তোমার বিশ্বস্ত শিক্ষাসঙ্গী",type:"website"}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="bn"><body>{children}</body></html>}
