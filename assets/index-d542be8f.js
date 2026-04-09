import"./global-c3859f55.js";import"./article-8f1a53fa.js";import{S as l}from"./splide.esm-688b6f4b.js";import"./main-2c07d2c5.js";import"./axios-4d564c32.js";import"./splide-extension-video.esm-0f6a087e.js";function n(e){const a=document.querySelector("#promo-slide-list"),t=new l(".promo-slide-container",{type:"loop",perPage:1});e.forEach(s=>{const i=document.createElement("li");i.classList.add("splide__slide","d-flex"),i.innerHTML=`
            <a href="${s.custom_link??`https://api.whatsapp.com/send?phone=6282218182023&text=Halo%20Minlabs,%20Aku%20mau%20claim%20promo%20${s.title}`}">
                <img src="https://cms.iqralabs.id/images/${s.image}" alt="${s.title}" class="img-fluid w-100" style="border-radius: 15px;">
            </a>`,a.appendChild(i)}),t.mount()}fetch("https://iqralabs.id/api/promotion").then(e=>e.json()).then(e=>{n(e.data)});function o(e){const a=document.querySelector("#ngaji-price-list"),t=new l("#ngaji-price-container",{type:"loop",perPage:3,gap:"1rem",breakpoints:{768:{perPage:1},1200:{perPage:2}}});e.forEach(s=>{const i=document.createElement("li");i.classList.add("splide__slide","d-flex"),i.innerHTML=`
            <div class="col">
                <div class="box-ngaji ${s.id===2?"primary":""}">
                <div class="row text-center">
                    <div class="col-lg-12 col-md-12 col-12 mb-5">
                    <img src="https://cms.iqralabs.id/images/${s.photo}" alt="${s.package_name}"
                    class="${returnClass(Number(s.id))}">
                    </div>
                    <div class="col-lg-12 col-md-12 col-12">
                    <h2 class="${s.id===2?"rekomen":"normal"} mb-lg-4 mb-md-3 mb-3">${s.package_name}</h2>
                    <div class="nominal">
                        <h3 class="mb-lg-4 mb-md-3 mb-3">
                        <sup class="left-sup">Rp</sup> ${formatPrice(s.price)}
                        <span class="additional">
                            <span class="zero">.000</span>
                            <span class="month">/bulan</span>
                        </span>
                        </h3>
                    </div>
                    ${s.description}
                    </div>
                </div>
                <div class="row">
                    <div class="col-lg-12 col-md-12 col-12">
                    <a href="https://api.whatsapp.com/send?phone=6282218182023&text=Assalamualaikum Minlabs saya ingin daftar program ${s.package_name}" class="button mt-4">Daftar Sekarang</a>
                    </div>
                </div>
                </div>
            </div>
            `,a.appendChild(i)}),t.mount()}fetch("https://iqralabs.id/api/price").then(e=>e.json()).then(e=>{console.log("Keren",e.data),o(e.data)});function r(e){const a=document.querySelector("#news-list"),t=new l(".terkini",{type:"loop",perPage:1,autoplay:!0,pauseOnHover:!0});e.forEach(s=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
                    <img src="https://cms.iqralabs.id/images/${s.image}" alt="${s.title}" class="img-fluid w-100" style="border-radius: 15px;">
        `,a.appendChild(i)}),t.mount()}fetch("https://iqralabs.id/api/news").then(e=>e.json()).then(e=>{const a=e.data;console.log("newsData",a),r(a)});
