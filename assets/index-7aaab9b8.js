import"./global-c3859f55.js";import"./article-8f1a53fa.js";import{S as a}from"./splide.esm-688b6f4b.js";import"./main-2c07d2c5.js";import"./axios-4d564c32.js";import"./splide-extension-video.esm-0f6a087e.js";function n(s){const l=document.querySelector("#promo-slide-list"),t=new a(".promo-slide-container",{type:"loop",perPage:1});s.forEach(e=>{const i=document.createElement("li");i.classList.add("splide__slide","d-flex"),i.innerHTML=`
            <a href="${e.custom_link??`https://api.whatsapp.com/send?phone=6282218182023&text=Halo%20Minlabs,%20Aku%20mau%20claim%20promo%20${e.title}`}">
                <img src="https://cms.iqralabs.id/images/${e.image}" alt="${e.title}" class="img-fluid w-100" style="border-radius: 15px;">
            </a>`,l.appendChild(i)}),t.mount()}fetch("https://iqralabs.id/api/promotion").then(s=>s.json()).then(s=>{n(s.data)});function o(s){const l=document.querySelector("#ngaji-price-list"),t=new a("#ngaji-price-container",{type:"loop",perPage:3});s.forEach(e=>{const i=document.createElement("li");i.classList.add("splide__slide","d-flex"),i.innerHTML=`
            <div class="col">
                <div class="box-ngaji ${e.id===2?"primary":""}">
                <div class="row text-center">
                    <div class="col-lg-12 col-md-12 col-12 mb-5">
                    <img src="https://cms.iqralabs.id/images/${e.photo}" alt="${e.package_name}"
                    class="${returnClass(Number(e.id))}">
                    </div>
                    <div class="col-lg-12 col-md-12 col-12">
                    <h2 class="${e.id===2?"rekomen":"normal"} mb-lg-4 mb-md-3 mb-3">${e.package_name}</h2>
                    <div class="nominal">
                        <h3 class="mb-lg-4 mb-md-3 mb-3">
                        <sup class="left-sup">Rp</sup> ${formatPrice(e.price)}
                        <span class="additional">
                            <span class="zero">.000</span>
                            <span class="month">/bulan</span>
                        </span>
                        </h3>
                    </div>
                    ${e.description}
                    </div>
                </div>
                <div class="row">
                    <div class="col-lg-12 col-md-12 col-12">
                    <a href="" class="button">Daftar Sekarang</a>
                    </div>
                </div>
                </div>
            </div>
            `,l.appendChild(i)}),t.mount()}fetch("https://iqralabs.id/api/price").then(s=>s.json()).then(s=>{o(s.data)});function c(s){const l=document.querySelector("#news-list"),t=new a(".terkini",{type:"loop",perPage:1,autoplay:!0,pauseOnHover:!0});s.forEach(e=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
                    <img src="https://cms.iqralabs.id/images/${e.image}" alt="${e.title}" class="img-fluid w-100" style="border-radius: 15px;">
        `,l.appendChild(i)}),t.mount()}fetch("https://iqralabs.id/api/news").then(s=>s.json()).then(s=>{const l=s.data;console.log("newsData",l),c(l)});
