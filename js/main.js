document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  
  // 데이터 로드 (ID 선택자 매칭 확인)
  loadItems("json/tohome_bargain.json", "#bargain-list", "grid");
  loadItems("json/tohome_new.json", "#new-list", "grid");
  loadItems("json/tohome_md.json", "#md-list", "grid");
  loadItems("json/tohome_barley.json", "#barley-list", "grid");
  loadItems("json/tohome_special.json", "#special-list", "list");
  
  // 중간 띠 배너 로드
  loadMidBanners("json/tohome_mid_banner.json", "#mid-banner-area");
});

// 옆으로 밀리는 슬라이더 로직
async function initSlider() {
  const res = await fetch("json/tohome_banner.json");
  const data = await res.json();
  const track = document.getElementById("slider-track");
  let idx = 0;

  if (track && data.length > 0) {
    track.innerHTML = ""; // 초기화
    data.forEach(item => {
      track.innerHTML += `<img src="${item.main_img}" alt="${item.title}">`;
    });

    setInterval(() => {
      idx = (idx + 1) % data.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
    }, 4000);
  }
}

async function loadItems(url, selector, type) {
  const res = await fetch(url);
  const data = await res.json();
  const box = document.querySelector(selector);
  if(!box) return;

  data.forEach(item => {
    if(type === "grid") {
      const originalPriceText = (item.original_price && item.original_price > item.price) 
                                ? `<span class="original-price">${item.original_price.toLocaleString()}원</span>` : "";
      box.innerHTML += `
        <div class="product-card">
          <div class="img-box">
            <img src="${item.main_img}" alt="${item.name}">
            ${item.discount && item.discount !== '0%' ? `<div class="discount-badge">${item.discount}</div>` : ""}
          </div>
          <div class="product-info">
            <h4>${item.name}</h4>
            <div class="price-area">
              <span class="current-price">${item.price.toLocaleString()}원</span>
              ${originalPriceText}
            </div>
            <div class="cart-btn-mock">🛒</div>
          </div>
        </div>
      `;
    } else {
      // 오일 특집 등 가로 리스트형
      box.innerHTML += `
        <div class="special-item">
          <div class="img-box"><img src="${item.main_img}" alt="${item.name}"></div>
          <div class="product-info">
            <h4>${item.name}</h4>
            <div class="price-area">
                <span class="current-price">${item.price.toLocaleString()}원</span>
            </div>
            <div class="cart-btn-mock" style="width:30px; height:30px; font-size:14px; bottom:10px;">🛒</div>
          </div>
        </div>
      `;
    }
  });
}

async function loadMidBanners(url, selector) {
  const res = await fetch(url);
  const data = await res.json();
  const box = document.querySelector(selector);
  if(!box) return;
  data.forEach(item => {
    box.innerHTML += `<div class="mid-banner-item"><img src="${item.main_img}" alt="${item.title}"></div>`;
  });
}