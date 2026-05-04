---
name: gia-vang-sjc-7ngay
description: |
  Tìm kiếm, tổng hợp và trực quan hóa giá vàng SJC trong 7 ngày gần nhất. 
  Sử dụng khi người dùng yêu cầu:
    - Tra cứu, tổng hợp giá vàng SJC cập nhật nhất trong tuần vừa qua.
    - Xuất bảng giá và biểu đồ biến động giá vàng SJC.
  Skill tự động tìm nguồn số liệu trên web, không cần nhập tay.
allowed-tools:
  - web_search
---

# Tổng hợp giá vàng SJC 7 ngày gần nhất

## Overview
Skill này cho phép tự động tìm kiếm, tổng hợp giá vàng SJC trong 7 ngày gần nhất từ các nguồn web, sau đó xuất ra bảng số liệu và biểu đồ diễn biến giá.

## Procedure
1. Sử dụng `web_search` để truy xuất giá vàng SJC từng ngày trong 7 ngày gần nhất. Ghi chú nguồn.
2. Ghi lại dữ liệu dạng JSON hoặc CSV, mỗi dòng gồm: ngày, giá mua, giá bán, nguồn.
3. Chạy script [script](./scripts/plot_sjc.py) để:
   - Kiểm tra, chuẩn hóa dữ liệu đầu vào.
   - Xuất bảng giá dưới dạng CSV và HTML.
   - Vẽ biểu đồ (chart) đường thể hiện biến động giá mua/bán từng ngày.
   - Lưu kết quả bảng và biểu đồ ra file.

### Ví dụ sử dụng script:

```bash
python scripts/plot_sjc.py --input data/gia_vang_sjc.csv --output-chart outputs/giavang7ngay.png --output-table outputs/giavang7ngay.html
```

> **Lưu ý:** Script chỉ xử lý dữ liệu đã được thu thập từ web_search (không tự crawl web).

---

## Định dạng dữ liệu đầu vào (CSV hoặc JSON)

CSV mẫu:

```
ngay,gia_mua,gia_ban,nguon
2024-06-21,78700000,79000000,https://example.com
2024-06-20,78500000,78800000,https://example.com
...
```

JSON mẫu:

```
[
  {"ngay": "2024-06-21", "gia_mua": 78700000, "gia_ban": 79000000, "nguon": "https://example.com"},
  ...
]
```
