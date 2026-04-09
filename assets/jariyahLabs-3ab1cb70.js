import"./global-f876fd4a.js";import{a as s}from"./axios-4d564c32.js";import"./livechat-55ad71f7.js";const l=document.getElementById("row");s.get("https://api.iqralabs.co.id/public/jariyah-labs",{headers:{Authorization:"cvowxhkzDw7zrXdgc3qRQG9PSOX2SmcL"}}).then(i=>{i.data.data.data.forEach(a=>{l.insertAdjacentHTML("beforeend",`
        <div class="col-lg-12 col-md-12 col-12">
          <a href="/jariyah-labs/detail?labs=${a.id}">
            <div class="box-jariyah shadow-sm">
              <div class="row">
                <div class="col-lg-4 col-md-6 col-12">
                  <img
                    src="${a.image}"
                    alt="Ilustrasi"
                    class="w-75 img-fluid"
                  />
                </div>
                <div class="col-lg-8 col-md-6 col-12">
                  <div class="bungkus">
                    <div class="atas mb-5">
                      <h3 class="text-primary fw-bold mb-3">
                        ${a.title}
                      </h3>
                      <h4 class="mb-3">
                        <span class="span-flex fw-semi-medium text-primary me-5"
                          ><i class="bi bi-circle-fill text-primary me-3"></i
                          >${a.organizer_name}</span
                        >
                      </h4>
                    </div>
                    <div class="bawah">
                      <div class="jariyah-info mt-5">
                        <p class="text-primary fw-semi-medium">Terkumpul</p>
                        <p class="text-primary fw-bold">Rp ${parseInt(a.total_donation_amount).toLocaleString()}</p>
                      </div>
                      <div class="progress">
                        <div
                          class="progress-bar bg-warning"
                          role="progressbar"
                          aria-label="Warning example"
                          style="width: ${100-(a.amount-a.total_donation_amount)/a.amount*100}%"
                          aria-valuenow="${a.total_donation_amount}"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
        `)})}).catch(i=>{console.log(i)});
