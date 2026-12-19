export const products = [
 ['Forma','Club 72','Lifestyle',1499,2499,'Ivory / Pine'],
 ['Vector','Flux 2000','Running',2199,3999,'Silver / Carbon'],
 ['Forma','Rosso Sprint','Lifestyle',1799,2999,'Cherry / Cream'],
 ['Orbit','Skyline High','Court',2699,4499,'Black / White'],
 ['Orbit','Baseline','Court',999,1999,'Ice Blue'],
 ['Terrain','Summit 03','Trail',3499,4999,'Sand'],
 ['Forma','Sunday Low','Lifestyle',1299,1999,'Rose'],
 ['Vector','Night Shift','Running',2499,4999,'Graphite'],
 ['Orbit','First Serve','Court',899,1499,'Chalk'],
 ['Orbit','Uptown High','Lifestyle',799,1299,'Navy'],
 ['Terrain','Ridge Pro','Trail',2999,4599,'Moss'],
 ['Vector','Pacer','Running',1599,2499,'Lemon']
].map(([brand,name,category,price,mrp,color],id)=>({id,brand,name,category,price,mrp,color,off:Math.round(100*(1-price/mrp))}))

export const sizes = [4,5,6,7,8,9,10,11]
export const offers = [
 ['STRIDE15','Club special',1200,15,300],
 ['LACE200','Fresh laces',1499,0,200],
 ['RUN100','First mile',700,0,100],
 ['DUO20','Double stride',2800,20,650],
 ['SPRINT800','Finish line',4500,0,800],
 ['VAULT25','The collector',6500,25,2000]
].map(([code,title,min,percent,cap],i)=>({code,title,min,percent,cap,expiry:'2028-'+String(i+4).padStart(2,'0')+'-28'}))
export const money = n=>'₹'+n.toLocaleString('en-IN')
export function quote(bag,code,now=Date.now()){
 let count=0,mrp=0,subtotal=0
 for(const {id,qty} of bag){
  count+=qty
  mrp+=products[id].mrp*qty
  subtotal+=products[id].price*qty
 }
 const deals=offers.map(o=>{
  const expired=now>Date.parse(o.expiry+'T23:59:59.999+05:30')
  const reason=expired?'Expired':subtotal<o.min?'Add '+money(o.min-subtotal)+' more to unlock':''
  const discount=reason?0:o.percent?Math.min(o.cap,Math.round(subtotal*o.percent/100)):o.cap
  return {...o,reason,discount}
 }).sort((a,b)=>b.discount-a.discount||a.min-b.min)
 const coupon=deals.find(o=>o.code===code&&o.discount)
 const saving=coupon?.discount||0
 const fee=count&&subtotal<=999?49:0
 return {count,mrp,subtotal,fee,coupon,deals,saving,total:subtotal+fee-saving}
}
export function add(bag,row){
 const match=bag.find(r=>r.id===row.id&&r.size===row.size)
 if(match) match.qty+=row.qty
 else bag.push({...row})
}
export function network(number){
 if(/^4/.test(number))return 'Visa'
 if(/^(5[1-5]|2(2[2-9][1-9]|[3-6]\d\d|7[01]\d|720))/.test(number))return 'Mastercard'
 if(/^(60|65|81|82|508|353|356)/.test(number))return 'RuPay'
 return ''
}
export const validUpi=value=>/^[a-z\d][a-z\d._-]{1,}@[a-z][a-z\d]{1,}$/i.test(value)
