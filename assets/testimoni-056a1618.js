import{S as o,V as n}from"./splide-extension-video.esm-a5b183bb.js";import{a as l}from"./axios-4d564c32.js";function r(e){return e===null||e===""?!1:(e=e.toString(),e.replace(/(<([^>]+)>)/gi,""))}function d(e){const i=document.querySelector("#video-activity"),s=new o(".splideVidio",{type:"loop",perPage:1,autoplay:!0,pauseOnHover:!0,pagination:!1,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(a=>{console.log("Video loaded",a);const t=document.createElement("li");t.classList.add("splide__slide"),t.setAttribute("data-splide-html-video",`https://cms.iqralabs.id/images/${a.video}`),t.innerHTML=`
        <img src="https://cms.iqralabs.id/images/${a.image_thumbnail}" alt="Arie Untung dan Fenita Arie memakai Iqralabs">
      `,i.appendChild(t)}),s.mount({Video:n})}function p(e){const i=document.querySelector("#partner-api"),s=new o(".partnerapi",{type:"loop",perPage:4,pagination:!1,arrows:!1,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:2},768:{perPage:2}}});e.forEach(a=>{const t=document.createElement("li");t.classList.add("splide__slide"),t.innerHTML=`
    <a href="${a.url}" title="${r(a.description)}">
      <img src="https://cms.iqralabs.id/images/${a.photo}" alt="${r(a.description)}" class="img-fluid w-100" />
    </a>
    `,i.appendChild(t)}),s.mount({Video:n})}function c(e){const i=document.querySelector("#list-testimoni"),s=new o("#testimoni",{type:"loop",perPage:3,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(a=>{const t=document.createElement("li");t.classList.add("splide__slide"),t.innerHTML=`
        <div class="row">
                        <div class="col-lg-12 col-md-12 col-12">
                          <div class="testimony_box">
                            <img src="https://cms.iqralabs.id/images/${a.photo}" alt="Photo Aybun" class="testimony_image">
                            <h2>${a.fullname}</h2>
                            ${a.comment}
                          </div>
                        </div>
                      </div>
        `,i.appendChild(t)}),s.mount({Video:n})}l.get("https://iqralabs.id/api/testimoni").then(e=>{const i=e.data.data;c(i)}).catch(e=>{console.error("Gagal hit API testimoni",e)});l.get("https://iqralabs.id/api/partner").then(async e=>{const i=e.data;p(i.data)}).catch(e=>{console.error("Gagal hit API partner",e)});l.get("https://iqralabs.id/api/video").then(e=>{const i=e.data.data;d(i)}).catch(e=>{console.error("Gagal hit API video keseruan",e)});
