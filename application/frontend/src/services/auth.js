import { post, get } from './api';
const KEY='parastn_user';
export function getCurrentUser(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch{return null}}
function saveSession(data){localStorage.setItem('parastn_token',data.token);localStorage.setItem(KEY,JSON.stringify(data.user));return data.user}
export async function login(username,password){return saveSession(await post('/auth/login',{username,password}))}
export async function register(payload){return saveSession(await post('/auth/register',payload))}
export async function refreshUser(){const user=await get('/auth/me');localStorage.setItem(KEY,JSON.stringify(user));return user}
export function logout(){localStorage.removeItem('parastn_token');localStorage.removeItem(KEY)}
