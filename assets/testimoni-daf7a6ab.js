import{S as n,V as l}from"./splide-extension-video.esm-a5b183bb.js";import{a as r}from"./axios-4d564c32.js";const p="/assets/momen-seru-1-fffe5bfb.png";function d(e){return e===null||e===""?!1:(e=e.toString(),e.replace(/(<([^>]+)>)/gi,""))}function c(e){const a=document.querySelector("#video-activity"),s=new n(".splideVidio",{type:"loop",perPage:1,autoplay:!0,pauseOnHover:!0,pagination:!1,breakpoints:{640:{perPage:1},768:{perPage:1}}});let t=1;e.forEach(i=>{const o=document.createElement("li");o.classList.add("splide__slide"),o.setAttribute("data-splide-html-video",`https://cms.iqralabs.id/images/${i.video}`),t===1&&(o.innerHTML=`
            <img src="${p}" alt="Arie Untung dan Fenita Arie memakai Iqralabs">
          `),a.appendChild(o),t++}),s.mount({Video:l})}function m(e){const a=document.querySelector("#partner-api"),s=new n(".partnerapi",{type:"loop",perPage:4,pagination:!1,arrows:!1,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:2},768:{perPage:2}}});e.forEach(t=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
    <a href="${t.url}" title="${d(t.description)}">
      <img src="https://cms.iqralabs.id/images/${t.photo}" alt="${d(t.description)}" class="img-fluid w-100" />
    </a>
    `,a.appendChild(i)}),s.mount({Video:l})}function u(e){const a=document.querySelector("#list-testimoni"),s=new n("#testimoni",{type:"loop",perPage:3,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(t=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
        <div class="row">
                        <div class="col-lg-12 col-md-12 col-12">
                          <div class="testimony_box">
                            <img src="https://cms.iqralabs.id/images/${t.photo}" alt="Photo Aybun" class="testimony_image">
                            <h2>${t.fullname}</h2>
                            ${t.comment}
                          </div>
                        </div>
                      </div>
        `,a.appendChild(i)}),s.mount({Video:l})}r.get("https://iqralabs.id/api/testimoni").then(e=>{const a=e.data.data;u(a)}).catch(e=>{console.error("Gagal hit API testimoni",e)});r.get("https://iqralabs.id/api/partner").then(async e=>{const a=e.data;m(a.data)}).catch(e=>{console.error("Gagal hit API partner",e)});r.get("https://iqralabs.id/api/video").then(e=>{const a=e.data.data;c(a)}).catch(e=>{console.error("Gagal hit API video keseruan",e)});
