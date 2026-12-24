// Nội dung các trang chính sách (/chinh-sach/[slug]).
// Chỉ ghi những cam kết shop đã công bố trên web. Có thời hạn cụ thể (số ngày đổi
// trả, số tháng bảo hành...) thì thêm vào đây, các trang tự cập nhật.

export interface Policy {
  slug: string;
  title: string;
  /** Mô tả ngắn: dùng cho đầu trang và meta description */
  summary: string;
  sections: { heading: string; items: string[] }[];
}

export const policies: Policy[] = [
  {
    slug: "bao-hanh-doi-tra",
    title: "Bảo hành và đổi trả",
    summary:
      "Máy mua tại Dev Pồ được bảo hành thế nào, lỗi sim trên iPhone Lock xử lý ra sao và khi nào được đổi hoặc sửa miễn phí.",
    sections: [
      {
        heading: "iPhone Lock",
        items: [
          "Lỗi sim ghép được xử lý miễn phí trọn đời máy, kể cả khi mất sóng sau khi cập nhật iOS.",
          "Phần cứng được bảo hành tại cửa hàng. Bạn hỏi rõ thời hạn của từng máy trước khi chốt.",
          "Lỗi sim thường xử lý được từ xa: làm theo trang Fix lỗi iPhone Lock hoặc nhắn Zalo để kỹ thuật hướng dẫn.",
        ],
      },
      {
        heading: "iPhone Quốc tế",
        items: [
          "Phần cứng được bảo hành tại cửa hàng. Bạn hỏi rõ thời hạn của từng máy trước khi chốt.",
          "Bạn kiểm tra máy cùng nhân viên trước khi thanh toán.",
        ],
      },
      {
        heading: "iPad",
        items: [
          "Phần cứng được bảo hành tại cửa hàng theo chính sách ghi trên hoá đơn, kèm hỗ trợ kỹ thuật và cài đặt trọn đời.",
          "Trong thời gian đầu sử dụng, máy phát sinh lỗi từ nhà sản xuất hoặc lỗi không do người dùng gây ra thì được đổi hoặc sửa miễn phí.",
        ],
      },
      {
        heading: "Khi cần bảo hành",
        items: [
          "Nhắn Zalo hoặc gọi hotline, mô tả lỗi kèm ảnh hoặc video.",
          "Mang máy và hoá đơn tới cửa hàng. Khách ở xa nhắn trước để được hướng dẫn cách gửi máy.",
        ],
      },
    ],
  },
  {
    slug: "giao-hang-thanh-toan",
    title: "Giao hàng và thanh toán",
    summary:
      "Dev Pồ giao hàng miễn phí toàn quốc, gửi video máy thật trước khi chốt và nhận nhiều hình thức thanh toán, trả góp.",
    sections: [
      {
        heading: "Giao hàng",
        items: [
          "Giao toàn quốc, miễn phí vận chuyển.",
          "Trước khi chốt, Dev Pồ gửi video máy thật để bạn xem ngoại hình và tình trạng máy.",
          "Bạn kiểm tra máy khi nhận hàng. Việc kiểm tra trước khi thanh toán tuỳ đơn vị vận chuyển, nhân viên báo rõ khi lên đơn.",
        ],
      },
      {
        heading: "Mua tại cửa hàng",
        items: [
          "Kỹ thuật kiểm tra IMEI, iCloud, MDM và tình trạng máy cùng bạn trước khi thanh toán.",
        ],
      },
      {
        heading: "Thanh toán và trả góp",
        items: [
          "Nhận tiền mặt, chuyển khoản và quẹt thẻ tín dụng.",
          "Trả góp 0% áp dụng qua thẻ tín dụng, phí chuyển đổi tuỳ ngân hàng phát hành thẻ.",
          "Góp qua công ty tài chính có lãi. Bạn xem trước tiền lãi và tổng tiền ở công cụ Tính trả góp.",
        ],
      },
    ],
  },
  {
    slug: "bao-mat",
    title: "Bảo mật thông tin",
    summary:
      "Web devpo.vn nhận những thông tin nào của bạn, dùng vào việc gì và cách yêu cầu xem, sửa hoặc xoá.",
    sections: [
      {
        heading: "Thông tin bạn gửi cho Dev Pồ",
        items: [
          "Họ tên và số điện thoại khi bạn đăng ký giveaway hoặc sự kiện quay thưởng.",
          "Số điện thoại và thông tin máy khi bạn điền form báo thu máy.",
          "Nội dung bạn nhắn trong khung chat trên web, Zalo hoặc Messenger.",
        ],
      },
      {
        heading: "Dùng vào việc gì",
        items: [
          "Liên hệ, báo giá, trao quà và hỗ trợ kỹ thuật theo yêu cầu của bạn.",
          "Web dùng Vercel Analytics để đếm lượt xem trang và khung chat TuDongChat để trả lời khách. Hai dịch vụ này xử lý dữ liệu theo chính sách riêng của họ.",
        ],
      },
      {
        heading: "Xem, sửa hoặc xoá thông tin",
        items: [
          "Nhắn Zalo hoặc gọi hotline, cho biết số điện thoại đã đăng ký và yêu cầu của bạn.",
          "Đừng gửi mật khẩu, mã OTP hay mã PIN ngân hàng qua chat hoặc biểu mẫu trên web.",
        ],
      },
    ],
  },
];

export function getPolicyBySlug(slug: string): Policy | undefined {
  return policies.find((p) => p.slug === slug);
}
