---
layout: event
lang: vi
title: Jialin Yang trình bày D-RPC tại NeurIPS 2026 ở Atlanta
seo_title: Jialin Yang trình bày Structural Rationale Distillation tại NeurIPS 2026 ở Atlanta
permalink: /vi/news/2026-jialin-yang-neurips-atlanta/
date: 2026-12-09
display_date: 9 tháng 12, 2026
description: Nghiên cứu sinh của DENOS Lab Jialin Yang đã trình bày Structural Rationale Distillation via Reasoning Space Compression tại NeurIPS 2026 ở Atlanta, cùng đồng tác giả chính Jiankun Wang của Đại học Michigan.
hero: /images/news/20261209-jialin-neurips-atlanta/jialin-at-poster.jpg
hero_alt: "Jialin Yang đeo thẻ NeurIPS, đứng cạnh tấm poster D-RPC, phía sau là sơ đồ quy trình và các bảng kết quả"
hero_caption: "Jialin Yang bên tấm poster D-RPC."
hero_class: event-figure--portrait
---
<p class="event-downloads">
  <a class="btn btn--ghost" href="https://arxiv.org/abs/2605.07139" target="_blank" rel="noopener">Đọc bản tiền ấn phẩm D-RPC trên arXiv</a>
  <a class="btn btn--ghost" href="https://neurips.cc/virtual/2026/poster/152271" target="_blank" rel="noopener">Xem bài báo trong chương trình NeurIPS 2026</a>
</p>

ATLANTA. Nghiên cứu sinh của DENOS Lab [Jialin Yang](/vi/team/jialin-yang/) đã trình bày bài báo của phòng thí nghiệm, [*Structural Rationale Distillation via Reasoning Space Compression*](https://arxiv.org/abs/2605.07139), tại NeurIPS 2026 ở Atlanta trong tháng này. NeurIPS, tức Conference on Neural Information Processing Systems, là một trong những diễn đàn cạnh tranh nhất của nghiên cứu trí tuệ nhân tạo. Yang đứng bên tấm poster cùng Jiankun Wang của Đại học Michigan, đồng tác giả chính của bài báo, và cả hai đã giải thích cho khách ghé thăm vì sao một mô hình ngôn ngữ nhỏ học suy luận tốt hơn khi người thầy của nó lần nào cũng giải thích các bài toán tương tự theo cùng một cách.

Bài báo, [được chấp nhận tại hội nghị chính vào tháng 9](/vi/news/2026-neurips-d-rpc/), xem xét cách các mô hình ngôn ngữ lớn (LLM) được chưng cất thành những mô hình gọn nhẹ. Một mô hình học trò nhỏ thường được huấn luyện trên hàng nghìn lời giải chi tiết do một mô hình thầy lớn viết ra, và mô hình thầy hiếm khi giải hai bài toán tương tự theo cùng một cách. Phương pháp của nhóm, Distillation through Reasoning Path Compression hay D-RPC, nén các cấu trúc suy luận của mô hình thầy thành một ngân hàng gọn gồm những lộ trình suy luận có thể tái sử dụng trước khi mô hình học trò được huấn luyện. Với mỗi câu hỏi mới, mô hình thầy truy xuất một lộ trình phù hợp và đi theo nó, nên các bài toán tương tự nhận được những lời giải thích tương tự và mô hình học trò học được những chiến lược có thể dùng lại.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/poster-jialin-jiankun.jpg" alt="Jialin Yang và Jiankun Wang đứng hai bên tấm poster nghiên cứu Structural Rationale Distillation via Reasoning Space Compression trên bảng A410 trong khu trưng bày poster của NeurIPS" caption="Nghiên cứu sinh Jialin Yang, bên trái, và đồng tác giả chính Jiankun Wang của Đại học Michigan bên tấm poster tại NeurIPS 2026 ở Atlanta." %}

Tấm poster nêu những kết quả nổi bật nhất. Với Llama 3.1 8B Instruct của Meta làm mô hình học trò, D-RPC đạt trung bình 73,75 phần trăm trên năm bộ đánh giá về suy luận toán học và suy luận thường thức, so với 70,16 phần trăm của phương pháp chưng cất chain-of-thought tiêu chuẩn. Với Qwen 3 1.7B nhỏ hơn nhiều, phương pháp nâng độ chính xác trên bộ đánh giá MATH ở cấp độ thi đấu lên 59,72 phần trăm từ mức 49,21 phần trăm. Một ngân hàng cỡ trung bình cho kết quả tốt nhất, đúng như phân tích PAC-Bayes của bài báo dự đoán.

Yang được giám đốc phòng thí nghiệm [TS. Steve Drew](/vi/team/steve-drew/) hướng dẫn và TS. Henry Leung đồng hướng dẫn, cả hai đều là đồng tác giả của bài báo. Các tác giả còn lại là TS. Jiayu Zhou của Đại học Michigan và [TS. Jiajun “Gerry” Wu](/vi/team/jiajun-wu/), người đã [bảo vệ luận án tiến sĩ](/vi/news/2026-jiajun-wu-phd-defense/) tại phòng thí nghiệm vào tháng 11. Trong bài viết sau hội nghị, Yang cảm ơn hai thầy hướng dẫn vì “sự hỗ trợ, khích lệ và dìu dắt không ngừng”, cảm ơn Zhou vì “những chỉ dẫn sâu sắc trong suốt nghiên cứu này”, và cảm ơn Wang cùng Wu vì những đóng góp và sự cộng tác của họ.

{% include figure.html src="/images/news/20261209-jialin-neurips-atlanta/jiankun-at-poster.jpg" alt="Jiankun Wang mỉm cười và giơ ngón tay cái trước tấm poster D-RPC trên bảng A410" caption="Đồng tác giả chính Jiankun Wang của Đại học Michigan bên tấm poster." %}

“Đó là một trải nghiệm bổ ích khi được kết nối với các nhà nghiên cứu từ khắp nơi trên thế giới, trao đổi ý tưởng và tìm hiểu những tiến bộ mới nhất về AI”, Yang viết. Anh cũng cảm ơn tất cả những ai đã ghé qua tấm poster và chia sẻ góp ý, đồng thời cho biết anh mong được tiếp tục nghiên cứu này và tìm kiếm những cơ hội hợp tác mới.

D-RPC là bước mới nhất trong chương trình của Yang về nén khả năng suy luận của các mô hình lớn vào những mô hình nhỏ hơn, nằm trong hướng nghiên cứu rộng hơn của phòng thí nghiệm về học phân tán, mô phỏng tác tử và suy luận. Những mô hình nhỏ hơn mà suy luận tốt sẽ chạy được trên phần cứng khiêm tốn, gần nơi dữ liệu tồn tại hơn, điều này quan trọng với những môi trường nhạy cảm về quyền riêng tư như y tế, nơi phần lớn công việc của phòng thí nghiệm diễn ra. Xin chúc mừng Jialin và tất cả các đồng tác giả!
