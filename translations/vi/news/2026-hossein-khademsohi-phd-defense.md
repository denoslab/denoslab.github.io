---
layout: event
lang: vi
title: Hossein KhademSohi bảo vệ thành công luận án tiến sĩ
permalink: /vi/news/2026-hossein-khademsohi-phd-defense/
date: 2026-11-26
display_date: 26 tháng 11, 2026
description: 'Ứng viên tiến sĩ của DENOS Lab Hossein KhademSohi đã bảo vệ thành công luận án Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems tại Đại học Calgary vào ngày 26 tháng 11 năm 2026.'
hero: /images/news/20261126-hossein-phd-defence/defense-committee.jpg
hero_alt: Hossein KhademSohi mỉm cười trước màn chiếu cuộc gọi Zoom với các thành viên hội đồng tham dự từ xa, bên cạnh TS. Steve Drew và các thành viên phòng thí nghiệm
hero_caption: Hossein KhademSohi, ở giữa, sau buổi bảo vệ luận án tiến sĩ cùng TS. Steve Drew, thứ hai từ phải sang, các thành viên phòng thí nghiệm và hội đồng chấm luận án qua Zoom.
---
CALGARY. Ứng viên tiến sĩ của DENOS Lab [Hossein KhademSohi](/vi/team/hossein-khademsohi/) đã bảo vệ thành công luận án tiến sĩ vào thứ Năm, ngày 26 tháng 11, tại Khoa Kỹ thuật Điện và Phần mềm thuộc Trường Kỹ thuật Schulich, Đại học Calgary. Được TS. Steve Drew và TS. Hadi Hemmati đồng hướng dẫn, anh trở thành tiến sĩ thứ hai tốt nghiệp từ DENOS Lab.

Luận án của anh, *Efficient Client Contribution Evaluation in Heterogeneous Federated Learning Systems*, xuất phát từ thực tế rằng các thiết bị khác nhau về bộ nhớ, năng lực tính toán và dữ liệu. Một mạng đầy đủ có thể quá tốn kém đối với một thiết bị nhỏ, và trong học liên kết (FL), các máy khách cùng huấn luyện gửi về những bản cập nhật giúp ích cho mô hình chung ở mức độ không đồng đều. Việc đo lường mức đóng góp ấy vừa chậm vừa khó làm cho đúng, và luận án đặt câu hỏi làm sao đo được nó một cách hiệu quả rồi dùng nó để quyết định ai tham gia huấn luyện, trên mô hình nào và bản cập nhật của họ được tính trọng số bao nhiêu.

Nghiên cứu thứ nhất làm việc trên một thiết bị đơn lẻ. SelfXit học các điểm thoát sớm từ đầu ra của một mô hình tiền huấn luyện cố định trên các đầu vào không gán nhãn, với tìm kiếm kiến trúc mạng nơ-ron (NAS) chọn thiết kế cho các điểm thoát, nhờ đó một đầu vào rời khỏi mạng ngay khi dự đoán đã đủ tin cậy. Trên ResNet-50 với CIFAR-100, phương pháp cần ít hơn 58% số phép toán với mức giảm độ chính xác dưới hai điểm, và không cần dữ liệu có nhãn sau khi triển khai. Nghiên cứu thứ hai, FedOwen, chuyển sang trường hợp nhiều máy khách cùng huấn luyện một mô hình. Việc chấm điểm mọi tổ hợp bản cập nhật của máy khách bằng giá trị Shapley tăng theo hàm mũ với số lượng máy khách, vì vậy FedOwen lấy mẫu các tổ hợp bằng phương pháp lấy mẫu Owen, tái sử dụng những điểm số lặp lại và đưa kết quả vào một thuật toán multi-armed bandit nhằm cân bằng giữa lịch sử đóng góp và việc khám phá những máy khách hiếm khi được chọn. Phương pháp đạt độ chính xác cuối cùng cao nhất ở 28 trên 30 cấu hình bộ dữ liệu và cách phân hoạch.

Nghiên cứu thứ ba, SNOWFL, xử lý trường hợp các máy khách không thể cùng huấn luyện một mô hình giống nhau. Phương pháp ghi nhận đóng góp cho từng bậc kích thước mô hình và từng máy khách trong bậc đó, rồi dùng thông tin này để chọn thành viên tham gia và phân lại kích thước mô hình cho họ, đạt độ chính xác trung bình cao hơn cả bảy phương pháp cơ sở trong cả tám cấu hình được thử nghiệm. Nghiên cứu thứ tư đưa ý tưởng này vào một tác vụ phần mềm thực tế, nơi các công ty cùng tinh chỉnh các bộ điều hợp LoRA cho việc sửa lỗi chương trình tự động trong khi mã nguồn của họ vẫn được giữ kín. Nhờ gán trọng số cho từng bộ điều hợp theo mức đóng góp đo được, Gemma-3-27B giải quyết được 25 vấn đề trên SWE-bench-Live so với 20 của phương pháp cơ sở, tức mức cải thiện tương đối 25%.

{% include figure.html src="/images/news/20261126-hossein-phd-defence/defense-with-supervisor.jpg" alt="Hossein KhademSohi và TS. Steve Drew đứng cạnh nhau giữa các bàn làm việc của DENOS Lab" caption="Hossein KhademSohi cùng người hướng dẫn, TS. Steve Drew." class="event-figure--portrait" %}

Các công trình khác của Hossein gồm SelfXit trên Transactions on Machine Learning Research (TMLR) và FedVSR, phương pháp siêu phân giải video liên kết không phụ thuộc mô hình, tại ACM MMSys. Cả phòng thí nghiệm tự hào về những gì anh đã xây dựng trong suốt chương trình tiến sĩ. Xin chúc mừng TS. KhademSohi!
