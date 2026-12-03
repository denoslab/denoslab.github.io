---
layout: post
lang: vi
permalink: /vi/blog/denos-lab-badges/
title: "Huy hiệu của DENOS Lab"
seo_title: "Hệ thống huy hiệu của DENOS Lab | DENOS Lab"
date: 2026-09-13
display_date: "13 tháng 9, 2026"
author: Steve Drew
categories: [Đời sống phòng thí nghiệm]
mermaid: true
summary: "Mỗi thành viên giờ đây mang một hàng đĩa tròn nhỏ bên cạnh tên mình. Mỗi chiếc đĩa đánh dấu một điều đã được mở khóa, từ một kỳ thực tập đến một bài báo được chấp nhận. Sơ đồ trong bài cho thấy thứ tự chúng thường xuất hiện."
description: "Hệ thống huy hiệu trên trang web của DENOS Lab, ý nghĩa của từng huy hiệu trong số bảy huy hiệu, cách chúng được nhóm theo màu sắc và thứ tự các thành viên thường đạt được chúng."
---
{% include badge-sprite.html %}
Mỗi thành viên của DENOS Lab mang một hàng đĩa tròn nhỏ bên cạnh tên mình. Mỗi chiếc đĩa là một huy hiệu cho một điều mà thành viên ấy đã mở khóa. Huy hiệu hiển thị trên lưới thành viên, trên trang thành viên và ở đầu mỗi trang hồ sơ. Hãy rê chuột lên một huy hiệu để đọc tên của nó.

## Các huy hiệu

{% include badge-legend.html %}

## Các nhóm màu

Màu sắc phân loại huy hiệu theo loại thành tích đứng sau nó. Xám đá, xanh dương và xanh hải quân đánh dấu các chương trình đào tạo. Cặp màu vàng đánh dấu kết quả nghiên cứu. Xanh lá và tím đánh dấu đóng góp cho phòng thí nghiệm và cho lĩnh vực. Một người có huy hiệu ở cả ba nhóm đã làm được nhiều hơn là chỉ học các môn trên lớp.

## Lộ trình thường gặp

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Gia nhập DENOS Lab"])
    I["&lt;b&gt;Đã mở khóa chương trình thực tập&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Gia nhập qua một kỳ thực tập&lt;/i&gt;"]
    M["&lt;b&gt;Đã mở khóa chương trình thạc sĩ&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Đã nhập học chương trình thạc sĩ&lt;/i&gt;"]
    P["&lt;b&gt;Đã mở khóa chương trình tiến sĩ&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Đã nhập học chương trình tiến sĩ&lt;/i&gt;"]
    SUB["&lt;b&gt;Đã mở khóa nộp bài báo&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Đã gửi bài báo đến hội nghị hoặc tạp chí&lt;/i&gt;"]
    ACC["&lt;b&gt;Đã mở khóa bài báo được chấp nhận&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Có bài báo được chấp nhận&lt;/i&gt;"]
    TCH["&lt;b&gt;Đã mở khóa giảng dạy&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Đã giảng dạy hoặc trợ giảng một môn học&lt;/i&gt;"]
    SRV["&lt;b&gt;Đã mở khóa phục vụ học thuật&lt;/b&gt;&lt;br/&gt;&lt;i&gt;Đã phản biện hoặc góp phần tổ chức hội nghị, tạp chí&lt;/i&gt;"]

    START --> I
    START -.-> M
    START -.-> P
    I --> M
    M --> P
    I --> SUB
    M --> SUB
    P --> SUB
    SUB --> ACC
    P --> TCH
    P --> SRV

    classDef program fill:#eef2f8,stroke:#24538f,stroke-width:1.5px,color:#122c58
    classDef research fill:#fdf6da,stroke:#a8820a,stroke-width:1.5px,color:#4f3d07
    classDef teaching fill:#edf8f1,stroke:#2b7d52,stroke-width:1.5px,color:#1d5638
    classDef service fill:#f3eefb,stroke:#5c3f9e,stroke-width:1.5px,color:#3c2a68
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class I,M,P program
    class SUB,ACC research
    class TCH teaching
    class SRV service
    class START terminus
</pre>
<figcaption>Thứ tự các huy hiệu thường xuất hiện. Mũi tên nét đứt dành cho những thành viên vào thẳng một chương trình cấp bằng.</figcaption>
</figure>

Phần lớn thành viên bắt đầu từ một trong ba huy hiệu chương trình. Người đến trong một mùa hè bắt đầu từ huy hiệu thực tập. Người đến để học lấy bằng bắt đầu ở phía dưới, theo một mũi tên nét đứt. Bài báo không bị giới hạn ở một bậc chương trình nào, và phòng thí nghiệm có những thực tập sinh đã có bài báo được chấp nhận. Giảng dạy và phục vụ học thuật thường đến trong thời gian học tiến sĩ.

## Huy hiệu nhập học

Các huy hiệu chương trình ghi “Đã mở khóa chương trình” vì chúng đánh dấu việc nhập học. Một nghiên cứu sinh tiến sĩ có huy hiệu Đã mở khóa chương trình tiến sĩ ngay từ ngày đăng ký. Hoàn thành chương trình là một chuyện khác và huy hiệu không theo dõi điều đó.

## Trao huy hiệu

Một huy hiệu là một mục trong tệp của thành viên trên trang web.

    badges: [intern, paper-accepted]

Dòng này hiển thị bốn chiếc đĩa. Được chấp nhận đã hàm ý việc nộp bài, nên huy hiệu nộp bài không bao giờ cần liệt kê. Các định nghĩa nằm trong một tệp dữ liệu duy nhất. Tệp ấy chứa từng nhãn, hai màu của nó và biểu tượng của nó. Một huy hiệu mới cần một mục trong tệp đó và một biểu tượng trong sprite.

Phần lớn huy hiệu được trao dựa trên thông tin trang web đã có sẵn. Vai trò của thành viên quyết định huy hiệu chương trình. Các công bố liệt kê trên trang hồ sơ quyết định huy hiệu bài báo được chấp nhận.

## Trao huy hiệu giảng dạy và phục vụ học thuật

Giảng dạy và phục vụ học thuật là hai huy hiệu mà trang web không thể tự suy ra. Không ai ghi lại ai đã dạy một môn học hay phản biện cho một hội nghị hoặc tạp chí. Mỗi huy hiệu này được trao thủ công. Thành viên phòng thí nghiệm nào đã làm một trong hai việc ấy hãy cho biết và huy hiệu sẽ được thêm vào.
