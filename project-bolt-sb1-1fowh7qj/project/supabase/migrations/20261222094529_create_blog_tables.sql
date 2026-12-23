/*
# 创建联盟营销网站的数据表

1. 新表
- `posts`：推荐文章（评测/指南），联盟营销的核心内容
  - id (uuid 主键), slug (唯一短链), title, summary, cover_image, category, read_minutes (整数),
    content (正文 markdown 风格的段落文本，用 \n\n 分段), featured (是否首页推荐), published_at, created_at
- `products`：文章中推荐的生活用品，含联盟跳转说明
  - id (uuid 主键), post_id (外键 -> posts), name, image_url, description, price_range, rating (数字),
    affiliate_note (推荐理由), position (排序)
- `messages`：访客通过联系表单提交的留言
  - id (uuid 主键), name, email, body, created_at
2. 安全
- 三个表都启用 RLS。
- posts / products 是公开内容：anon + authenticated 可读，不可写。
- messages：任何人可插入，仅读取权限不开放给 anon（网站不需要展示留言）。
- 在同一迁移里完成 GRANT，保证 Data API 可以访问。
*/

CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  summary text NOT NULL,
  cover_image text NOT NULL,
  category text NOT NULL,
  read_minutes integer NOT NULL DEFAULT 5,
  content text NOT NULL,
  featured boolean NOT NULL DEFAULT false,
  published_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  name text NOT NULL,
  image_url text NOT NULL,
  description text NOT NULL,
  price_range text NOT NULL,
  rating numeric(2,1) NOT NULL DEFAULT 4.5,
  affiliate_note text NOT NULL,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON posts, products TO anon, authenticated;
GRANT INSERT ON messages TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_posts" ON posts;
CREATE POLICY "public_read_posts" ON posts FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_products" ON products;
CREATE POLICY "public_read_products" ON products FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anyone_can_send_message" ON messages;
CREATE POLICY "anyone_can_send_message" ON messages FOR INSERT TO anon, authenticated WITH CHECK (
  length(name) <= 80 AND length(email) <= 200 AND length(body) <= 5000
);
