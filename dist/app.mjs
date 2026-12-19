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
 ${btn('bag',icon('bag')+'<span>Bag</span><b>'+q.count+'</b>','bag','aria-label="Bag '+q.count+'"')}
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
const banks=['HDFC Bank','ICICI Bank','SBI','Axis Bank','Bank of Baroda','Bank of India','Canara Bank','Federal Bank','IDBI Bank','IndusInd Bank','Kotak Mahindra Bank','Punjab National Bank','Union Bank','Yes Bank']
const cards=['4111111111111111','5555555555554444','6070000000000000']
const cod='Cash on delivery'
function checkout(){
 return title('Checkout')+`<div class="layout"><section>
 <div class="panel"><div class="row"><h3>Delivery address</h3>${btn('location','Change','link')}</div>
 <p>${esc(addresses[address])}</p><strong>Estimated delivery in 60 minutes</strong></div>
 <div class="panel"><h3>Payment method</h3><p>Demo checkout · Use fictional details only.</p>
 ${['UPI','Card','Net banking',cod].map(m=>`<div class="method">
 ${btn('method:'+m,m+(m===cod&&q.total>=5000?' · Only under ₹5,000':''),method===m?'selected':'','aria-pressed="'+(method===m)+'" '+(m===cod&&q.total>=5000?'disabled':''))}
 ${method===m?paymentFields():''}</div>`).join('')}
 <p id="error" role="alert"></p></div></section>${summary(true)}</div>`
}
function paymentFields(){
 const picks=items=>'<div class="picks">'+items.map(x=>btn('pick:'+x,x,choice===x?'active':'')).join('')+'</div>'
 if(method==='UPI')return picks(['Google Pay','PhonePe','Paytm'])+'<label>Or enter UPI ID<input id="upi" autocomplete="off" placeholder="demo@upi"></label>'
 if(method==='Card')return `<p>Choose a test number or type one below. Never enter a real card.</p>
 ${picks(cards.map(network))}
 <label>Test card number <strong id="network"></strong><input id="number" inputmode="numeric" autocomplete="off" maxlength="19" placeholder="4111 1111 1111 1111"></label>
 <div class="row"><label>Expiry<input id="expiry" inputmode="numeric" maxlength="5" placeholder="MM/YY" autocomplete="off"></label>
 <label>Test CVV<input id="cvv" type="password" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="123"></label></div>
 <label>Name on test card<input id="holder" autocomplete="off" placeholder="Demo Shopper"></label>`
 if(method===cod)return '<p>Pay the courier when your order arrives.</p>'
 return picks(banks.slice(0,3))+`<label>All banks<select id="bank"><option value="">Choose your bank</option>${banks.map(x=>'<option>'+x+'</option>').join('')}</select></label>`
}
function validate(){
 let ok=false,error=''
 if(method==='UPI'){
  const v=$('#upi').value.trim()
  ok=!!choice||validUpi(v)
  if(v&&!ok)error='Include a name and bank handle, like demo@upi.'
 }else if(method==='Card'){
  const number=$('#number').value.replace(/\D/g,'').slice(0,16)
  $('#number').value=number.match(/.{1,4}/g)?.join(' ')||''
  $('#network').textContent=network(number)
  const digits=$('#expiry').value.replace(/\D/g,'').slice(0,4)
  $('#expiry').value=digits.replace(/^(\d{2})(\d)/,'$1/$2')
  const month=+digits.slice(0,2),year=2000+Number(digits.slice(2))
  const validDate=digits.length===4&&month>0&&month<=12&&new Date(year,month)>new Date()
  const cvv=$('#cvv'),name=$('#holder').value.trim()
  cvv.value=cvv.value.replace(/\D/g,'')
  if(number.length===16&&!cards.includes(number))error='Use a test number from the buttons above.'
  else if(digits.length===4&&!validDate)error='Use a current or future month in MM/YY format.'
  else if(name&&!/^[a-z .'-]+$/i.test(name))error='Use letters for the test name.'
  ok=!error&&cards.includes(number)&&validDate&&cvv.value.length===3&&/[a-z].*[a-z]/i.test(name)
 }else ok=method===cod?q.total<5000:!!$('#bank').value
 $('#error').textContent=error
 const pay=$('[data-act=pay]')
 pay.disabled=!ok||busy
 pay.textContent=(method===cod?'Pay on delivery · ':'Pay ')+money(q.total)
 return ok
}
function pay(){
 if(!validate())return
 const fail=$('#upi')?.value.trim().toLowerCase()==='fail@upi'
 const via=method==='Card'?network($('#number').value.replaceAll(' ','')):choice||$('#bank')?.value||method
 busy=true
 $('header').inert=main.inert=true
 $('[data-act=pay]').disabled=true
 $('[data-act=pay]').textContent='Processing…'
 setTimeout(()=>{
  busy=false
  $('header').inert=main.inert=false
  if(fail){
   $('#upi').value=''
   validate()
   $('#error').textContent='Payment failed. Nothing was charged. Try another UPI ID or app.'
   $('#upi').focus()
   return
  }
  order={id:'ST-'+Date.now().toString(36).toUpperCase(),time:Date.now(),via,total:q.total,items:bag}
  bag=[];code='';choice='';method='UPI'
  go('success')
 },1500)
}
const stamp=t=>new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'})+' IST'
function success(){
 return `<section class="receipt panel"><div class="tick">${icon('check')}</div>
 <h2>Order confirmed!</h2><p>Demo order · No real payment was taken.</p>
 ${row('Order ID',order.id)}${row('Placed',stamp(order.time))}${row('Payment',order.via)}
 ${row(order.via===cod?'Due on delivery':'Amount paid',money(order.total),'total')}
 <div class="notice">Estimated arrival · ${stamp(order.time+3600000)}</div>
 ${order.items.map(r=>`<div class="row">${pic(r.id)}<b>${products[r.id].name}</b> UK ${r.size} × ${r.qty}</div>`).join('')}
 ${btn('home','Continue shopping','primary wide')}${btn('print','Print or save receipt','link')}</section>`
}
function render(){
 sync()
 page=location.hash.slice(1)||'shop'
 if(!bag.length&&['checkout','coupons'].includes(page))page='bag'
 if(page==='success'&&!order||!['shop','success','checkout','bag','coupons'].includes(page))page='shop'
 if(page!=='shop')wishlist=false
 if(page!=='checkout')choice=''
 header()
 if(page==='shop')listing()
 else main.innerHTML=({bag:bagScreen,checkout,coupons,success})[page]()
 if(page==='checkout'){if(method===cod&&q.total>=5000){method='UPI';choice='';return render()}validate()}
 document.title='Stride · '+(page==='shop'?'Sneaker Club':page)
}
function go(next){
 modal.close()
 $('#toast').replaceChildren()
 if(next==='home'){next='shop';wishlist=false;query='';category='All';sort='Featured'}
 if(location.hash!=='#'+next)history.pushState(null,'','#'+next)
 render();window.scrollTo(0,0);main.focus({preventScroll:true})
}
window.onpopstate=()=>{if(!busy){modal.close();choice='';render()}}
function addressSheet(){
 sheet(`<h2>Deliver in Mumbai</h2>${addresses.map((s,i)=>btn('address:'+i,esc(s),i===address?'selected':'')).join('')}
 <form id="address"><h3>Add demo address</h3><label>Building and area<input required minlength="5" maxlength="90" autocomplete="off"></label><label>Mumbai PIN<input required pattern="400[0-9]{3}" maxlength="6" inputmode="numeric" placeholder="400050" title="Six digits starting with 400"></label><button class="primary wide">Use address</button></form>`)
}
function apply(raw){
 const offer=q.deals.find(o=>o.code===raw.trim().toUpperCase())
 if(!offer||offer.reason){
  $('[role=alert]').textContent=offer?.reason||(raw.trim()?'Unknown code. Check the spelling and try again.':'Enter a coupon code.')
  return
 }
 code=offer.code;go('bag');notify('Coupon applied · Saved '+money(offer.discount))
}
document.onsubmit=e=>{
 e.preventDefault()
 const inputs=e.target.querySelectorAll('input')
 if(e.target.id==='manual')return apply(inputs[0].value)
 if(inputs[0].value.trim().length<5){inputs[0].focus();return}
 address=addresses.push(inputs[0].value.trim()+', Mumbai '+inputs[1].value)-1
 modal.close();choice='';render()
}
document.onchange=e=>{
 if(e.target.dataset.index!==undefined){
  const [item]=bag.splice(+e.target.dataset.index,1)
  add(bag,{...item,size:+e.target.value});render()
 }
}
document.oninput=e=>{
 if(!e.target.closest('.method'))return
 if(['upi','bank','number'].includes(e.target.id)){
  choice='';document.querySelectorAll('.picks button').forEach(b=>b.classList.remove('active'))
 }
 validate()
}
document.onclick=e=>{
 const b=e.target.closest('[data-act]')
 if(!b||busy)return
 const [a,v]=b.dataset.act.split(':'),i=Number(v)
 switch(a){
 case 'home':case 'shop':case 'bag':case 'coupons':case 'checkout':choice='';method='UPI';return go(a)
 case 'close':return modal.close()
 case 'wishlist':wishlist=!wishlist;query='';category='All';return go('shop')
 case 'location':return addressSheet()
 case 'address':address=i;modal.close();choice='';render();return notify('Delivery address selected')
 case 'like':likes=likes.includes(i)?likes.filter(id=>id!==i):[...likes,i];sync();grid();break
 case 'filter':category=v;listing();break
 case 'open':return product(i)
 case 'size':
  $('.sizes .active')?.classList.remove('active')
  b.classList.add('active');
  modal.querySelector('.wide').disabled=false;return
 case 'add':
  add(bag,{id:i,size:Number($('.sizes .active').textContent),qty:1})
  modal.close();sync();header();listing();notify(products[i].name+' added',true);break
 case 'minus':bag[i].qty--;render();break
 case 'plus':bag[i].qty++;render();break
 case 'remove':bag.splice(i,1);render();return
 case 'clear':code='';render();return
 case 'apply':return apply(v)
 case 'method':if(method!==v){method=v;choice='';render()}break
 case 'pick':
  choice=v;$('.picks .active')?.classList.remove('active');b.classList.add('active')
  if(method==='UPI')$('#upi').value=''
  if(method==='Card')$('#number').value=cards.find(n=>network(n)===v)
  if($('#bank'))$('#bank').value=v
  return validate()
 case 'pay':return pay()
 case 'print':return window.print()
 }
 document.querySelector('[data-act="'+b.dataset.act+'"]')?.focus({preventScroll:true})
}
const atlas=new Image()
atlas.src='shoes.webp'
Promise.race([atlas.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,1300))]).then(render)
