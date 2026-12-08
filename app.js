const root=document.querySelector('#app');
const theme=document.body.dataset.theme;
const names={premium:'Premium Minimal',fintech:'Modern Fintech',visual:'Visual Tutorial'};
const register='https://sobhansamadi.com/broker-introduce/';
const source='https://sobhansamadi.com/broker-deposit-withdrawal/';
const mainLinks='<a href="#guide">راهنمای انتقال</a><a href="#video">ویدیوی آموزش</a><a href="#faq">سوالات متداول</a>';
const image=(name,alt,extra='')=>`<img src="../assets/${name}.webp" alt="${alt}" ${extra}>`;
const eyebrow=(s)=>`<p class="eyebrow">${s}</p>`;
const intro='مسیر واریز و برداشت در WM Markets، از انتخاب روش پرداخت تا بررسی شبکه و پیگیری تراکنش.';
const titles={premium:'واریز و برداشت<br>در بروکر معتمد',fintech:'راهنمای واریز و برداشت',visual:'واریز و برداشت را<br>قدم‌به‌قدم ببینید'};
const media=`<button class="hero-media" type="button" data-video aria-label="پخش ویدیوی آموزشی">${image('poster','جلد ویدیوی آموزش آکادمی')}<span class="play" aria-hidden="true"></span><span class="media-caption">تماشای آموزش <bdi>۵۱:۳۵</bdi></span></button>`;
const hero=theme==='premium'?`<section class="hero wrap"><div class="hero-copy">${eyebrow('آموزش مالی آکادمی سبحان صمدی')}<h1>${titles[theme]}</h1><p>${intro}</p><div class="actions"><a class="button primary" href="#guide">شروع راهنما <span>↙</span></a><button type="button" class="button quiet" data-video>◁ تماشای ویدیو</button></div></div><div class="premium-art">${image('hero','ترکیب تزئینی گوشی، کارت و حلقه‌های فلزی')}</div></section>`:theme==='fintech'?`<section class="hero wrap">${eyebrow('آکادمی سبحان صمدی / راهنمای بروکر')}<div class="hero-copy"><h1>${titles[theme]}</h1><p>${intro}</p></div><aside class="network-summary"><span class="status-dot"></span><strong>شبکهٔ مبدأ = شبکهٔ مقصد</strong><small>پیش از تأیید، شبکه را در هر دو سمت بررسی کنید.</small></aside></section>`:`<section class="hero wrap"><div class="hero-copy">${eyebrow('آموزش تصویری آکادمی سبحان صمدی')}<h1>${titles[theme]}</h1><p>${intro}</p><a class="button primary" href="#guide">مشاهدهٔ مراحل ↓</a></div>${media}</section>`;
const faqHTML=faq.map(([q,a])=>`<details><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('');
root.innerHTML=`
<header><div class="top wrap"><a class="brand" href="../index.html" aria-label="صفحهٔ مقایسه"><span class="brand-mark" aria-hidden="true"></span><span>آکادمی سبحان صمدی</span></a><nav aria-label="فهرست صفحه">${mainLinks}</nav><a class="switch" href="../index.html">مقایسهٔ طرح‌ها <span>↗</span></a></div></header>
<main>
${hero}
<section id="guide" class="guide wrap">
 <div class="section-title">${eyebrow(theme==='visual'?'مراحل تصویری':'راهنمای عملی')}<h2>${theme==='visual'?'از کدام مسیر شروع کنیم؟':'مسیر انتقال را انتخاب کنید'}</h2><p>برای دیدن مراحل، نوع عملیات و روش پرداخت را مشخص کنید.</p></div>
 <div class="guide-layout">
  <div class="controls"><div class="tabs" role="group" aria-label="نوع عملیات"><button data-mode="deposit" type="button">↙ واریز وجه</button><button data-mode="withdraw" type="button">↗ برداشت وجه</button></div><div class="methods" role="group" aria-label="روش پرداخت"></div></div>
  <div class="panel" aria-live="polite"></div>
 </div>
</section>
<section class="knowledge"><div class="wrap knowledge-inner"><div>${eyebrow('پیش از انتقال')}<h2>شبکه و کیف پول</h2><p>شبکهٔ یکسان، آدرس درست و کنترل کارمزد را پیش از تأیید بررسی کنید.</p><div class="chips"><span>TRC20 · ترون</span><span>ERC20 · اتریوم</span><span>BEP20 · BNB Smart Chain</span></div></div><div class="knowledge-card"><details><summary>خرید تتر و آماده‌سازی کارمزد <span>+</span></summary><p>راهنمای فعلی خرید تتر از یک صرافی پس از احراز هویت را توضیح می‌دهد. پیش از ارسال به کیف پول، شبکه را در صرافی و کیف پول تطبیق دهید و بررسی کنید کارمزد با چه دارایی پرداخت می‌شود. در نمونهٔ TRC20، کارمزد با TRX پرداخت می‌شود.</p><button class="text-btn" data-image="network" data-caption="مقایسهٔ شبکه‌ها · ۱۲:۰۰">دیدن جدول شبکه‌ها ↗</button></details><details><summary>ساخت کیف پول و عبارت بازیابی <span>+</span></summary><p>Trust Wallet نمونهٔ کیف پول نرم‌افزاری و مناسب استفادهٔ روزانه در آموزش است. ویدیو از ۲۵:۳۰ ساخت کیف پول و از ۲۷:۳۰ نگهداری ترتیب عبارت بازیابی را نشان می‌دهد. آموزش همچنین کیف پول سخت‌افزاری را برای نگهداری بلندمدت مقایسه می‌کند.</p><button class="text-btn" data-image="create" data-caption="ساخت کیف پول جدید · ۲۵:۳۰">نمایش تصویر آموزش ↗</button></details><details><summary>مسیر مستقیم یا از طریق کیف پول <span>+</span></summary><p>در ویدیو دو مسیر صرافی به بروکر و صرافی به کیف پول شخصی و سپس بروکر مقایسه می‌شوند. در انتخاب مسیر، شرایط کابین و مالکیت حساب مبدأ را بررسی کنید.</p><button class="text-btn" data-image="compare" data-caption="مقایسهٔ دو مسیر · ۲۰:۲۰">نمایش تصویر آموزش ↗</button></details><details><summary>اینفوگرافیک نسخهٔ فعلی <span>+</span></summary><button class="text-btn" data-image="infographic" data-caption="اینفوگرافیک صفحهٔ فعلی آکادمی">باز کردن اینفوگرافیک ↗</button></details></div></div></section>
<section id="video" class="video-section wrap"><div>${eyebrow('ویدیوی کامل')}<h2>آموزش واریز و برداشت</h2><p>مراحل را همراه مدرس در کابین و کیف پول ببینید.</p><div class="video-jumps"><button data-video="630">معرفی تتر <bdi>۱۰:۳۰</bdi></button><button data-video="1530">ساخت کیف پول <bdi>۲۵:۳۰</bdi></button><button data-video="1800">واریز رمزارزی <bdi>۳۰:۰۰</bdi></button><button data-video="2910">برداشت بروکر <bdi>۴۸:۳۰</bdi></button></div></div>${media}</section>
<section id="faq" class="faq wrap"><div>${eyebrow('پشتیبانی آموزش')}<h2>سوالات متداول</h2></div><div class="faq-list">${faqHTML}</div></section>
<section class="contact wrap"><div><h2>ثبت‌نام و پشتیبانی</h2><p>مسیر معرفی آکادمی شامل راهنمایی فارسی، مدیر حساب و پیگیری درخواست‌هاست.</p><p><a href="tel:+989121575569">تماس با آکادمی · ۰۹۱۲۱۵۷۵۵۶۹</a></p></div><div class="actions"><a class="button primary" href="${register}">صفحهٔ معرفی بروکر ↗</a><a class="button quiet" href="https://t.me/sobhansforex">تلگرام آکادمی ↗</a></div></section>
</main>
<footer><div class="wrap footer"><a class="brand" href="../index.html"><span class="brand-mark" aria-hidden="true"></span> آکادمی سبحان صمدی</a><div><a href="${source}">صفحهٔ فعلی و دیدگاه‌ها ↗</a><a href="mailto:support@wmmarkets.com">ایمیل پشتیبانی بروکر</a></div><small>${names[theme]} · پیش‌نمایش طراحی</small></div></footer>
<dialog id="lightbox"><div class="dialog-bar"><span id="dialog-title"></span><button aria-label="بستن" type="button">×</button></div><div id="dialog-content"></div></dialog>`;
let selected='usdt';
let mode='deposit';
let step=0;
function render(){
 const method=methods.find(item=>item.id===selected);
 const steps=method[mode];
 document.querySelectorAll('[data-mode]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.mode===mode)));
 document.querySelector('.methods').innerHTML=methods.map(item=>`<button type="button" data-method="${item.id}" aria-pressed="${item.id===selected}"> ${theme==='fintech'?image('method-'+item.id,'','class="method-art"'):''}<span class="method-icon icon-${item.id}">${item.mark}</span><span><strong>${item.name}</strong><small>${theme==='fintech'?item.summary:item.latin}</small></span><i>‹</i></button>`).join('');
 const figure=([title,,asset,time])=>`<button type="button" class="step-image" data-image="${asset}" data-caption="${title}${time?' · '+time:''}">${image(theme==='visual'&&['wallet','receive','verify'].includes(asset)?asset+'-detail':asset,title,'loading="lazy"')}<span aria-label="بزرگ‌نمایی">↗</span></button>`;
 const [title,copy,asset,time]=steps[step];
 const heading=`<div class="panel-title"><span>${method.tag}</span><h3>${mode==='deposit'?'واریز':'برداشت'} · ${method.name}</h3></div>`;
 const numbered=(index)=>new Intl.NumberFormat('fa').format(index+1);
 if(theme==='visual'){
  document.querySelector('.panel').innerHTML=heading+`<div class="step-nav" role="group" aria-label="مراحل">${steps.map(([name],i)=>`<button type="button" data-step="${i}" aria-pressed="${step===i}"><b>${numbered(i)}</b> ${name}</button>`).join('')}</div><article class="visual-step">${figure(steps[step])}<div class="step-copy">${eyebrow(time?'تصویر آموزش · '+time:'راهنمای صفحهٔ فعلی')}<h4>${title}</h4><p>${copy}</p><div class="step-arrows"><button type="button" data-step="${step-1}" ${step===0?'disabled':''}>مرحلهٔ قبل</button><button type="button" data-step="${step+1}" ${step===steps.length-1?'disabled':''}>مرحلهٔ بعد ←</button></div></div></article>`;
 }else{
  document.querySelector('.panel').innerHTML=heading+`<div class="step-stack">${steps.map(([name,description,,timestamp],i)=>`<article><div class="step-text"><span class="step-num">${numbered(i)}</span><div><h4>${name}</h4><p>${description}</p>${timestamp?`<small>ویدیو · ${timestamp}</small>`:''}</div></div>${figure(steps[i])}</article>`).join('')}</div>`;
 }
}
const dialog=document.querySelector('#lightbox');
const dialogBody=document.querySelector('#dialog-content');
function openDialog(title,body){
 document.querySelector('#dialog-title').textContent=title;
 dialogBody.innerHTML=body;
 dialog.showModal();
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if(d.mode||d.method){
  mode=d.mode||mode;
  selected=d.method||selected;
  step=0;
  render();
  if(d.method)document.querySelector(`[data-method="${selected}"]`).focus({preventScroll:true});
 }else if(d.step!==undefined){
  step=Number(d.step);
  render();
  document.querySelector(`.step-nav [data-step="${step}"]`).focus({preventScroll:true});
 }else if(d.image){
  openDialog(d.caption,image(d.image,d.caption));
 }else if(d.video!==undefined){
  openDialog('ویدیوی آموزش واریز و برداشت','<video controls playsinline preload="metadata" src="https://sobhansamadi.com/wp-content/uploads/2026/11/آموزش-واریز-و-برداشت-@r20v20z1600a20.mp4"></video>');
  const video=dialogBody.querySelector('video');
  video.addEventListener('error',()=>{if(!video.dataset.fallback){video.dataset.fallback='true';video.src='https://sobhansamadi.com/wp-content/uploads/2026/11/آموزش-واریز-و-برداشت-@r20v20z1600a20.mp4';}},{passive:true});
  video.addEventListener('loadedmetadata',()=>{if(d.video)video.currentTime=Number(d.video);video.play().catch(()=>{});});
 }else if(button.closest('.dialog-bar'))dialog.close();
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{dialogBody.replaceChildren();});
render();
