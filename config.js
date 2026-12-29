/**
 * CẤU HÌNH THIỆP CƯỚI - CHỈNH SỬA TẤT CẢ NỘI DUNG TẠI ĐÂY
 * Sau khi sửa file này, lưu lại và push lên GitHub Pages là xong.
 */
window.WEDDING_CONFIG = {
  // 1. Tiêu đề trang web (hiển thị trên tab trình duyệt)
  meta: {
    title: "Thiệp Cưới Nguyễn Quyền & Ngô Bích Ngọc",
  },

  // 2. Thông tin Cô Dâu & Chú Rể & Gia Đình
  couple: {
    groomName: "Nguyễn Quyền",
    brideName: "Ngô Bích Ngọc",
    groomShortName: "Nguyễn Quyền",
    brideShortName: "Bích Ngọc",
    groomParents: {
      father: "Ông: Nguyễn Văn Kháng",
      mother: "Bà: Trần Thị Lan",
      address: "TDP Vĩnh Kiều - Phường Đồng Nguyên - Tỉnh Bắc Ninh",
    },
    brideParents: {
      father: "Ông: Ngô Trọng Chiểu",
      mother: "Bà: Trần Thị Liên",
      address: "TDP Vĩnh Kiều - Phường Đồng Nguyên - Tỉnh Bắc Ninh",
    },
  },

  // 3. Thời gian & Địa điểm diễn ra ngày cưới (dùng cho đồng hồ đếm ngược & hiển thị)
  events: {
    // Định dạng ISO: YYYY-MM-DDTHH:mm:ss+07:00
    countdownTarget: "2027-01-17T13:00:00+07:00",
    ceremony: {
      title: "Lễ Thành Hôn",
      timeText: "13:00 - Chủ Nhật",
      dateText: "17.01.2027",
      lunarDateText: "(Tức ngày 10 tháng 12 năm Bính Ngọ)",
      venue: "TẠI TƯ GIA NHÀ TRAI",
      address: "TDP Vĩnh Kiều - Phường Đồng Nguyên - Tỉnh Bắc Ninh",
      mapUrl:
        "https://www.google.com/maps/place/Khu+ph%E1%BB%91+V%C4%A9nh+Ki%E1%BB%81u+-+ph%C6%B0%E1%BB%9Dng+%C4%90%E1%BB%93ng+Nguy%C3%AAn+-+B%E1%BA%AFc+Ninh/data=!4m7!3m6!1s0x31350900684e8d6d:0x405c6a1459dea33d!8m2!3d21.1309008!4d105.9833449!16s%2Fg%2F11nc0cl32m!19sChIJbY1OaAAJNTERPaPeWRRqXEA?authuser=0&hl=vi&g_ep=EgoyMDI2MTIxNi4wIJJjKgBIAVAD&rclk=1",
    },
    brideCeremony: {
      title: "Lễ Vu Quy",
      timeText: "13:00 - Chủ Nhật",
      dateText: "17.01.2027",
      lunarDateText: "(Tức ngày 10 tháng 12 năm Bính Ngọ)",
      venue: "TẠI TƯ GIA NHÀ GÁI",
      address: "TDP Vĩnh Kiều - Phường Đồng Nguyên - Tỉnh Bắc Ninh",
      mapUrl:
        "https://www.google.com/maps/place/Khu+ph%E1%BB%91+V%C4%A9nh+Ki%E1%BB%81u+-+ph%C6%B0%E1%BB%9Dng+%C4%90%E1%BB%93ng+Nguy%C3%AAn+-+B%E1%BA%AFc+Ninh/data=!4m7!3m6!1s0x31350900684e8d6d:0x405c6a1459dea33d!8m2!3d21.1309008!4d105.9833449!16s%2Fg%2F11nc0cl32m!19sChIJbY1OaAAJNTERPaPeWRRqXEA?authuser=0&hl=vi&g_ep=EgoyMDI2MTIxNi4wIJJjKgBIAVAD&rclk=1",
    },
    party: {
      title: "Bữa Cơm Thân Mật",
      timeText: "17:00 - Thứ Bảy",
      dateText: "16.01.2027",
      lunarDateText: "(Tức ngày 09 tháng 12 năm Bính Ngọ)",
      venue: "TẠI TƯ GIA",
      address: "TDP Vĩnh Kiều - Phường Đồng Nguyên - Tỉnh Bắc Ninh",
      mapUrl:
        "https://www.google.com/maps/place/Khu+ph%E1%BB%91+V%C4%A9nh+Ki%E1%BB%81u+-+ph%C6%B0%E1%BB%9Dng+%C4%90%E1%BB%93ng+Nguy%C3%AAn+-+B%E1%BA%AFc+Ninh/data=!4m7!3m6!1s0x31350900684e8d6d:0x405c6a1459dea33d!8m2!3d21.1309008!4d105.9833449!16s%2Fg%2F11nc0cl32m!19sChIJbY1OaAAJNTERPaPeWRRqXEA?authuser=0&hl=vi&g_ep=EgoyMDI2MTIxNi4wIJJjKgBIAVAD&rclk=1",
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
    speed: 1, // Tốc độ cuộn (px mỗi 25ms)
  },

  // 6. Cấu hình Google Apps Script Web App (1 link lưu vào 2 tab: rsvp & wish)
  googleSheets: {
    gasWebAppUrl:
      "https://script.google.com/macros/s/AKfycbwu2II1LpJIPVhYZhKwwVOLaQsWk_q6h3qta1DretFsPsR-3BR9chn7jc67dxK8u0u-4Q/exec",
  },
};
