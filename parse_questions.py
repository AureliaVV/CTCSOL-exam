#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""解析提取的真题文本并转换为题库格式"""

import re
import json
from pathlib import Path

def parse_2024_questions(text):
    """解析2024年真题"""
    questions = []
    lines = text.split('\n')
    i = 0

    while i < len(lines):
        line = lines[i].strip()

        # 匹配题目编号 (如 "1.", "2.", "10.")
        match = re.match(r'^(\d+)\.\s*(.*)', line)
        if match:
            q_num = match.group(1)
            q_content = match.group(2)

            # 查找选项 A, B, C, D
            options = []
            j = i + 1
            while j < len(lines):
                opt_match = re.match(r'^([ABCD])\.\s*(.*)', lines[j].strip())
                if opt_match:
                    options.append({
                        'key': opt_match.group(1),
                        'text': opt_match.group(2)
                    })
                    j += 1
                else:
                    break

            # 确定题目类型
            q_type = 'single'
            if '多选' in q_content or '下列哪项正确的是' in q_content or '正确' in q_content and len(options) > 2:
                # 检查是否多选
                pass

            questions.append({
                'id': f'q2024_{int(q_num):03d}',
                'year': 2024,
                'part': '综合素质与知识',
                'section': '综合能力',
                'type': q_type,
                'stem': q_content,
                'options': options if options else None,
                'answer': '',  # 需要从答案部分解析
                'explanation': '',
                'difficulty': 2
            })

            if options:
                i = j - 1

        i += 1

    return questions

def main():
    # 读取提取的文本
    txt_files = [
        "C:/Users/Administrator/WorkBuddy/20260326084208/extracted_pdfs/2024年笔试真题，带答案.txt"
    ]

    all_questions = []

    for txt_file in txt_files:
        if Path(txt_file).exists():
            print(f"解析: {txt_file}")
            with open(txt_file, 'r', encoding='utf-8') as f:
                text = f.read()

            questions = parse_2024_questions(text)
            all_questions.extend(questions)
            print(f"解析出 {len(questions)} 道题目")

    # 保存为 JSON
    output_file = "C:/Users/Administrator/WorkBuddy/20260326084208/extracted_pdfs/parsed_questions.json"
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(all_questions, f, ensure_ascii=False, indent=2)

    print(f"\n已保存到: {output_file}")
    print(f"总计: {len(all_questions)} 道题目")

if __name__ == '__main__':
    main()
