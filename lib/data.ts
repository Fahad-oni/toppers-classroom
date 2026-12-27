import {WHATSAPP_NUMBER} from "./config";

export const initial = {
 courses:[
 {slug:"class-6-8",name:"৬ষ্ঠ–৮ম শ্রেণি",en:"Classes 6–8",subjectsBn:"সকল বিষয়",subjectsEn:"All subjects",descriptionBn:"নিয়মিত একাডেমিক প্রস্তুতি ও ভিত্তি মজবুত করার পাঠদান।",descriptionEn:"Regular academic instruction to strengthen core foundations.",benefitsBn:"নিয়মিত পাঠদান, ব্যক্তিগত যত্ন",benefitsEn:"Regular instruction and individual care"},
 {slug:"class-9-10",name:"৯ম–১০ম শ্রেণি",en:"Classes 9–10",subjectsBn:"বিজ্ঞান বিভাগ, সাধারণ গণিত, ইংরেজি, সাধারণ বিজ্ঞান",subjectsEn:"Science group, General Mathematics, English, General Science",descriptionBn:"বিজ্ঞান বিভাগ ও SSC পরীক্ষার একাডেমিক প্রস্তুতি।",descriptionEn:"Academic preparation for the Science group and SSC examinations.",benefitsBn:"নিয়মিত পরীক্ষা, SSC Extra Care",benefitsEn:"Regular assessments and extra care for SSC candidates"}],
 teachers:[{slug:"sajib-ahmed",name:"Sajib Ahmed",subjectBn:"গণিত",subjectEn:"Mathematics",qualificationBn:"গণিতে স্নাতক (সম্মান)",qualificationEn:"Mathematics (Honours)",bio:"গণিত বিষয়ে পাঠদান করেন।",bioEn:"Teaches Mathematics."},{slug:"maruf-islam",name:"Maruf Islam",subjectBn:"পদার্থবিজ্ঞান",subjectEn:"Physics",qualificationBn:"পদার্থবিজ্ঞানে স্নাতক (সম্মান)",qualificationEn:"Physics (Honours)",bio:"পদার্থবিজ্ঞানে পাঠদান করেন।",bioEn:"Teaches Physics."}],
 routine:[],notices:[],testimonials:[],
 settings:[{slug:"main",address:"কালামৃধা হাসপাতালের পাশে, কালামৃধা, ভাঙ্গা, ফরিদপুর।",addressEn:"Beside Kalamridha Hospital, Kalamridha, Bhanga, Faridpur.",phone:"01727649039",phone2:"01405936811",whatsapp:WHATSAPP_NUMBER,mapUrl:"",tagline:"সাফল্যের পথে তোমার বিশ্বস্ত শিক্ষাসঙ্গী",taglineEn:"Your trusted companion on the path to success"}]
};
export type Item = Record<string,string>;
export type Collection = keyof typeof initial;
export const collections = Object.keys(initial) as Collection[];
export const classes=["6","7","8","9","10"];
