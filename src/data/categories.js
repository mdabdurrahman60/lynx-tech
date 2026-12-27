const rows=`business|Business|Company profile and service pages for customer enquiries.|215
ecommerce|E-commerce|Product catalogue, cart and checkout flows for online selling.|265
portfolio|Portfolio|Project, profile and contact pages for professional work.|330
restaurant|Restaurant|Menu, opening hours and customer enquiry pages.|20
agency|Agency|Services, work samples and enquiry pages.|285
real-estate|Real Estate|Property information, listing structure and enquiry paths.|160
education|Educational|Courses, admissions, notices and contact pages.|200
landing|Landing Pages|One focused page for a single offer or campaign.|250
blog|Blog & News|Article categories, publication and search structure.|5
personal|Personal|A focused profile and contact page.|300
healthcare|Healthcare|Services, doctor profiles and appointment request paths.|180
travel|Travel & Tourism|Tour, destination and customer enquiry pages.|35`;
export const categories=rows.split('\n').map(r=>{const[id,name,text,hue]=r.split('|');return{id,name,text,hue:+hue}});
export const catOf=id=>categories.find(c=>c.id===id);
