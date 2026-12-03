---
layout: project
lang: vi
permalink: /vi/projects/federated-learning-edge-orchestration/
title: "Học liên kết cho điều phối dịch vụ biên"
card_description: "Khi học liên kết (FL) lan rộng trên các hạ tầng không đồng nhất, tốc độ hội tụ chậm khiến đám mây và các thiết bị biên chạy pin tiêu tốn quá nhiều năng lượng. Chúng tôi thiết kế các phương pháp FL phân bổ ngân sách cho máy khách theo mức độ sẵn sàng và dấu chân carbon, đồng thời định hướng việc điều phối đám mây và biên tới những triển khai bền vững trong thực tế."
description: "DENOS Lab thiết kế các phương pháp học liên kết phân bổ ngân sách cho máy khách theo mức độ sẵn sàng và dấu chân carbon, đồng thời định hướng việc điều phối dịch vụ đám mây và biên tới những triển khai bền vững trong thực tế."
lead: "Các phương pháp học liên kết phân bổ ngân sách cho máy khách theo mức độ sẵn sàng và dấu chân carbon, đồng thời định hướng việc điều phối đám mây và biên tới những triển khai bền vững trong thực tế."
---

Khi học liên kết (FL) lan rộng trên các hạ tầng không đồng nhất, tốc độ hội tụ chậm khiến đám mây và các thiết bị biên chạy pin tiêu tốn quá nhiều năng lượng. Phòng thí nghiệm thiết kế các phương pháp FL phân bổ ngân sách cho máy khách theo mức độ sẵn sàng và dấu chân carbon, đồng thời định hướng việc điều phối đám mây và biên tới những triển khai bền vững trong thực tế.

Ba mạch nghiên cứu xuyên suốt công việc này. **Lựa chọn máy khách** quyết định ai huấn luyện và vào lúc nào, với việc kéo dài tuổi thọ cho các mạng IoT chạy pin trong FedLE, các ngân sách sẵn sàng từ bỏ giả định rằng mọi máy khách đều kết nối được ở mọi vòng, và phương pháp lấy mẫu Owen giúp ước lượng đóng góp đủ nhanh để dùng ngay khi quá trình huấn luyện còn đang diễn ra. **Thích ứng mô hình** thay đổi những gì mỗi máy khách nhận được, điều chỉnh kích thước mô hình theo hồ sơ carbon và vị trí của máy khách trong FedGreen và phân bổ kích thước một cách linh động để tiết kiệm năng lượng. **Điều phối** đưa các kết quả ấy lên tầng nền tảng, nơi việc dự đoán liên kết mức tiêu thụ năng lượng của khối lượng công việc cho phép các bộ lập lịch container như Kubernetes tính đến carbon mà không phải tập trung dữ liệu vận hành của bất kỳ doanh nghiệp nào.

Nằm bên dưới cả ba mạch ấy là câu hỏi mạng lưới định hình quá trình huấn luyện liên kết như thế nào, được tổng quan cho điện toán biên trong một bài đăng trên ACM Computing Surveys và được đẩy tới giới hạn trong các mạng trên không và không gian, nơi kết nối chập chờn và các máy khách khác biệt nhau nhiều hơn hẳn so với trong một trung tâm dữ liệu.
