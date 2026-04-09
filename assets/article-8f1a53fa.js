import{S as l}from"./splide.esm-688b6f4b.js";import{a as n}from"./axios-4d564c32.js";function o(e){return e===null||e===""?!1:(e=e.toString(),e.replace(/(<([^>]+)>)/gi,""))}function r(e){const t=document.querySelector("#video-activity"),s=new l(".splideVidio",{type:"loop",perPage:1,autoplay:!0,pauseOnHover:!0,pagination:!1,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(i=>{const a=document.createElement("li");a.classList.add("splide__slide"),a.setAttribute("data-splide-html-video",`https://cms.iqralabs.id/images/${i.video}`),a.innerHTML=`
        <img src="https://cms.iqralabs.id/images/${i.image_thumbnail}" alt="Arie Untung dan Fenita Arie memakai Iqralabs">
      `,t.appendChild(a)}),s.mount()}function d(e){const t=document.querySelector("#partner-api"),s=new l(".partnerapi",{type:"loop",perPage:4,pagination:!1,arrows:!1,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:2},768:{perPage:2}}});e.forEach(i=>{const a=document.createElement("li");a.classList.add("splide__slide"),a.innerHTML=`
    <a href="${i.url}" title="${o(i.description)}">
      <img src="https://cms.iqralabs.id/images/${i.photo}" alt="${o(i.description)}" class="img-fluid w-100" />
    </a>
    `,t.appendChild(a)}),s.mount()}function p(e){const t=document.querySelector("#list-testimoni"),s=new l("#testimoni",{type:"loop",perPage:3,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(i=>{const a=document.createElement("li");a.classList.add("splide__slide"),a.innerHTML=`
        <div class="row">
                        <div class="col-lg-12 col-md-12 col-12">
                          <div class="testimony_box">
                            <img src="https://cms.iqralabs.id/images/${i.photo}" alt="Photo Aybun" class="testimony_image">
                            <h2>${i.fullname}</h2>
                            ${i.comment}
                          </div>
                        </div>
                      </div>
        `,t.appendChild(a)}),s.mount()}n.get("https://iqralabs.id/api/testimoni").then(e=>{const t=e.data.data;p(t)}).catch(e=>{console.error("Gagal hit API testimoni",e)});n.get("https://iqralabs.id/api/partner").then(async e=>{const t=e.data;d(t.data)}).catch(e=>{console.error("Gagal hit API partner",e)});n.get("https://iqralabs.id/api/video").then(e=>{const t=e.data.data;r(t)}).catch(e=>{console.error("Gagal hit API video keseruan",e)});function c(e){const t=document.querySelector("#splide__list"),s=new l("#splide-article-fetch",{type:"loop",perPage:3,breakpoints:{768:{perPage:1},1200:{perPage:2}},pagination:!1,gap:"1.3rem"});e.forEach(i=>{const a=document.createElement("li");a.classList.add("splide__slide","d-flex"),a.innerHTML=`
            <div class="card text-center" style="background: #FFFFFF">
                <div class="card-body">
                    <img class="img-fluid w-100" src="${i.jetpack_featured_media_url}" alt="">
                    <p class="card-text">${i.title.rendered}</p>
                    <a href="${i.link}" class="btn btn-warning">Read more</a>
                </div>
            </div>`,t.appendChild(a)}),s.mount()}n.get("https://blog.iqralabs.id/wp-json/wp/v2/posts").then(e=>{const t=e.data;c(t)}).catch(e=>{console.error("Gagal hit API blog/post",e)});
