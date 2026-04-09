import{S as l,V as o}from"./splide-extension-video.esm-a5b183bb.js";import{a as d}from"./axios-4a70c6fc.js";console.log("Percobaan");function r(e){const a=document.querySelector("#splide__list"),i=new l("#splide-article-fetch",{type:"loop",perPage:3,breakpoints:{768:{perPage:1},1200:{perPage:2}},pagination:!1,gap:"1.3rem"});e.forEach(t=>{const s=document.createElement("li");s.classList.add("splide__slide","d-flex"),s.innerHTML=`
            <div class="card text-center" style="background: #FFFFFF">
                <div class="card-body">
                    <img class="img-fluid w-100" src="${t.jetpack_featured_media_url}" alt="">
                    <p class="card-text">${t.title.rendered}</p>
                    <a href="${t.link}" class="btn btn-warning">Read more</a>
                </div>
            </div>`,a.appendChild(s)}),i.mount({Video:o})}d.get("https://blog.iqralabs.id/wp-json/wp/v2/posts").then(e=>{const a=e.data;r(a)}).catch(e=>{console.error("Gagal hit API blog/post",e)});
