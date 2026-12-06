import type { Token } from './types';
export function score(t:Token){
 const momentum=Math.max(0,Math.min(25,((t.change24??0)+20)*.45));
 const ratio=t.mcap&&t.volume!==null?t.volume/t.mcap:0; const volume=Math.min(25,Math.max(0,ratio*100));
 const liquidity=Math.min(25,Math.max(0,Math.log10((t.liquidity??0)+1)*5));
 const ageHours=t.created?Math.max(0,(Date.now()-new Date(t.created).getTime())/3_600_000):720;
 const age=Math.max(0,Math.min(15,15*(1-ageHours/(24*30))));
 const penalties=(t.liquidity!==null&&t.liquidity<10_000?15:0)+(t.fdv&&t.mcap&&t.fdv/t.mcap>5?10:0)+(Math.abs(t.change24??0)>80&&ratio<.1?15:0);
 return {total:Math.round(Math.max(0,Math.min(100,momentum+volume+liquidity+age-penalties))),momentum:Math.round(momentum),volume:Math.round(volume),liquidity:Math.round(liquidity),age:Math.round(age),penalties,ratio,ageHours};
}
export function risks(t:Token){const r:string[]=[];if(t.liquidity!==null&&t.liquidity<10_000)r.push('Liquidity below $10k');if(t.fdv&&t.mcap&&t.fdv/t.mcap>5)r.push('FDV is over 5× market cap');if(Math.abs(t.change24??0)>80&&(t.mcap&&t.volume!==null?t.volume/t.mcap:0)<.1)r.push('Extreme move without volume support');if(!t.created)r.push('Pool age unavailable');return r;}
export function insight(t:Token){const parts=[`24h volume is ${t.mcap&&t.volume!==null?`${(t.volume/t.mcap*100).toFixed(1)}% of market cap`:'unavailable'}.`,t.change24===null?'24h price movement is unavailable.':`Price is ${t.change24>=0?'up':'down'} ${Math.abs(t.change24).toFixed(1)}% in 24h${t.change7===null?'':` and ${t.change7>=0?'up':'down'} ${Math.abs(t.change7).toFixed(1)}% in 7 days`}.`,t.liquidity===null?'Pool liquidity is unavailable.':`Reported liquidity is $${t.liquidity.toLocaleString(undefined,{maximumFractionDigits:0})}.`];return parts.join(' ');}
