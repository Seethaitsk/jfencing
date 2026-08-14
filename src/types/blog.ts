export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  category: string;
  readTime: string;
  image: string;
  content: string; // Markdown or HTML string
  tags: string[];
}
