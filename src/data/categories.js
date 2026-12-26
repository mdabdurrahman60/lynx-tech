const rows=`business|Business|Present your company and win enquiries.|215
ecommerce|E-commerce|Sell products with a clear shopping flow.|265
portfolio|Portfolio|Show your work and skills.|330
restaurant|Restaurant|Menus, hours and reservations.|20
agency|Agency|Showcase services and projects.|285
real-estate|Real Estate|List and present properties.|160
education|Educational|Courses, admissions and notices.|200
landing|Landing Pages|One focused page for one offer.|250
blog|Blog & News|Publish articles in clear categories.|5
personal|Personal|A home for your name online.|300
healthcare|Healthcare|Services, doctors and appointments.|180
travel|Travel & Tourism|Present tours and destinations.|35`;
export const categories=rows.split('\n').map(r=>{const[id,name,text,hue]=r.split('|');return{id,name,text,hue:+hue}});
export const catOf=id=>categories.find(c=>c.id===id);
