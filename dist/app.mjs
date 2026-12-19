import {products,sizes,money,quote,add,network,validUpi} from './store.mjs'
const $=s=>document.querySelector(s), main=$('main'),modal=$('dialog')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const paths={
 bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
 heart:'M12 21 3 12C-3 4 7 0 12 6c5-6 15-2 9 6Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 arrow:'M3 12h18m-7-7 7 7-7 7',plus:'M5 12h14M12 5v14',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7Z',sort:'M7 20V4L3 8m14-4v16l4-4',
 check:'M4 12l5 5L20 6',close:'M5 5l14 14M5 19 19 5'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const btn=(action,label,cls='',attrs='')=>`<button type="button" data-act="${action}" class="${cls}" ${attrs}>${label}</button>`
const pic=id=>`<span class="photo" role="img" aria-label="${products[id].color} sneaker" style="background-position:${id%3*50}% ${Math.floor(id/3)*100/3}%"></span>`
const price=p=>`<div class="price"><b>${money(p.price)}</b> <s>${money(p.mrp)}</s> <strong>${p.off}% off</strong></div>`
const saved=JSON.parse(localStorage.getItem('stride1')||'{}')
let {bag=[],code='',likes=[],order=null}=saved
let category='All',sort='Featured',query='',wishlist=false,busy=false,timer,q,page
let addresses=['Home · 12 Example Lane, Bandra West, Mumbai 400050','Work · 5 Sample Plaza, Lower Parel, Mumbai 400013']
let address=0,method='UPI',choice=''
function sync(){
 q=quote(bag,code)
 if(code&&!q.coupon){code='';notify('Coupon removed. Your bag no longer qualifies.')}
 localStorage.setItem('stride1',JSON.stringify({bag,code,likes,order}))
}
function notify(msg,link=false){
 clearTimeout(timer)
 $('#toast').innerHTML=msg+(link?btn('bag','View bag →'):'')
 timer=setTimeout(()=>$('#toast').replaceChildren(),3600)
}
function header(){
 $('header').innerHTML=`<nav>
 ${btn('home','<i></i>STRIDE','logo')}
 ${btn('location',icon('pin')+'<span>Mumbai</span>⌄','location')}
 ${page==='shop'?`<label class="search">${icon('search')}<input type="search" aria-label="Search sneakers" placeholder="Search sneakers, brands…" value="${esc(query)}"></label>`:''}
 ${btn('wishlist',icon('heart'),'wish '+(wishlist?'liked':''),'aria-label="Wishlist" aria-pressed="'+wishlist+'"')}
 ${btn('bag',icon('bag')+'<span>Bag</span><b>'+q.count+'</b>','bag')}
 </nav>`
}
function listing(){
 main.innerHTML=`<section class="hero" ${wishlist||query?'hidden':''}>
 <div class="eyebrow">${icon('bolt')} 60 MIN DELIVERY</div>
 <h1>FAST LANE<span>.</span></h1>
 <p>Fresh kicks at your door in under an hour.</p>
 ${btn('open:2','Shop the drop '+icon('arrow'),'lime')}
 </section>
 <div class="row heading"><h2>${wishlist?'Wishlist':'All sneakers'} <small id="count"></small></h2>
 <label class="sort">${icon('sort')}<select aria-label="Sort by">${['Featured','Price low to high','Price high to low','Biggest discount'].map(x=>`<option ${x===sort?'selected':''}>${x}</option>`).join('')}</select></label></div>
 <div class="filters">${['All','Lifestyle','Running','Court','Trail'].map(x=>btn('filter:'+x,x,x===category?'active':'','aria-pressed="'+(x===category)+'"')).join('')}</div>
 <div id="grid"></div>`
 $('.search input').oninput=e=>{query=e.target.value;$('.hero').hidden=!!query||wishlist;grid()}
 $('.sort select').onchange=e=>{sort=e.target.value;grid()}
 grid()
}
function grid(){
 const list=products.filter(p=>(!wishlist||likes.includes(p.id))&&(category==='All'||p.category===category)&&[p.name,p.brand,p.category,p.color].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 list.sort((a,b)=>sort==='Featured'?0:sort==='Biggest discount'?b.off-a.off:sort==='Price low to high'?a.price-b.price:b.price-a.price)
 $('#count').textContent='('+list.length+')'
 $('#grid').innerHTML=list.map(p=>`<article>
 <div class="tile">${btn('open:'+p.id,pic(p.id),'show','aria-label="Choose size for '+p.name+'"')}
 ${btn('like:'+p.id,icon('heart'),'fav '+(likes.includes(p.id)?'liked':''),'aria-label="Save '+p.name+'" aria-pressed="'+likes.includes(p.id)+'"')}
 ${btn('open:'+p.id,icon('plus'),'quick','aria-label="Add '+p.name+' to bag"')}</div>
 <div class="brand">${p.brand}</div><h3>${p.name}</h3>${price(p)}</article>`).join('')||empty(wishlist&&!likes.length?'Your wishlist is empty':'No sneakers match these filters','Show all sneakers')
}
function empty(title,action='Browse sneakers'){
 return `<div class="empty">${icon(wishlist?'heart':'bag')}<h2>${title}</h2>${btn('home',action,'primary')}</div>`
}
function sheet(html){
 modal.innerHTML=btn('close',icon('close'),'close','aria-label="Close"')+html
 modal.showModal()
}
function product(id){
 const p=products[id]
 sheet(`${pic(id)}<div class="brand">${p.brand} · ${p.color}</div><h2>${p.name}</h2>${price(p)}
 <h3>Choose UK size</h3>
 <div class="sizes">${sizes.map(n=>btn('size:'+n,n)).join('')}</div>
 <p>Try at the door in Mumbai · 60 min delivery</p>
 ${btn('add:'+id,'Add to bag · '+money(p.price),'primary wide','disabled')}`)
}
const row=(label,value,cls='')=>`<div class="row ${cls}"><span>${label}</span><b>${value}</b></div>`
function summary(pay=false){
 return `<aside class="panel"><h3>Order summary · ${q.count}</h3>
 ${row('Total MRP',money(q.mrp))}${row('Product discount','−'+money(q.mrp-q.subtotal))}
 ${row('Coupon discount '+code,q.saving?'−'+money(q.saving):money(0))}
 ${row('Delivery',q.fee?money(q.fee):'Free')}
 ${row('Amount payable',money(q.total),'total')}
 <p class="green">You’re saving ${money(q.mrp-q.subtotal+q.saving)}</p>
 <div class="paybar">${pay?btn('pay','Pay '+money(q.total),'primary wide','disabled'):btn('checkout','Checkout · '+money(q.total)+' '+icon('arrow'),'primary wide')}</div></aside>`
}
const title=(name,back='bag')=>btn(back,'← '+(back==='shop'?'Shop':'Bag'),'back')+'<h2>'+name+'</h2>'
function bagScreen(){
 if(!bag.length)return empty('Your bag is empty')
 return title('Your bag ('+q.count+')','shop')+`<div class="layout"><section>
 <div class="notice">${icon('bolt')}${q.fee?'Add '+money(1000-q.subtotal)+' more for free delivery':'Free delivery in 60 minutes'}</div>
 ${bag.map(({id,size,qty},i)=>{
 const p=products[id]
 return `<div class="item">${pic(id)}<div><div class="brand">${p.brand}</div><h3>${p.name}</h3>
 <select aria-label="Size for ${p.name}" data-index="${i}">${sizes.map(n=>`<option value="${n}" ${n===size?'selected':''}>UK ${n}</option>`).join('')}</select>
 <span class="step">${btn('minus:'+i,'−','','aria-label="Decrease quantity" '+(qty===1?'disabled':''))}${qty}${btn('plus:'+i,'+','','aria-label="Increase quantity"')}</span>
 </div><div class="end"><b>${money(p.price*qty)}</b>${btn('remove:'+i,'Remove','link')}</div></div>`}).join('')}
 <div class="panel row"><b>${code?code+' applied':'Have a coupon?'}</b>${code?btn('clear','Remove','link'):''}${btn('coupons',code?'Change':'View coupons →','link')}</div>
 </section>${summary()}</div>`
}
function coupons(){
 const group=available=>q.deals.filter(o=>!!o.discount===available).map(o=>`
 <section class="panel deal"><div class="row"><b>${o.code}</b>${o===q.deals[0]&&available?'<strong>Best offer</strong>':''}
 ${available?btn('apply:'+o.code,o===q.coupon?'Applied':'Apply','link'):''}</div>
 <h3>${o.title}</h3>${o.percent?o.percent+'% off up to '+money(o.cap):money(o.cap)+' off your bag'}
 <p>Min. ${money(o.min)} · Ends ${new Date(o.expiry).toLocaleDateString('en-IN',{dateStyle:'medium'})}</p>
 <b class="${available?'green':''}">${o.reason||'Save '+money(o.discount)}</b></section>`).join('')||'<p>None right now</p>'
 return title('Coupons')+`<div class="layout"><section><form id="manual"><input aria-label="Coupon code" placeholder="Enter coupon code"><button class="primary">Apply</button></form><p role="alert"></p>
 <h3>Available</h3>${group(true)}<h3>Unavailable</h3>${group(false)}</section>${summary()}</div>`
}
