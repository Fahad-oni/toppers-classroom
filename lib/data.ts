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
export const features=["দুর্বল শিক্ষার্থীদের জন্য বিশেষ সহযোগিতা","নিয়মিত Class Test ও মূল্যায়ন","পরীক্ষার আগে বিশেষ প্রস্তুতি","SSC পরীক্ষার্থীদের জন্য Extra Care","পড়াশোনার অগ্রগতি পর্যবেক্ষণ","শিক্ষার্থী ও অভিভাবকদের সঙ্গে নিয়মিত যোগাযোগ"];
export const faqs=[["কোন কোন শ্রেণিতে ভর্তি নেওয়া হয়?","৬ষ্ঠ থেকে ১০ম শ্রেণির শিক্ষার্থীদের জন্য একাডেমিক প্রস্তুতি রয়েছে।"],["কোন কোন বিষয় পড়ানো হয়?","৬ষ্ঠ–৮ম শ্রেণিতে সকল বিষয় এবং ৯ম–১০ম শ্রেণিতে বিজ্ঞান বিভাগ, সাধারণ গণিত, ইংরেজি ও সাধারণ বিজ্ঞান।"],["নিয়মিত পরীক্ষা নেওয়া হয় কি?","হ্যাঁ, সাপ্তাহিক ও অধ্যায়ভিত্তিক পরীক্ষা এবং মূল্যায়নের ব্যবস্থা রয়েছে।"],["SSC পরীক্ষার্থীদের জন্য বিশেষ ব্যবস্থা আছে কি?","SSC পরীক্ষার্থীদের জন্য Extra Care ও পরীক্ষার আগে বিশেষ প্রস্তুতি রয়েছে।"],["ভর্তি হতে কী করতে হবে?","ভর্তি ফর্ম পূরণ করুন অথবা ফোনে যোগাযোগ করুন।"],["কোচিংয়ের ঠিকানা কোথায়?","কালামৃধা হাসপাতালের পাশে, কালামৃধা, ভাঙ্গা, ফরিদপুর।"],["ভর্তি ফি কত?","ফি ও বিস্তারিত জানতে যোগাযোগ করুন।"]];
