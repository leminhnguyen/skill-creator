import argparse
import pandas as pd
import matplotlib.pyplot as plt
import sys
import os

def read_data(input_path):
    if input_path.endswith('.csv'):
        df = pd.read_csv(input_path)
    elif input_path.endswith('.json'):
        df = pd.read_json(input_path)
    else:
        raise ValueError('Input file must be CSV or JSON.')
    # Chuẩn hóa tên cột
    df.columns = [col.strip().lower() for col in df.columns]
    if not {'ngay', 'gia_mua', 'gia_ban'}.issubset(set(df.columns)):
        raise ValueError('Phải có các cột: ngay, gia_mua, gia_ban')
    df['ngay'] = pd.to_datetime(df['ngay'])
    df = df.sort_values('ngay')
    return df

def export_table(df, out_csv, out_html):
    df_out = df[['ngay', 'gia_mua', 'gia_ban', 'nguon']]
    df_out.to_csv(out_csv, index=False)
    df_out.to_html(out_html, index=False)

def plot_chart(df, output_path):
    plt.figure(figsize=(8,4))
    plt.plot(df['ngay'], df['gia_mua'], marker='o', label='Giá mua')
    plt.plot(df['ngay'], df['gia_ban'], marker='o', label='Giá bán')
    plt.xlabel('Ngày')
    plt.ylabel('Giá (VNĐ)')
    plt.title('Biểu đồ giá vàng SJC 7 ngày gần nhất')
    plt.legend()
    plt.grid(True, linestyle='--', alpha=0.4)
    plt.tight_layout()
    plt.savefig(output_path)
    plt.close()

def main():
    parser = argparse.ArgumentParser(description='Tổng hợp và vẽ biểu đồ giá vàng SJC 7 ngày gần nhất')
    parser.add_argument('--input', required=True, help='Đường dẫn file CSV hoặc JSON chứa dữ liệu giá vàng SJC')
    parser.add_argument('--output-chart', required=True, help='Đường dẫn lưu file ảnh biểu đồ (png)')
    parser.add_argument('--output-table', required=True, help='Đường dẫn lưu file bảng HTML')
    parser.add_argument('--output-csv', default=None, help='Đường dẫn lưu file bảng CSV (tùy chọn)')
    args = parser.parse_args()

    df = read_data(args.input)
    export_table(df, args.output_csv or 'giavang7ngay.csv', args.output_table)
    plot_chart(df, args.output_chart)
    print('Đã xuất bảng và biểu đồ thành công')

if __name__ == '__main__':
    main()
