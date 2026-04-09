import"./jariyahLabsPayment-a1252705.js";import"./article-6e1f2960.js";import"./islamiGames-15289787.js";import{S as p,V as s}from"./splide-extension-video.esm-a5b183bb.js";import{a as n}from"./axios-4a70c6fc.js";function r(e){return e===null||e===""?!1:(e=e.toString(),e.replace(/(<([^>]+)>)/gi,""))}function l(e){const i=document.querySelector("#partner-api"),o=new p(".partnerapi",{type:"loop",perPage:4,pagination:!1,arrows:!1,autoplay:!0,pauseOnHover:!0,gap:20,padding:15,breakpoints:{640:{perPage:2},768:{perPage:2}}});e.forEach(a=>{const t=document.createElement("li");t.classList.add("splide__slide"),t.innerHTML=`
      <a href="${a.url}" title="${r(a.description)}">
        <img src="https://cms.iqralabs.id/images/${a.photo}" alt="${r(a.description)}" class="img-fluid w-100" />
      </a>
      `,i.appendChild(t)}),o.mount({Video:s})}n.get("https://iqralabs.id/api/partner").then(async e=>{const i=e.data;l(i.data)}).catch(e=>{console.error("Gagal hit API partner",e)});
