import emailjs from '@emailjs/browser';
import {useRef,useState} from 'react';
import {emailjsConfig,getMissingEmailjsConfig} from '../config/emailjs';
import {site} from '../data/site';

export default function InquiryForm({fields,initial={},emailjsEnabled=false,emailjsTemplate='contact'}) {
  const [v,setV]=useState(initial),[err,setErr]=useState({}),[draft,setDraft]=useState(''),[status,setStatus]=useState('idle');
  const sending=useRef(false);

  const submit=async e=>{
    e.preventDefault();
    if(v.website||sending.current)return;

    const x={};
    fields.forEach(([k,l])=>{
      const s=(v[k]||'').trim();
      if(!s)x[k]=`Enter ${l.toLowerCase()}.`;
      else if(k==='email'&&!/^\S+@\S+\.\S+$/.test(s))x[k]='Enter a valid email address.';
      else if(k==='phone'&&!/^[+\d][\d\s()-]{6,}$/.test(s))x[k]='Enter a valid phone number.';
    });
    setErr(x);
    if(Object.keys(x).length){setDraft('');setStatus('idle');return}

    if(!emailjsEnabled){
      const body=fields.map(([k,l])=>`${l}: ${v[k]}`).join('\n');
      setDraft(`mailto:${site.email}?subject=${encodeURIComponent(v.subject||'Website request')}&body=${encodeURIComponent(body)}`);
      return;
    }

    const missing=getMissingEmailjsConfig(emailjsTemplate);
    console.info('EmailJS configuration availability:',{
      form:emailjsTemplate,
      serviceAvailable:!!emailjsConfig.serviceId,
      publicKeyAvailable:!!emailjsConfig.publicKey,
      contactTemplateAvailable:!!emailjsConfig.templateId,
      requestTemplateAvailable:!!emailjsConfig.requestTemplateId,
      missing,
    });
    if(missing.length){
      setStatus('error');
      console.error(`EmailJS configuration is incomplete. Missing: ${missing.join(', ')}`);
      return;
    }

    const templateParams=emailjsTemplate==='request'?{
      name:v.name.trim(),
      email:v.email.trim(),
      business_name:v.business.trim(),
      website_category:v.category.trim(),
      estimated_budget:v.budget.trim(),
      required_features:v.features.trim(),
      project_description:v.description.trim(),
      reply_to:v.email.trim(),
    }:{
      name:v.name.trim(),
      email:v.email.trim(),
      phone:v.phone.trim(),
      subject:v.subject.trim(),
      message:v.message.trim(),
      reply_to:v.email.trim(),
    };
    console.info('EmailJS template parameters:',Object.keys(templateParams));
    sending.current=true;
    setStatus('sending');
    try{
      const templateId=emailjsTemplate==='request'?emailjsConfig.requestTemplateId:emailjsConfig.templateId;
      const response=await emailjs.send(emailjsConfig.serviceId,templateId,templateParams,{publicKey:emailjsConfig.publicKey});
      console.info('EmailJS delivery succeeded:',{status:response.status,text:response.text});
      setV(initial);
      setErr({});
      setStatus('success');
    }catch(error){
      console.error('EmailJS delivery failed:',{
        status:error?.status,
        text:error?.text,
        form:emailjsTemplate,
        templateAvailable:emailjsTemplate==='request'
          ?!!emailjsConfig.requestTemplateId
          :!!emailjsConfig.templateId,
      });
      setStatus('error');
    }finally{
      sending.current=false;
    }
  };

  return <form noValidate onSubmit={submit} className="card grid gap-4">
    {fields.map(([k,l,type='text',opts])=>{
      const p={id:k,className:'field',value:v[k]||'',required:true,onChange:e=>{setV({...v,[k]:e.target.value});setDraft('');setStatus('idle')},'aria-invalid':!!err[k]};
      return <label key={k} htmlFor={k} className="text-sm font-semibold">{l}{type==='area'?<textarea rows="4" {...p}/>:type==='select'?<select {...p}><option value="">Choose one</option>{opts.map(o=><option key={o}>{o}</option>)}</select>:<input type={type} {...p}/>} {err[k]&&<span role="alert" className="text-red-700">{err[k]}</span>}</label>;
    })}
    {emailjsEnabled&&<input name="website" value={v.website||''} onChange={e=>setV({...v,website:e.target.value})} tabIndex="-1" autoComplete="off" aria-hidden="true" style={{display:'none'}}/>}
    {Object.keys(err).length>0&&<p role="alert" className="text-red-700">Please fix the highlighted fields.</p>}
    <button className="btn" disabled={status==='sending'} aria-busy={status==='sending'}>
      {status==='sending'?'Sending...':status==='success'?'Message Sent':'Prepare email'}
    </button>
    {status==='success'&&<p role="status" className="rounded-md bg-lynx-soft p-4">Your message was sent successfully. We will get back to you soon.</p>}
    {status==='error'&&<p role="alert" className="rounded-md bg-red-50 p-4 text-red-700">We couldn't send your message. Please try again or contact us directly.</p>}
    {draft&&<p role="status" className="rounded-md bg-lynx-soft p-4">Your message is ready but has not been sent. <a className="font-bold underline" href={draft}>Open it in your email app</a> and send it.</p>}
  </form>;
}
