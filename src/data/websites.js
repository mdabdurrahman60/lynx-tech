// DEMO DATA: replace with real listings. Set demoUrl to a live demo link.
const rows=`northbridge|Northbridge|business|199|2026-11-02|1
cartwell|Cartwell|ecommerce|449|2026-12-10|1
frameline|Frameline|portfolio|129|2026-09-15|0
saffron-table|Saffron Table|restaurant|179|2026-12-01|1
studio-vector|Studio Vector|agency|249|2026-10-20|0
keystone-homes|Keystone Homes|real-estate|329|2026-11-18|1
campus-core|Campus Core|education|379|2026-08-30|0
launchpad|Launchpad|landing|99|2026-12-18|0`;
export const websites=rows.split('\n').map(r=>{const[slug,name,category,price,added,f]=r.split('|');return{slug,name,category,price:+price,added,featured:f==='1',demoUrl:'',
short:`A demo ${name} design, ready to adapt to your brand.`,
description:`${name} is sample listing content. It illustrates how a ready-made website can be presented, with pages, sections and styling that can be customized to your business.`,
features:['Responsive layout','Contact enquiry form','SEO-friendly structure','Editable content sections'],tech:['React','Vite','Tailwind CSS']}});
