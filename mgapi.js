/* Mind Garden booking API: thin client for the Supabase functions.
   The key below is a publishable key. It is safe in public code: the tables
   have no public access and every action goes through the mg_* functions. */
window.MG={
  url:'https://pshzahnfqqxaqndjemxu.supabase.co',
  key:'sb_publishable_MNYLgG4qsoMhYHCmLXJQdA_QWaOZ_PZ',
  rpc:function(fn,args){
    return fetch(this.url+'/rest/v1/rpc/'+fn,{method:'POST',headers:{'Content-Type':'application/json','apikey':this.key,'Authorization':'Bearer '+this.key},body:JSON.stringify(args||{})})
      .then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()});
  },
  getInvite:function(){try{return localStorage.getItem('mg-invite')||''}catch(e){return ''}},
  setInvite:function(c){try{localStorage.setItem('mg-invite',c)}catch(e){}}
};
