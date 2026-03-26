#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""提取国际中文教师证书真题 PDF 内容"""

import pypdf
import pdfplumber
import re
import json
from pathlib import Path

# PDF 文件列表
pdf_files = [
    r"D:\BaiduNetdiskDownload\《国际中文教师证书》全套精讲堂赠送材料\4 真题集\2024年笔试真题，带答案.pdf",
    r"D:\BaiduNetdiskDownload\《国际中文教师证书》全套精讲堂赠送材料\4 真题集\2025年6月28日初级笔试真题.pdf",
    r"D:\BaiduNetdiskDownload\《国际中文教师证书》全套精讲堂赠送材料\4 真题集\国际汉语教师证书真题集【101-135题不考了不用做】.pdf",
    r"D:\BaiduNetdiskDownload\《国际中文教师证书》全套精讲堂赠送材料\4 真题集\国际中文教师证书真题集(2021)【101-135题不考了不用做】.pdf"
]

def extract_pdf_text(pdf_path):
    """使用 pdfplumber 提取 PDF 文本，保留布局"""
    all_text = ""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            for i, page in enumerate(pdf.pages):
                text = page.extract_text()
                if text:
                    all_text += f"\n\n--- 第 {i+1} 页 ---\n{text}"
    except Exception as e:
        print(f"提取 {pdf_path} 失败: {e}")
    return all_text

# 提取所有 PDF 内容
output_dir = Path("C:/Users/Administrator/WorkBuddy/20260326084208/extracted_pdfs")
output_dir.mkdir(exist_ok=True)

for pdf_file in pdf_files:
    if Path(pdf_file).exists():
        print(f"正在处理: {pdf_file}")
        text = extract_pdf_text(pdf_file)

        filename = Path(pdf_file).stem
        output_file = output_dir / f"{filename}.txt"

        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(text)

        print(f"已保存到: {output_file}")
    else:
        print(f"文件不存在: {pdf_file}")

print("\n提取完成！")
