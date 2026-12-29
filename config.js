/**
 * CẤU HÌNH THIỆP CƯỚI - CHỈNH SỬA TẤT CẢ NỘI DUNG TẠI ĐÂY
 * Sau khi sửa file này, lưu lại và push lên GitHub Pages là xong.
 */
window.WEDDING_CONFIG = {
  // 1. Tiêu đề trang web (hiển thị trên tab trình duyệt)
  meta: {
    title: "Thiệp Cưới Minh Đức & Thu Hà",
  },

  // 2. Thông tin Cô Dâu & Chú Rể & Gia Đình
  couple: {
    groomName: "Minh Đức",
    brideName: "Thu Hà",
    groomParents: {
      father: "Ông: Nguyễn Bá Hải",
      mother: "Bà: Vũ Thu An",
      address: "TP. Hà Nội",
    },
    brideParents: {
      father: "Ông: Nguyễn Văn Tài",
      mother: "Bà: Lê Thị Thinh",
      address: "TP. Hà Nội",
    },
  },

  // 3. Thời gian & Địa điểm diễn ra ngày cưới (dùng cho đồng hồ đếm ngược & hiển thị)
  events: {
    // Định dạng ISO: YYYY-MM-DDTHH:mm:ss+07:00
    countdownTarget: "2026-12-27T09:30:00+07:00",
    ceremony: {
      title: "Lễ Thành Hôn",
      timeText: "09:30 - Chủ Nhật",
      dateText: "27.12.2026",
      lunarDateText: "(Tức ngày 17 tháng 10 năm Bính Ngọ)",
      venue: "TẠI TƯ GIA NHÀ TRAI",
      address: "Số 1 Lương Yên - Bạch Đằng - Hà Nội",
      mapUrl: "https://maps.google.com/?q=So+1+Luong+Yen+Bach+Dang+Ha+Noi",
    },
    party: {
      title: "Bữa Tiệc Chung Vui",
      timeText: "11:00 - Chủ Nhật",
      dateText: "27.12.2026",
      lunarDateText: "(Tức ngày 17 tháng 10 năm Bính Ngọ)",
      venue: "TẠI TƯ GIA NHÀ GÁI",
      address: "Số 1 Lương Yên - Bạch Đằng - Hà Nội",
      mapUrl: "https://maps.google.com/?q=So+1+Luong+Yen+Bach+Dang+Ha+Noi",
    },
  },

  // 4. Thông tin khách mời nhận từ URL param (VD: ?name=Anh+Minh hoặc ?guest=Chi+Lan)
  guest: {
    defaultName: "Bạn & người thương",
    paramKeys: ["name", "guest", "khach", "to"],
  },

  // 5. Nhạc nền & Tự động cuộn trang
  music: {
    enabled: true,
    autoPlayOnInteract: true,
  },
  autoScroll: {
    enabled: true,
    speed: 0.6, // Tốc độ cuộn (px mỗi frame, 0.5 - 1.5 là vừa)
  },

  // 6. Cấu hình Google Apps Script Web App (1 link lưu vào 2 tab: rsvp & wish)
  googleSheets: {
    gasWebAppUrl:
      "https://script.google.com/macros/s/AKfycbwu2II1LpJIPVhYZhKwwVOLaQsWk_q6h3qta1DretFsPsR-3BR9chn7jc67dxK8u0u-4Q/exec",
  },
};
