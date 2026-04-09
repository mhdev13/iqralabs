import"./jariyahLabsPayment-a1252705.js";import"./learningCenter-8efccfd7.js";import{S as n,V as l}from"./splide-extension-video.esm-a5b183bb.js";import{a as r}from"./axios-4a70c6fc.js";import"./article-6e1f2960.js";import"./islamiGames-15289787.js";function o(e){return e===null||e===""?!1:(e=e.toString(),e.replace(/(<([^>]+)>)/gi,""))}function p(e){const a=document.querySelector("#partner-api"),s=new n(".partnerapi",{type:"loop",perPage:4,pagination:!1,arrows:!1,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:2},768:{perPage:2}}});e.forEach(t=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
    <a href="${t.url}" title="${o(t.description)}">
      <img src="https://cms.iqralabs.id/images/${t.photo}" alt="${o(t.description)}" class="img-fluid w-100" />
    </a>
    `,a.appendChild(i)}),s.mount({Video:l})}function d(e){const a=document.querySelector("#list-testimoni"),s=new n("#testimoni",{type:"loop",perPage:3,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(t=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
        <div class="row">
                        <div class="col-lg-12 col-md-12 col-12">
                          <div class="testimony_box">
                            <img src="https://cms.iqralabs.id/images/${t.photo}" alt="Photo Aybun" class="testimony_image">
                            <h2>${t.fullname}</h2>
                            ${t.comment}
                          </div>
                        </div>
                      </div>
        `,a.appendChild(i)}),s.mount({Video:l})}r.get("https://iqralabs.id/api/testimoni").then(e=>{const a=e.data.data;d(a)}).catch(e=>{console.error("Gagal hit API testimoni",e)});r.get("https://iqralabs.id/api/partner").then(async e=>{const a=e.data;p(a.data)}).catch(e=>{console.error("Gagal hit API partner",e)});
