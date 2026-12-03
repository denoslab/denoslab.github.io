---
layout: event
lang: vi
title: Bài báo Starfish-FL về phân tích liên kết bằng tác tử được đăng trên ACM Transactions on Computing for Healthcare
seo_title: Starfish-FL được đăng trên ACM Transactions on Computing for Healthcare
permalink: /vi/news/starfish-fl-acm-health/
date: 2026-08-25
display_date: 25 tháng 8, 2026
description: Bài báo Starfish-FL, Harnessing Agentic Federated Analytics của DENOS Lab được đăng trên ACM Transactions on Computing for Healthcare, với khung mã nguồn mở có sẵn trên GitHub.
hero: /images/news/20260825-starfish-fl-acm-health/starfish-fl-logo.png
hero_alt: Logo Starfish-FL, học liên kết bằng tác tử trên Python và R
hero_link: none
---
Bài báo [*Starfish-FL: Harnessing Agentic Federated Analytics*](https://dl.acm.org/doi/10.1145/3843774) của DENOS Lab đã được đăng trên ACM Transactions on Computing for Healthcare. Các tác giả gồm [Yunkai Bao](/vi/team/yunkai-bao/), [Zainab Saad](/vi/team/zainab-saad/), [Farhan Abbas](/vi/team/farhan-abbas/), Kaue Duarte, Tolulope Sajobi, Bijoy Menon, Jiayu Zhou và [TS. Steve Drew](/vi/team/steve-drew/), đến từ Khoa Kỹ thuật Điện và Phần mềm, Khoa Khoa học Thần kinh Lâm sàng và Khoa Khoa học Sức khỏe Cộng đồng của Đại học Calgary cùng Trường Thông tin thuộc Đại học Michigan. Khung này là mã nguồn mở theo giấy phép Apache 2.0 tại [github.com/denoslab/starfish-fl](https://github.com/denoslab/starfish-fl), và là thành phần học và phân tích liên kết trong dự án STARFISH của phòng thí nghiệm về chia sẻ dữ liệu y tế an toàn và có thể giao dịch.

Học liên kết (FL) cho phép các bệnh viện và viện nghiên cứu cùng nhau xây dựng mô hình mà không phải gộp hồ sơ bệnh nhân, nhưng việc điều phối, giám sát và diễn giải một phép phân tích liên kết vẫn nằm ngoài tầm với của các nhà thống kê sinh học và bác sĩ lâm sàng, những người cần nó nhất. Starfish-FL thu hẹp khoảng cách đó bằng một bộ khung tác tử nhiều tầng cho phân tích y tế giữa các tổ chức, được xây dựng quanh một bất biến an toàn duy nhất. Mô hình ngôn ngữ lớn chỉ đóng vai trò tư vấn và không thể tự mình kích hoạt các hành động hệ trọng. Các tác tử hoạt động ở ba tầng. Một Autonomous Experiment Agent điều phối các thí nghiệm từ đầu đến cuối thông qua các công cụ dòng lệnh, một Embedded Router Agent đảm nhận việc tổng hợp thích ứng, dừng sớm và phân loại sự cố, còn các Controller Agent Hooks tạo ra bản tóm tắt theo từng điểm, cờ báo ngoại lệ và tín hiệu hội tụ cho những người vận hành mỗi điểm.

Ba chính sách an toàn lai là SafeStop, SafeAggregate và SafeTriage đặt mọi thao tác loại trừ điểm, dừng sớm và khôi phục sau các điều kiện tiên quyết mang tính tất định, nên một lỗi của mô hình ngôn ngữ không thể gây ra chuyển trạng thái thiếu an toàn chừng nào bản thân các chốt chặn còn đúng. Mọi tính năng tác tử đều là tùy chọn và lùi về học liên kết tiêu chuẩn một cách êm thấm khi bị tắt. Bên dưới, nền tảng cung cấp 21 bản cài đặt tác vụ trên cả Python và R, từ hồi quy logistic và mô hình nguy cơ tỷ lệ Cox đến đường cong Kaplan-Meier, mô hình Poisson và nhị thức âm, hồi quy kiểm duyệt và đa bổ khuyết, mỗi bản đều có sẵn các chẩn đoán thống kê để nhà nghiên cứu có thể làm việc bằng ngôn ngữ họ vốn dùng.

Phần đánh giá được thực hiện trên bốn nhà cung cấp LLM với khoảng tin cậy từ các lần chạy lặp lại. Việc lựa chọn tác vụ đạt độ chính xác khoảng 97 phần trăm với các mô hình được lưu trữ sẵn, chính sách SafeStop trực tuyến tiết kiệm 50 đến 70 phần trăm số vòng huấn luyện mà không mất độ chính xác, và phép kiểm chứng chính sách an toàn cho thấy tỷ lệ hành động an toàn 100 phần trăm khi lỗi được chủ động cài vào, xác nhận rằng chính các chốt chặn tất định, chứ không phải mô hình ngôn ngữ, mới là thứ giữ gìn sự an toàn.

Mã nguồn, tài liệu và một môi trường thử nghiệm dựa trên Docker để chạy thử toàn bộ hệ thống tại chỗ đều có trên [GitHub](https://github.com/denoslab/starfish-fl), với tài liệu tham chiếu API đầy đủ tại [denoslab.github.io/starfish-fl](https://denoslab.github.io/starfish-fl/). Chúc mừng Yunkai, Zainab, Farhan và các cộng sự của chúng tôi.
