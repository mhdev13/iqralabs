import"./global-c3859f55.js";import"./article-8f1a53fa.js";import{S as o}from"./splide.esm-688b6f4b.js";import{V as d}from"./splide-extension-video.esm-0f6a087e.js";import{a as r}from"./axios-4d564c32.js";function l(e){const a=document.querySelector("#list-keseruan-home-visit"),t=new o("#keseruan-home-visit",{type:"loop",perPage:3,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(s=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.setAttribute("data-splide-html-video",`https://cms.iqralabs.id/images/${s.video}`),i.innerHTML=`<div class="row">
                        <div class="col-lg-12 col-md-12 col-12">
                          <div class="rounded-5">
                            <img src="https://cms.iqralabs.id/images/${s.image_thumbnail}" alt="Photo Aybun" class="w-100 rounded-5">
                          </div>
                        </div>
                      </div>
        `,a.appendChild(i)}),t.mount({Video:d})}r.get("https://iqralabs.id/api/video-visit").then(e=>{const a=e.data.data;l(a)}).catch(e=>{console.error("Gagal hit API video keseruan",e)});
