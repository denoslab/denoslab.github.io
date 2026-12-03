---
layout: project
lang: vi
permalink: /vi/projects/starfish/
title: "Chia sẻ dữ liệu y tế an toàn, có thể giao dịch và mang tính tác tử"
card_description: "STARFISH là một khung chia sẻ dữ liệu y tế toàn cầu an toàn và có khả năng tương tác, cho phép mỗi cá nhân kiểm soát dữ liệu của mình trong khi vẫn tạo điều kiện cho nghiên cứu đúng quy định."
description: "STARFISH là khung của DENOS Lab cho việc chia sẻ dữ liệu y tế an toàn, có khả năng tương tác và do từng cá nhân kiểm soát. Thành phần học liên kết của nó, Starfish-FL, là mã nguồn mở và đã được công bố trên ACM Transactions on Computing for Healthcare."
lead: "Một khung chia sẻ dữ liệu y tế toàn cầu an toàn và có khả năng tương tác, cho phép mỗi cá nhân kiểm soát dữ liệu của mình trong khi vẫn tạo điều kiện cho nghiên cứu đúng quy định."
links:
  - label: "Starfish-FL trên GitHub"
    url: https://github.com/denoslab/starfish-fl
    card: true
  - label: "Đọc bài báo"
    url: https://dl.acm.org/doi/10.1145/3843774
    card: true
  - label: "Tài liệu tham chiếu API"
    url: https://denoslab.github.io/starfish-fl/
collaborators:
  - "Kaue Duarte, Tolulope Sajobi và Bijoy Menon, Khoa Khoa học Thần kinh Lâm sàng và Khoa Khoa học Sức khỏe Cộng đồng, Đại học Calgary."
  - "Jiayu Zhou, Trường Thông tin, Đại học Michigan."
---

Dữ liệu y tế có giá trị nhất ở chính nơi khó di chuyển nó nhất. STARFISH xem đó là một bài toán thiết kế chứ không phải một bài toán pháp lý, xây dựng một khung trong đó các bệnh viện và cơ sở nghiên cứu có thể cùng nhau chạy phân tích trong khi mỗi hồ sơ vẫn nằm nguyên ở nơi nó được thu thập và người được hồ sơ mô tả vẫn nắm quyền kiểm soát cách nó được sử dụng.

Starfish-FL là thành phần học và phân tích liên kết, mã nguồn mở theo giấy phép Apache 2.0 và đã được công bố trên ACM Transactions on Computing for Healthcare. Học liên kết (FL) vốn đã cho phép các cơ sở huấn luyện mô hình mà không cần gộp hồ sơ bệnh nhân, nhưng việc điều phối, giám sát và diễn giải một phân tích liên kết vẫn nằm ngoài tầm với của những nhà thống kê sinh học và bác sĩ lâm sàng cần đến nó nhất. Starfish-FL thu hẹp khoảng cách ấy bằng một khung điều khiển tác tử nhiều tầng được xây quanh một bất biến an toàn duy nhất. Mô hình ngôn ngữ lớn chỉ đóng vai trò tư vấn và không thể tự mình kích hoạt một hành động hệ trọng. Một Tác tử Thí nghiệm Tự trị chạy các thí nghiệm từ đầu đến cuối thông qua công cụ dòng lệnh, một Tác tử Định tuyến Nhúng đảm nhận việc tổng hợp thích ứng, dừng sớm và phân loại sự cố, còn các Móc nối Tác tử Điều khiển tạo ra bản tóm tắt theo từng điểm, cờ báo giá trị ngoại lai và tín hiệu hội tụ cho những người vận hành mỗi điểm.

Ba chính sách an toàn lai mang tên SafeStop, SafeAggregate và SafeTriage đặt mọi quyết định loại trừ một điểm, dừng sớm và hành động khôi phục sau các điều kiện tiên quyết tất định, nhờ đó một sai sót của mô hình ngôn ngữ không thể đưa hệ thống vào trạng thái không an toàn. Mọi tính năng tác tử đều chỉ bật khi người dùng chọn và sẽ quay về học liên kết tiêu chuẩn khi bị tắt. Nền tảng cung cấp 21 bản cài đặt tác vụ bằng cả Python và R, từ hồi quy logistic và mô hình rủi ro tỷ lệ Cox đến đường cong Kaplan-Meier, mô hình Poisson và nhị thức âm, hồi quy kiểm duyệt và điền khuyết đa trùng, mỗi tác vụ đều có sẵn các chẩn đoán thống kê để nhà nghiên cứu có thể tiếp tục làm việc bằng ngôn ngữ họ vốn dùng.

Cách tiếp cận này cũng đã được áp dụng cho dữ liệu thử nghiệm thực tế, tái lập các kết quả không thua kém của thử nghiệm đột quỵ đa trung tâm AcT bằng phân tích liên kết mà không cần gộp hồ sơ bệnh nhân.
