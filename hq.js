/* HQ: связь с Supabase «Investing» (только RPC hq_*) */
window.HQ=(function(){
  var SB='https://dxbhhxygngafdlwdcrer.supabase.co',KEY='sb_publishable_gtUpyVchUHYjEgd9ZwDFIA_1dh9APc-';
  function rpc(fn,args){
    return fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(args||{})})
      .then(function(r){return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null;}catch(e){}if(!r.ok)throw new Error((j&&j.message)||('HTTP '+r.status));return j;});});
  }
  return {rpc:rpc,HOSTKEY:'hq-2912'};
})();
