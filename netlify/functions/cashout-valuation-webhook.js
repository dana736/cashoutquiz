// Keep ZAPIER_WEBHOOK_URL private in Netlify Environment variables (Functions scope).
// This function only forwards fully identified, complete valuation reports.
exports.handler=async function(event){
  const json=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
  if(event.httpMethod!=='POST')return json(405,{error:'Method not allowed'});
  if(!process.env.ZAPIER_WEBHOOK_URL)return json(503,{error:'Zapier webhook not configured'});
  if((event.body||'').length>50000)return json(413,{error:'Report too large'});
  let payload;
  try{payload=JSON.parse(event.body||'{}');}catch(e){return json(400,{error:'Invalid JSON'});}
  const email=String(payload.email||'').trim().toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return json(400,{error:'Valid lead email required'});
  if(!/^cashout-\d{10,}-/.test(String(payload.submission_id||'')))return json(400,{error:'Submission ID required'});
  const expected=['business_type','revenue','profit','years','timeline','reason','target','owner','financials','systems','team','concern'];
  if(!payload.quiz_answers||expected.some(k=>typeof payload.quiz_answers[k]!=='string'))return json(400,{error:'Complete quiz answers required'});
  if(!Number.isInteger(payload.cash_out_score)||payload.cash_out_score<0||payload.cash_out_score>100)return json(400,{error:'Invalid readiness score'});
  const webhook=process.env.ZAPIER_WEBHOOK_URL;
  if(!/^https:\/\/hooks\.zapier\.com\/hooks\/catch\//.test(webhook))return json(503,{error:'Zapier configuration invalid'});
  try{
    const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),9000);
    let response;
    try{
      response=await fetch(webhook,{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...payload,email}),signal:controller.signal
      });
    }finally{clearTimeout(timer);}
    if(!response.ok)return json(502,{error:'Zapier rejected submission'});
    return json(200,{ok:true});
  }catch(e){return json(502,{error:'Webhook delivery unavailable'});}
};
