import React from 'react'

export default async function Page({params} : {params: Promise<{ slug: string }>}) {

const { slug } = await params           // <- ต้อง await ก่อนใช้

  // จำลองดีเลย์
  await new Promise((r) => setTimeout(r, 300))


  const post = {
    title: `Post: ${slug}`,
    content: "นี่คือเนื้อหาที่ hardcode ไว้ในตัวแปร",
  }
  return (
    <div>
        My Post: {post.title}
        My Content: {post.content}
        </div>

  )
}
