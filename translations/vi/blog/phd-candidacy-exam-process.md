---
layout: post
lang: vi
permalink: /vi/blog/phd-candidacy-exam-process/
title: "Quy trình kỳ thi ứng viên tiến sĩ"
seo_title: "Quy trình kỳ thi ứng viên tiến sĩ, từng bước một | DENOS Lab"
date: 2026-09-09
display_date: "9 tháng 9, 2026"
author: Steve Drew
categories: [Học sau đại học, Các mốc tiến sĩ]
mermaid: true
summary: "Khoa công bố lộ trình trở thành ứng viên tiến sĩ dưới dạng một bảng các bước và thời hạn. Sơ đồ này vẽ lại lộ trình ấy thành một con đường duy nhất. Mọi thời hạn đều tính bằng số tháng kể từ lần đăng ký đầu tiên."
description: "Quy trình trở thành ứng viên tiến sĩ trong chương trình sau đại học ENEL tại Đại học Calgary, được vẽ thành lưu đồ, với từng mốc và thời hạn của nó tính bằng số tháng kể từ lần đăng ký đầu tiên."
---
Mọi nghiên cứu sinh tiến sĩ tại Khoa Kỹ thuật Điện và Phần mềm đều phải hoàn thành cùng những mốc như nhau trước khi trở thành ứng viên tiến sĩ. Khoa công bố các mốc ấy dưới dạng một bảng các bước và thời hạn. Sơ đồ dưới đây vẽ lại chính những bước đó thành một con đường duy nhất. Mọi thời hạn đều tính bằng số tháng kể từ lần đăng ký đầu tiên.

<!-- The Mermaid tags below are written as HTML entities on purpose. Kramdown passes
     entities through untouched, and the browser decodes them back to <b>, <i> and
     <br/> in pre.textContent, which is what Mermaid parses. Unescaped tags would be
     parsed as real HTML by the browser and dropped from the diagram source. -->
<figure class="diagram">
<pre class="mermaid">
flowchart TD
    START(["Đăng ký lần đầu&lt;br/&gt;Tháng 0"]) --> S1

    S1["&lt;b&gt;1. Thành lập Hội đồng Hướng dẫn&lt;/b&gt;&lt;br/&gt;Người hướng dẫn, người đồng hướng dẫn nếu có,&lt;br/&gt;và hai thành viên bổ sung&lt;br/&gt;&lt;i&gt;Chậm nhất vào tháng 3&lt;/i&gt;"]
    S2["&lt;b&gt;2. Cuộc họp Hội đồng Hướng dẫn Sơ bộ&lt;/b&gt;&lt;br/&gt;Biểu mẫu phản hồi gửi Văn phòng Sau đại học ESE,&lt;br/&gt;được hội đồng xác nhận qua email trả lời&lt;br/&gt;&lt;i&gt;Tháng 5 đến tháng 10&lt;/i&gt;"]
    S3["&lt;b&gt;3. Hoàn thành các môn học&lt;/b&gt;&lt;br/&gt;6 đơn vị học trình sau bằng thạc sĩ hoặc 18 đơn vị sau bằng cử nhân,&lt;br/&gt;ít nhất một nửa học tại khoa&lt;br/&gt;&lt;i&gt;Chậm nhất vào tháng 12&lt;/i&gt;"]
    S4["&lt;b&gt;4. Thành lập Hội đồng Thi Ứng viên Tiến sĩ&lt;/b&gt;&lt;br/&gt;Hội đồng Hướng dẫn, một giám khảo nội bộ&lt;br/&gt;và một giám khảo nội bộ hoặc bên ngoài&lt;br/&gt;&lt;i&gt;Chậm nhất vào tháng 16&lt;/i&gt;"]
    S5["&lt;b&gt;5. Nộp đề cương luận án bằng văn bản&lt;/b&gt;&lt;br/&gt;Người hướng dẫn gửi đến Văn phòng Sau đại học ESE,&lt;br/&gt;văn phòng chuyển cho CEC kèm biểu mẫu đánh giá&lt;br/&gt;&lt;i&gt;Chậm nhất vào tháng 18&lt;/i&gt;"]
    EVAL["Mỗi thành viên CEC gửi lại một bản đánh giá bằng văn bản&lt;br/&gt;kèm khuyến nghị đạt hoặc không đạt cho&lt;br/&gt;phần Tổng quan Nghiên cứu và phần Đề xuất Nghiên cứu&lt;br/&gt;&lt;i&gt;Trong vòng 1 tháng kể từ khi nhận đề cương&lt;/i&gt;"]
    GATE{"Đề cương viết&lt;br/&gt;đã đạt?"}
    REDO["Chỉnh sửa đề cương viết&lt;br/&gt;cùng Hội đồng Hướng dẫn"]
    S6["&lt;b&gt;6. Giao các chủ đề Lĩnh vực Chuyên môn&lt;/b&gt;&lt;br/&gt;Biểu mẫu chủ đề thi vấn đáp gửi Văn phòng Sau đại học ESE&lt;br/&gt;ít nhất 3 tháng trước kỳ thi vấn đáp&lt;br/&gt;&lt;i&gt;Chậm nhất vào tháng 19, có thể tiến hành song song với bước 5&lt;/i&gt;"]
    S7["&lt;b&gt;7. Kỳ thi vấn đáp kết hợp Lĩnh vực Chuyên môn&lt;br/&gt;và Đề cương Luận án&lt;/b&gt;&lt;br/&gt;Người hướng dẫn báo trước cho văn phòng 3 tuần,&lt;br/&gt;văn phòng đặt phòng và mời một chủ tọa trung lập&lt;br/&gt;&lt;i&gt;Khuyến nghị chậm nhất vào tháng 22&lt;/i&gt;"]
    S8["&lt;b&gt;8. Phê duyệt tư cách ứng viên&lt;/b&gt;&lt;br/&gt;Văn phòng Sau đại học ESE gửi Đề nghị&lt;br/&gt;Công nhận Ứng viên Tiến sĩ đến Khoa Sau đại học"]
    DONE(["Ứng viên tiến sĩ"])

    S1 --> S2 --> S3 --> S4 --> S5 --> EVAL --> GATE
    S4 --> S6
    GATE -->|Đạt| S7
    GATE -->|Không đạt| REDO
    REDO --> S5
    S6 --> S7 --> S8 --> DONE

    classDef milestone fill:#ffffff,stroke:#16335f,stroke-width:1.5px,color:#1b2330
    classDef support fill:#f5f7fb,stroke:#8a94a3,stroke-width:1px,color:#5b6675
    classDef gate fill:#fdf6da,stroke:#c79a06,stroke-width:1.5px,color:#1b2330
    classDef terminus fill:#16335f,stroke:#16335f,stroke-width:1.5px,color:#ffffff

    class S1,S2,S3,S4,S5,S6,S7,S8 milestone
    class EVAL,REDO support
    class GATE gate
    class START,DONE terminus
</pre>
<figcaption>Lộ trình trở thành ứng viên tiến sĩ trong chương trình sau đại học ENEL, mọi thời hạn đều tính bằng số tháng kể từ lần đăng ký đầu tiên.</figcaption>
</figure>

## Cấu trúc của sơ đồ

Cột chạy dọc ở giữa là trình tự bắt buộc. Các chủ đề Lĩnh vực Chuyên môn rẽ sang một bên. Hội đồng Thi Ứng viên Tiến sĩ có thể giao các chủ đề này ngay khi được thành lập. Biểu mẫu thường được gửi đi cùng đề cương viết. Kỳ thi vấn đáp chỉ có thể được lên lịch sau khi đề cương viết đã đạt.

## Các bước

### 1. Hội đồng Hướng dẫn, chậm nhất vào tháng 3

Nghiên cứu sinh và người hướng dẫn chỉ định một Hội đồng Hướng dẫn trong vòng ba tháng kể từ lần đăng ký đầu tiên. Hội đồng gồm người hướng dẫn, người đồng hướng dẫn nếu có, và hai thành viên khác. Hội đồng hỗ trợ cả nghiên cứu sinh lẫn người hướng dẫn. Bộ thực hành tốt của Khoa Sau đại học dành cho hội đồng hướng dẫn và mục G.J.5 trong Niên giám của trường quy định vai trò này.

### 2. Cuộc họp Hội đồng Hướng dẫn Sơ bộ, tháng 5 đến tháng 10

Người hướng dẫn hoàn thành Biểu mẫu Phản hồi của Hội đồng Hướng dẫn và nộp cho Văn phòng Sau đại học ESE. Nghiên cứu sinh gửi các biểu mẫu của cuộc họp đến văn phòng và đồng gửi cho hội đồng. Mỗi thành viên xác nhận biểu mẫu bằng email trả lời. Các thành viên có thể bổ sung nhận xét riêng của mình. Tài liệu của khoa cho bước này là Mục C và C1. Hai mục ấy đề cập đến cuộc họp sơ bộ của hội đồng hướng dẫn và cuộc họp bắt buộc của hội đồng hướng dẫn dành cho mọi nghiên cứu sinh tiến sĩ ESE.

### 3. Các môn học, chậm nhất vào tháng 12

Người nhập học với bằng thạc sĩ học 6 đơn vị học trình ở bậc sau đại học ngoài tấm bằng đó. Số này tương đương một môn học trọn năm. Người nhập học với bằng cử nhân học 18 đơn vị, tương đương ba môn học trọn năm. Ít nhất một nửa số môn thuộc chương trình của khoa. Nghiên cứu sinh được khuyên nên chọn môn cùng người hướng dẫn. Ai đã học Engineering 601 và Engineering 603 trong chương trình thạc sĩ thì không phải học lại.

### 4. Hội đồng Thi Ứng viên Tiến sĩ, chậm nhất vào tháng 16

Hội đồng Thi Ứng viên Tiến sĩ (CEC) bổ sung hai giám khảo vào Hội đồng Hướng dẫn. Người thứ nhất là giám khảo nội bộ. Người thứ hai là giám khảo nội bộ hoặc bên ngoài. Giám khảo thứ hai có thể đến từ trong khoa. Tuy vậy, người này phải làm việc ngoài lĩnh vực chuyên môn của luận án.

### 5. Đề cương luận án bằng văn bản, chậm nhất vào tháng 18

Người hướng dẫn gửi đề cương luận án bằng văn bản đến Văn phòng Sau đại học ESE. Văn phòng chuyển tiếp đề cương cho các thành viên CEC kèm biểu mẫu đánh giá. Mỗi thành viên gửi email một bản đánh giá bằng văn bản cho Chủ tọa và cho văn phòng. Mỗi thành viên cũng khuyến nghị đạt hoặc không đạt cho phần Tổng quan Nghiên cứu và cho phần Đề xuất Nghiên cứu. Các thành viên có một tháng kể từ ngày nhận được đề cương.

### 6. Các chủ đề Lĩnh vực Chuyên môn, chậm nhất vào tháng 19

CEC giao các chủ đề Lĩnh vực Chuyên môn (FoS) trên biểu mẫu ESE Field of Studies Oral Exam Topics. Biểu mẫu có trên [trang tài nguyên chương trình](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) của khoa. Biểu mẫu phải đến Văn phòng Sau đại học ESE ít nhất ba tháng trước ngày dự kiến thi vấn đáp. Nghiên cứu sinh và hội đồng có thể điền biểu mẫu vào bất kỳ lúc nào. Các chủ đề thường được giao khi hội đồng đã hiểu luận án dự kiến. Biểu mẫu thường được gửi đi cùng đề cương viết.

### 7. Kỳ thi vấn đáp kết hợp Lĩnh vực Chuyên môn và Đề cương Luận án, khuyến nghị chậm nhất vào tháng 22

Người hướng dẫn lên lịch thi sau khi đề cương viết đã đạt. Người hướng dẫn thông báo cho Văn phòng Sau đại học ESE ít nhất ba tuần trước ngày đề xuất. Khoảng báo trước ấy cho văn phòng thời gian thu xếp hậu cần và tìm một chủ tọa trung lập. Người hướng dẫn gửi ngày, giờ và thành phần CEC cho văn phòng. Văn phòng đặt phòng. Văn phòng chuẩn bị biểu mẫu Thông báo Thi Vấn đáp để nghiên cứu sinh, người hướng dẫn và Giám đốc Chương trình Sau đại học ký. Văn phòng cũng chuẩn bị Biên bản Kỳ thi Vấn đáp Ứng viên Tiến sĩ.

### 8. Phê duyệt tư cách ứng viên

Văn phòng Sau đại học ESE chuẩn bị Đề nghị Công nhận Ứng viên Tiến sĩ và gửi đến Khoa Sau đại học. Khi đó nghiên cứu sinh trở thành ứng viên tiến sĩ.

## Áp lực về tiến độ

Việc đánh giá của CEC mất tới một tháng. Biểu mẫu Lĩnh vực Chuyên môn phải nộp ba tháng trước kỳ thi vấn đáp. Tháng 18 cho đề cương viết và tháng 22 cho kỳ thi vấn đáp vì thế sít sao hơn vẻ ngoài của chúng. Hãy bắt tay soạn đề cương từ rất sớm trước tháng 18.

## Nguồn

Lộ trình này áp dụng cho chương trình sau đại học ENEL tại Khoa Kỹ thuật Điện và Phần mềm. Niên giám của trường và các quy định của Khoa Sau đại học là căn cứ có hiệu lực. Hãy kiểm tra [trang tài nguyên chương trình](https://schulich.ucalgary.ca/electrical-software/programs/graduate/program-resources) hiện hành của khoa trước khi dựa vào bất kỳ ngày tháng nào nêu ở đây.
