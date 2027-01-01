const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export function getToken(){ return localStorage.getItem('parastn_token'); }
export async function api(path, options={}) {
  const headers={'Content-Type':'application/json',...(options.headers||{})};
  const token=getToken(); if(token) headers.Authorization=`Bearer ${token}`;
  const response=await fetch(`${API_URL}${path}`,{...options,headers});
  const body=await response.json().catch(()=>({message:'پاسخ سرور قابل خواندن نیست.'}));
  if(!response.ok) throw new Error(body.message||'خطا در ارتباط با سرور');
  return body.data ?? body;
}
export const get=(path)=>api(path);
export const post=(path,data)=>api(path,{method:'POST',body:JSON.stringify(data)});
export const patch=(path,data)=>api(path,{method:'PATCH',body:JSON.stringify(data)});
export const del=(path)=>api(path,{method:'DELETE'});
