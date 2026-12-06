const translations={hi:{navServices:"सेवाएँ",navProducts:"प्रोडक्ट",navWork:"हमारा तरीका",navContact:"बात करें ↗",eyebrow:"स्वतंत्र डिजिटल स्टूडियो",heroTitle:'आइडिया से <span>डिजिटल हकीकत तक।</span>',heroLead:"हम उपयोगी वेबसाइट, मोबाइल अनुभव और बिज़नेस टूल बनाते हैं, जो आपके काम को आगे बढ़ाने में मदद करते हैं।",startProject:"प्रोजेक्ट शुरू करें",exploreProducts:"प्रोडक्ट देखें ↓",heroNote:"सोच-समझकर डिज़ाइन। काम की टेक्नोलॉजी। असली नतीजे।",introTitle:'टेक्नोलॉजी ज़िंदगी को <em>आसान बनाए।</em>',introText:"Nexora एक डिजिटल ब्रांड है जो साफ़, भरोसेमंद और आसान डिजिटल समाधान बनाता है — बिज़नेस वेबसाइट से लेकर आपके काम के अनुसार बने टूल तक।",servicesTitle:"आपके अगले कदम के लिए तैयार।",servicesSub:"असली ज़रूरतों के हिसाब से डिजिटल सेवाएँ।",service1:"वेबसाइट",service1d:"तेज़ और मोबाइल-फ्रेंडली वेबसाइट, जो आपके काम को समझाए और ग्राहकों को अगला कदम लेने में मदद करे।",service2:"ऐप और PWA",service2d:"मोबाइल-फर्स्ट अनुभव जो फोन और अलग-अलग स्क्रीन पर अच्छे से काम करें।",service3:"बिज़नेस सॉफ्टवेयर",service3d:"प्रोडक्ट, ग्राहक, बुकिंग और रोज़ के काम संभालने के आसान सिस्टम।",productsTitle:"रोज़ के काम के लिए बनाए जा रहे हैं।",productsSub:"हमारे प्रोडक्ट अभी विकास के विचार/कॉन्सेप्ट हैं। शुरुआती जानकारी या अपने बिज़नेस के लिए वर्ज़न पूछें।",shopDesc:"प्रोडक्ट, ऑर्डर और ग्राहक रिकॉर्ड के लिए दुकान मैनेजमेंट कॉन्सेप्ट।",classDesc:"स्टूडेंट, क्लास और रोज़ के रिकॉर्ड व्यवस्थित करने का स्कूल सिस्टम कॉन्सेप्ट।",productDisclaimer:"नोट: ये प्रोडक्ट कॉन्सेप्ट हैं, जारी सॉफ्टवेयर नहीं। ऑर्डर से पहले फीचर और उपलब्धता तय होगी।",approachTitle:'साफ़ कदम।<br><em>बिना बेवजह की उलझन।</em>',approachText:"हर प्रोजेक्ट समस्या समझने से शुरू होता है। फिर काम का दायरा तय करके निर्माण शुरू होता है।",step1:"समझना",step1d:"हमें बताएं कि आपको क्या चाहिए और किसके लिए।",step2:"योजना",step2d:"फीचर, समय और काम का दायरा तय करेंगे।",step3:"बनाना",step3d:"तय समाधान बनाएँगे और प्रगति साझा करेंगे।",step4:"लॉन्च और सुधार",step4d:"टेस्ट, लॉन्च और आगे के सुधार पर बात करेंगे।",contactTitle:'कोई आइडिया है?<br><em>उसे उपयोगी बनाते हैं।</em>',contactText:"अपने प्रोजेक्ट के बारे में बताएं। हम अगला साफ़ कदम सुझाएँगे।",replyNote:"दुनिया भर से प्रोजेक्ट पूछताछ का स्वागत है।",nameLabel:"आपका नाम",serviceLabel:"आपको क्या चाहिए?",chooseOption:"सेवा चुनें",detailsLabel:"अपने आइडिया के बारे में बताएं",sendEnquiry:"पूछताछ तैयार करें ↗",formNote:"फॉर्म भरने के बाद WhatsApp या Email चुनकर पूछताछ भेजें। इस वेबसाइट पर आपकी जानकारी सेव नहीं होती।",footer:"आने वाले कल के लिए तैयार।"},en:{}};
const toggle=document.getElementById("langToggle");
const originals=new Map();
document.querySelectorAll("[data-i18n]").forEach(el=>originals.set(el,el.innerHTML));
let hindi=false;
toggle.addEventListener("click",()=>{hindi=!hindi;document.documentElement.lang=hindi?"hi":"en";toggle.textContent=hindi?"English":"हिन्दी";document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.innerHTML=hindi&&translations.hi[key]?translations.hi[key]:originals.get(el)});});
const menu=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"✕":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰"}));
document.getElementById("year").textContent=new Date().getFullYear();
const API_BASE="https://nexora-api.nexora-digital-hq-2026.workers.dev";
const form=document.getElementById("contactForm");
let pending=null;
form.addEventListener("submit",e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const d=new FormData(form);
 pending={name:d.get("name"),email:d.get("email"),service:d.get("service"),details:d.get("details"),website:d.get("website")||""};
 const message="NEXORA PROJECT ENQUIRY\\n\\nName: "+pending.name+"\\nEmail: "+pending.email+"\\nService: "+pending.service+"\\n\\nProject details:\\n"+pending.details;
 const encoded=encodeURIComponent(message);
 document.getElementById("sendWhatsApp").href="https://wa.me/919277305904?text="+encoded;
 document.getElementById("sendEmail").href="mailto:kitasupport21@gmail.com?subject="+encodeURIComponent("Nexora project enquiry")+"&body="+encoded;
 document.getElementById("sendOptions").hidden=false;
 document.getElementById("formNote").textContent="Your enquiry is ready. Choose WhatsApp or Email. It will also be saved securely for Nexora to review.";
 document.getElementById("sendOptions").scrollIntoView({behavior:"smooth",block:"nearest"});
});
async function saveEnquiry(){
 if(!pending)return;
 const response=await fetch(API_BASE+"/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(pending)});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data.error||"Enquiry could not be saved");
 return data;
}
let saving=false;
for(const id of ["sendWhatsApp","sendEmail"]){
 const link=document.getElementById(id);
 link.addEventListener("click",async e=>{
  if(!pending||saving)return;
  e.preventDefault();
  saving=true;
  const destination=link.href;
  const links=[document.getElementById("sendWhatsApp"),document.getElementById("sendEmail")];
  links.forEach(item=>{item.setAttribute("aria-disabled","true");item.style.pointerEvents="none";item.style.opacity=".6";});
  let saved=false;
  try{
   await saveEnquiry();
   saved=true;
   document.getElementById("formNote").textContent="Enquiry saved successfully. Review the prepared message and press Send in your chosen app.";
  }catch(err){
   document.getElementById("formNote").textContent="The enquiry could not be saved right now. Your prepared message will still open; please press Send to contact Nexora.";
   console.error("Nexora enquiry save failed:",err);
  }finally{
   pending=null;
   saving=false;
   links.forEach(item=>{item.removeAttribute("aria-disabled");item.style.pointerEvents="";item.style.opacity="";});
  }
  window.location.href=destination;
 });
}
