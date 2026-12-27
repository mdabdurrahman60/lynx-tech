import {useState} from 'react';import {useSearchParams} from 'react-router-dom';import {LayoutGrid,List} from 'lucide-react';
import {SEO,WebsiteCard} from '../components/ui';import {websites} from '../data/websites';import {categories} from '../data/categories';
const ranges={all:[0,1e9],low:[0,11999],mid:[12000,17999],high:[18000,1e9]};
const sorts={name:(a,b)=>a.name.localeCompare(b.name),up:(a,b)=>a.price-b.price,down:(a,b)=>b.price-a.price};
export default function Websites(){const[params,setParams]=useSearchParams(),cat=params.get('category')||'all';
const[q,setQ]=useState(''),[range,setRange]=useState('all'),[sort,setSort]=useState('name'),[list,setList]=useState(false);
const items=websites.filter(w=>w.name.toLowerCase().includes(q.trim().toLowerCase())&&(cat==='all'||w.category===cat)&&w.price>=ranges[range][0]&&w.price<=ranges[range][1]).sort(sorts[sort]);
const reset=()=>{setQ('');setRange('all');setParams({})};
return <section className="sec"><SEO title="Explore website concepts" desc="Browse original website concepts by category and starting price."/><h1 className="text-4xl md:text-5xl">Explore website concepts</h1><p className="mt-2 text-ink/60">Original design concepts only. These are not live products or third-party websites.</p>
<div className="my-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]"><input className="field" aria-label="Search by name" placeholder="Search by name" value={q} onChange={e=>setQ(e.target.value)}/>
<select className="field" aria-label="Category" value={cat} onChange={e=>setParams(e.target.value==='all'?{}:{category:e.target.value})}><option value="all">All categories</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>
<select className="field" aria-label="Price range" value={range} onChange={e=>setRange(e.target.value)}><option value="all">Any price</option><option value="low">Under ৳12,000</option><option value="mid">৳12,000 to ৳17,999</option><option value="high">৳18,000 and up</option></select>
<select className="field" aria-label="Sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="name">Name</option><option value="up">Price: low to high</option><option value="down">Price: high to low</option></select>
<button className="ghost" aria-label={list?'Grid view':'List view'} onClick={()=>setList(!list)}>{list?<LayoutGrid size={18}/>:<List size={18}/>}</button></div>
{items.length?<div className={`grid gap-5 ${list?'':'sm:grid-cols-2 lg:grid-cols-3'}`}>{items.map(w=><WebsiteCard key={w.slug} w={w} list={list}/>)}</div>:<div className="card text-center"><p className="mb-4">No websites match these filters.</p><button className="btn" onClick={reset}>Clear filters</button></div>}</section>}
