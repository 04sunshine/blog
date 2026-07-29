// 博客文章数据类型定义

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  date: string;
  coverImage?: string;
  author: string;
}

export interface TagInfo {
  name: string;
  count: number;
}
