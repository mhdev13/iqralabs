import"./jariyahLabsPayment-a1252705.js";import"./testimoni-0ed3d914.js";import"./islamiGames-15289787.js";import{S as l,V as r}from"./splide-extension-video.esm-a5b183bb.js";import{a as d}from"./axios-4a70c6fc.js";function o(e){const a=document.querySelector("#splide__list"),s=new l("#splide-article-fetch",{type:"loop",perPage:3,breakpoints:{768:{perPage:1},1200:{perPage:2}},pagination:!1,gap:"1.3rem"});e.forEach(t=>{const i=document.createElement("li");i.classList.add("splide__slide","d-flex"),i.innerHTML=`
            <div class="card text-center" style="background: #FFFFFF">
                <div class="card-body">
                    <img class="img-fluid w-100" src="${t.jetpack_featured_media_url}" alt="">
                    <p class="card-text">${t.title.rendered}</p>
                    <a href="${t.link}" class="btn btn-warning">Read more</a>
                </div>
            </div>`,a.appendChild(i)}),s.mount({Video:r})}d.get("https://blog.iqralabs.id/wp-json/wp/v2/posts").then(e=>{const a=e.data;o(a)}).catch(e=>{console.error("Gagal hit API blog/post",e)});
