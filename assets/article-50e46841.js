import{S as l,V as o}from"./splide-extension-video.esm-a5b183bb.js";import{a as n}from"./axios-4d564c32.js";function d(e){return e===null||e===""?!1:(e=e.toString(),e.replace(/(<([^>]+)>)/gi,""))}function r(e){const i=document.querySelector("#video-activity"),s=new l(".splideVidio",{type:"loop",perPage:1,autoplay:!0,pauseOnHover:!0,pagination:!1,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(a=>{console.log("Video loaded",a);const t=document.createElement("li");t.classList.add("splide__slide"),t.setAttribute("data-splide-html-video",`https://cms.iqralabs.id/images/${a.video}`),t.innerHTML=`
        <img src="https://cms.iqralabs.id/images/${a.image_thumbnail}" alt="Arie Untung dan Fenita Arie memakai Iqralabs">
      `,i.appendChild(t)}),s.mount({Video:o})}function p(e){const i=document.querySelector("#partner-api"),s=new l(".partnerapi",{type:"loop",perPage:4,pagination:!1,arrows:!1,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:2},768:{perPage:2}}});e.forEach(a=>{const t=document.createElement("li");t.classList.add("splide__slide"),t.innerHTML=`
    <a href="${a.url}" title="${d(a.description)}">
      <img src="https://cms.iqralabs.id/images/${a.photo}" alt="${d(a.description)}" class="img-fluid w-100" />
    </a>
    `,i.appendChild(t)}),s.mount({Video:o})}function c(e){const i=document.querySelector("#list-testimoni"),s=new l("#testimoni",{type:"loop",perPage:3,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:1},768:{perPage:1}}});e.forEach(a=>{const t=document.createElement("li");t.classList.add("splide__slide"),t.innerHTML=`
        <div class="row">
                        <div class="col-lg-12 col-md-12 col-12">
                          <div class="testimony_box">
                            <img src="https://cms.iqralabs.id/images/${a.photo}" alt="Photo Aybun" class="testimony_image">
                            <h2>${a.fullname}</h2>
                            ${a.comment}
                          </div>
                        </div>
                      </div>
        `,i.appendChild(t)}),s.mount({Video:o})}n.get("https://iqralabs.id/api/testimoni").then(e=>{const i=e.data.data;c(i)}).catch(e=>{console.error("Gagal hit API testimoni",e)});n.get("https://iqralabs.id/api/partner").then(async e=>{const i=e.data;p(i.data)}).catch(e=>{console.error("Gagal hit API partner",e)});n.get("https://iqralabs.id/api/video").then(e=>{const i=e.data.data;r(i)}).catch(e=>{console.error("Gagal hit API video keseruan",e)});function m(e){const i=document.querySelector("#splide__list"),s=new l("#splide-article-fetch",{type:"loop",perPage:3,breakpoints:{768:{perPage:1},1200:{perPage:2}},pagination:!1,gap:"1.3rem"});e.forEach(a=>{const t=document.createElement("li");t.classList.add("splide__slide","d-flex"),t.innerHTML=`
            <div class="card text-center" style="background: #FFFFFF">
                <div class="card-body">
                    <img class="img-fluid w-100" src="${a.jetpack_featured_media_url}" alt="">
                    <p class="card-text">${a.title.rendered}</p>
                    <a href="${a.link}" class="btn btn-warning">Read more</a>
                </div>
            </div>`,i.appendChild(t)}),s.mount({Video:o})}n.get("https://blog.iqralabs.id/wp-json/wp/v2/posts").then(e=>{const i=e.data;m(i)}).catch(e=>{console.error("Gagal hit API blog/post",e)});
