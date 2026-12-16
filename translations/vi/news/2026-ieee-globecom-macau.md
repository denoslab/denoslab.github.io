---
layout: event
lang: vi
title: DENOS Lab trình bày FL-MAESTRO tại IEEE GLOBECOM 2026 ở Ma Cao
seo_title: FL-MAESTRO tại IEEE GLOBECOM 2026 ở Ma Cao | DENOS Lab
permalink: /vi/news/2026-ieee-globecom-macau/
date: 2026-12-10
display_date: 10 tháng 12, 2026
description: TS. Steve Drew đã trình bày FL-MAESTRO, một bộ điều phối LLM đa tác tử cho học liên kết trong điều kiện hạn chế tài nguyên do TS. Jiajun Wu chủ trì, tại IEEE GLOBECOM 2026 ở Ma Cao.
hero: /images/news/20261210-globecom-macau/fl-maestro-interactive-session.jpg
hero_alt: "TS. Steve Drew chụp ảnh tự sướng tại trạm số 14 của phiên tương tác ở IEEE GLOBECOM 2026, phía sau là tấm poster FL-MAESTRO trên màn hình lớn và bài báo đang mở trên máy tính xách tay"
hero_caption: "TS. Steve Drew tại trạm FL-MAESTRO trong phiên tương tác của IEEE GLOBECOM 2026 ở Ma Cao."
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2608.20518" target="_blank" rel="noopener">Đọc bài báo FL-MAESTRO trên arXiv</a>
  <a class="btn btn--ghost" href="https://github.com/denoslab/FL-MAESTRO" target="_blank" rel="noopener">Lấy mã nguồn trên GitHub</a>
</p>

MA CAO. Giám đốc phòng thí nghiệm [TS. Steve Drew](/vi/team/steve-drew/) đã trình bày bài báo của DENOS Lab, [*FL-MAESTRO: Multi-Agent LLM Orchestration for Resource-Constrained Federated Learning*](https://arxiv.org/abs/2608.20518), tại IEEE GLOBECOM 2026, tức IEEE Global Communications Conference, diễn ra ở Ma Cao từ ngày 7 đến 11 tháng 12. Ông trình bày trong một phiên tương tác vào thứ Năm, ngày 10 tháng 12, với tấm poster trên màn hình lớn tại trạm số 14 và bài báo mở sẵn trên máy tính xách tay cho những khách muốn xem chi tiết.

Bài báo do [TS. Jiajun “Gerry” Wu](/vi/team/jiajun-wu/) chủ trì, người đã [bảo vệ luận án tiến sĩ](/vi/news/2026-jiajun-wu-phd-defense/) tại phòng thí nghiệm vào tháng 11. Các đồng tác giả là học viên thạc sĩ [Zirui Wang](/vi/team/zirui-wang/), TS. Qiang Ye và TS. Drew, đều thuộc Khoa Kỹ thuật Điện và Phần mềm của Đại học Calgary, cùng TS. Jiayu Zhou của Trường Thông tin thuộc Đại học Michigan.

Học liên kết (FL) huấn luyện một mô hình dùng chung trên điện thoại, xe cộ, thiết bị bay không người lái và cảm biến mà không cần chuyển dữ liệu của chúng đi nơi khác. Trên một mạng biên thực tế, các thiết bị này và đường truyền của chúng liên tục rớt rồi kết nối lại, nên ở mỗi vòng máy chủ phải giải quyết ba câu hỏi cùng một lúc. Máy chủ phải chọn tô pô truyền thông, quyết định mỗi máy khách làm bao nhiêu việc, và chọn quy tắc kết hợp các bản cập nhật của máy khách. Các phương pháp cổ điển cố định hai trong ba yếu tố và chỉ điều chỉnh một. Cái giá phải trả là năng lượng lãng phí trong mỗi vòng, khi một máy khách gần cạn pin vẫn được nhận vào vòng huấn luyện, dùng hết pin cho việc huấn luyện và tải lên, rồi rớt khỏi vòng trước khi bản cập nhật của nó kịp được dùng đến. Trong các thí nghiệm của bài báo, các phương pháp cơ sở tiêu chuẩn mất hơn 30 phần trăm năng lượng mỗi vòng theo cách này.

FL-MAESTRO đưa ra ba quyết định cùng nhau. Ba tác tử mô hình ngôn ngữ lớn (LLM) chuyên biệt, mỗi tác tử phân tích một quyết định, một bộ điều phối gộp các phân tích đó thành một quyết định duy nhất, và một bước kiểm tra tính khả thi không dùng LLM xác nhận quyết định trước khi vòng huấn luyện chạy. Vì bộ điều phối đọc danh sách các máy khách được dự đoán sẽ thất bại của máy chủ, nó giữ lại những máy khách mà bản cập nhật sẽ không bao giờ được tổng hợp. Nó cũng đọc trạng thái của từng máy khách dưới dạng một hồ sơ văn bản thuần, nên cùng một bộ điều phối có thể mở rộng sang các loại thiết bị mới mà không cần mô hình năng lượng riêng cho từng loại.

Trên bộ đánh giá CIFAR-10 non-IID, FL-MAESTRO đạt độ chính xác ngang với phương pháp cơ sở có tính đến năng lượng mạnh nhất, đồng thời giảm năng lượng lãng phí mỗi vòng từ hơn một phần ba xuống gần bằng không. Kết quả vẫn giữ nguyên khi mô hình đám mây GPT-4.1-mini được thay bằng mô hình trọng số mở Qwen3.5-35b chạy cục bộ trên NVIDIA DGX Spark, nên bộ điều phối không phụ thuộc vào dịch vụ đám mây, điều này quan trọng ở những nơi dữ liệu phải được giữ tại chỗ. Các tác giả cho biết lợi thế về độ chính xác qua ba hạt giống ngẫu nhiên là nhất quán về chiều hướng chứ chưa có ý nghĩa thống kê, và họ để dành các triển khai quy mô lớn hơn cho nghiên cứu sau này. Mã nguồn được [công khai trên GitHub](https://github.com/denoslab/FL-MAESTRO).

{% include figure.html src="/images/news/20261210-globecom-macau/iotj-editorial-board-room.jpg" alt="Cánh cửa phòng khiêu vũ đang mở bên cạnh tấm biển IEEE Global Communications Conference 2026 ghi Cuộc họp Ban Biên tập IEEE Internet of Things Journal vào thứ Năm, ngày 10 tháng 12" caption="Phòng họp của Cuộc họp Ban Biên tập IEEE Internet of Things Journal tại IEEE GLOBECOM 2026." %}

Chuyến đi còn bao gồm cả công tác biên tập. TS. Drew là Biên tập viên Liên kết của IEEE Internet of Things Journal, và ông đã tham dự Cuộc họp Ban Biên tập của tạp chí được tổ chức tại hội nghị vào buổi chiều cùng ngày.

FL-MAESTRO kết nối hai mạch nghiên cứu của phòng thí nghiệm về học phân tán, mô phỏng tác tử và suy luận. Công trình áp dụng các tác tử LLM vào chính việc điều phối học liên kết, để việc huấn luyện trên các thiết bị biên chạy bằng pin dành năng lượng cho những bản cập nhật thực sự được dùng. Xin chúc mừng Gerry và tất cả các đồng tác giả!
