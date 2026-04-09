import"./jariyahLabsPayment-a1252705.js";import"./islamiGames-15289787.js";import{S as l,V as o}from"./splide-extension-video.esm-a5b183bb.js";import{a as n}from"./axios-4a70c6fc.js";function r(e){return e===null||e===""?!1:(e=e.toString(),e.replace(/(<([^>]+)>)/gi,""))}function d(e){const t=document.querySelector("#partner-api"),s=new l(".partnerapi",{type:"loop",perPage:4,pagination:!1,arrows:!1,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:2},768:{perPage:2}}});e.forEach(a=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
    <a href="${a.url}" title="${r(a.description)}">
      <img src="https://cms.iqralabs.id/images/${a.photo}" alt="${r(a.description)}" class="img-fluid w-100" />
    </a>
    `,t.appendChild(i)}),s.mount({Video:o})}function p(e){const t=document.querySelector("#list-testimoni"),s=new l("#testimoni",{type:"loop",perPage:3,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(a=>{const i=document.createElement("li");i.classList.add("splide__slide"),i.innerHTML=`
        <div class="row">
                        <div class="col-lg-12 col-md-12 col-12">
                          <div class="testimony_box">
                            <img src="https://cms.iqralabs.id/images/${a.photo}" alt="Photo Aybun" class="testimony_image">
                            <h2>${a.fullname}</h2>
                            ${a.comment}
                          </div>
                        </div>
                      </div>
        `,t.appendChild(i)}),s.mount({Video:o})}n.get("https://iqralabs.id/api/testimoni").then(e=>{const t=e.data.data;p(t)}).catch(e=>{console.error("Gagal hit API testimoni",e)});n.get("https://iqralabs.id/api/partner").then(async e=>{const t=e.data;d(t.data)}).catch(e=>{console.error("Gagal hit API partner",e)});function c(e){const t=document.querySelector("#splide__list"),s=new l("#splide-article-fetch",{type:"loop",perPage:3,breakpoints:{768:{perPage:1},1200:{perPage:2}},pagination:!1,gap:"1.3rem"});e.forEach(a=>{const i=document.createElement("li");i.classList.add("splide__slide","d-flex"),i.innerHTML=`
            <div class="card text-center" style="background: #FFFFFF">
                <div class="card-body">
                    <img class="img-fluid w-100" src="${a.jetpack_featured_media_url}" alt="">
                    <p class="card-text">${a.title.rendered}</p>
                    <a href="${a.link}" class="btn btn-warning">Read more</a>
                </div>
            </div>`,t.appendChild(i)}),s.mount({Video:o})}n.get("https://blog.iqralabs.id/wp-json/wp/v2/posts").then(e=>{const t=e.data;c(t)}).catch(e=>{console.error("Gagal hit API blog/post",e)});
