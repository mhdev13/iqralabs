import"./global-eefcfd4f.js";import{a as n}from"./axios-4d564c32.js";import"./livechat-55ad71f7.js";function r(a){const i=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],s=a.split("-"),e=parseInt(s[0]),l=parseInt(s[1]),c=parseInt(s[2]);if(isNaN(e)||isNaN(l)||isNaN(c))return"Format tanggal tidak valid";const t=i[l-1];return`${c} ${t} ${e}`}const o=document.getElementById("row");n.get("https://api.iqralabs.co.id/public/playing-class",{headers:{Authorization:"cvowxhkzDw7zrXdgc3qRQG9PSOX2SmcL"}}).then(a=>{a.data.data.forEach(s=>{o.insertAdjacentHTML("beforeend",`
        <div class="col-lg-12 col-md-12 col-12">
          <a href="/edu-labs/detail?labs=${s.id}">
            <div class="box-class shadow-sm">
              <div class="row">
                <div class="col-lg-4 col-md-6 col-12">
                  <img
                    src="${s.image}"
                    alt="Ilustrasi Kelas"
                    class="w-75 img-fluid"
                  />
                </div>
                <div class="col-lg-8 col-md-6 col-12">
                  <h3 class="fw-bold text-primary mb-3">
                    ${s.title}
                  </h3>
                  <h4 class="mb-3">
                    <span class="span-flex fw-semi-medium text-primary me-5"
                      ><i class="bi bi-circle-fill text-primary me-3"></i
                      >${s.organizer_name}</span
                    >
                    <span class="span-flex fw-bold text-primary fs-6"
                      ><i class="bi bi-broadcast text-success fs-4 me-3"></i
                      >${s.class_type}</span
                    >
                  </h4>
                  <p class="mb-3 text-primary fw-bold">
                    <span class="span-flex me-5"
                      ><i class="bi bi-people fs-4 me-3"></i>${s.total_attendance} anak</span
                    >
                    <span class="span-flex me-5"
                      ><i class="bi bi-calendar fs-4 me-3"></i>${r(s.class_date)}</span
                    >
                    <span class="span-flex me-5"
                      ><i class="bi bi-clock fs-4 me-3"></i>${s.class_hour_time}</span
                    >
                  </p>
                  <p class="mb-3">
                    ${s.activity_description}
                  </p>
                </div>
              </div>
            </div>
          </a>
        </div>
        `)})}).catch(a=>{console.log(a)});
