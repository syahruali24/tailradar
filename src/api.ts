import type { Coin, Pool } from './types';
const cgKey = import.meta.env.VITE_COINGECKO_API_KEY as string|undefined;
const cgBase = cgKey ? 'https://pro-api.coingecko.com/api/v3' : 'https://api.coingecko.com/api/v3';
const cacheKey = (url:string) => `tailradar:${url}`;
export type Result<T> = {data:T; cached:boolean; updated:number};
export async function get<T>(url:string, refresh=false):Promise<Result<T>> {
  const key=cacheKey(url), now=Date.now();
  let cached:{data:T;updated:number}|null=null;
  try { const raw=localStorage.getItem(key); if(raw) cached=JSON.parse(raw) as {data:T;updated:number}; } catch { /* storage may be unavailable */ }
  const memory=(get as typeof get & {mem?:Map<string,{data:unknown;updated:number}>}).mem ?? new Map<string,{data:unknown;updated:number}>();
  (get as typeof get & {mem?:Map<string,{data:unknown;updated:number}>}).mem=memory;
  if(!refresh) { const m=memory.get(key) as {data:T;updated:number}|undefined; if(m&&now-m.updated<60_000)return {...m,cached:false}; if(cached&&now-cached.updated<60_000)return {...cached,cached:false}; }
  try {
    const headers:Record<string,string>={accept:'application/json'};
    if(cgKey&&url.startsWith(cgBase))headers['x-cg-pro-api-key']=cgKey;
    const response=await fetch(url,{headers}); if(!response.ok)throw new Error(`API responded ${response.status}`);
    const data=await response.json() as T; const entry={data,updated:Date.now()}; memory.set(key,entry);
    try{localStorage.setItem(key,JSON.stringify(entry));}catch{/* quota */}
    return {...entry,cached:false};
  } catch(error) { if(cached&&now-cached.updated<5*60_000)return {...cached,cached:true}; const m=memory.get(key) as {data:T;updated:number}|undefined; if(m&&now-m.updated<5*60_000)return {...m,cached:true}; throw error; }
}
export const urls={
 markets:`${cgBase}/coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=250&page=1&sparkline=true&price_change_percentage=1h%2C24h%2C7d`,
 categories:`${cgBase}/coins/categories`, trending:`${cgBase}/search/trending`,
 trendingPools:'https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?include=base_token',
 newPools:'https://api.geckoterminal.com/api/v2/networks/solana/new_pools?include=base_token'
};
export const markets=(refresh=false)=>get<Coin[]>(urls.markets,refresh); export const categories=(refresh=false)=>get<Array<{id:string;name:string;market_cap:number;market_cap_change_24h:number;volume_24h:number}>>(urls.categories,refresh);
export const trendingPools=(refresh=false)=>get<{data:Pool[];included?:Pool['included']}>(urls.trendingPools,refresh); export const newPools=(refresh=false)=>get<{data:Pool[];included?:Pool['included']}>(urls.newPools,refresh);
export const coinChart=(id:string)=>get<{prices:[number,number][]}>(`${cgBase}/coins/${encodeURIComponent(id)}/market_chart?vs_currency=usd&days=30`);
export const tokenPools=(address:string)=>get<{data:Pool[];included?:Pool['included']}>(`https://api.geckoterminal.com/api/v2/networks/solana/tokens/${encodeURIComponent(address)}/pools?include=base_token`);
export const tokenInfo=(address:string)=>get<{data:{attributes:{address:string;name:string;symbol:string;price_usd?:string;market_cap_usd?:string;fdv_usd?:string;total_reserve_in_usd?:string}}}>(`https://api.geckoterminal.com/api/v2/networks/solana/tokens/${encodeURIComponent(address)}`);
export const ohlcv=(pool:string)=>get<{data:{attributes:{ohlcv_list:number[][]}}}>(`https://api.geckoterminal.com/api/v2/networks/solana/pools/${encodeURIComponent(pool)}/ohlcv/day?aggregate=1&limit=30`);
