"use client";

import { motion } from '@/lib/motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Veo3 生成的视频是什么？",
    answer: "Veo3 是 Google 最新的生成视频模型，能够创建高质量、逼真的视频内容。我们的平台收集并展示了由该模型生成的最精彩视频，涵盖了从自然风光到未来科技的多种主题。"
  },
  {
    question: "我可以下载这些视频吗？",
    answer: "目前，我们的平台主要用于展示和欣赏 Veo3 生成的视频。由于版权和使用权限的原因，我们暂不提供视频下载功能。如果您对特定视频有使用需求，请联系我们的客服团队。"
  },
  {
    question: "如何提交自己使用 Veo3 创建的视频？",
    answer: "我们欢迎创作者提交使用 Veo3 创建的高质量视频。请通过网站底部的联系方式与我们取得联系，并在邮件中附上您的视频链接或文件，以及简短的描述。我们的团队会对提交的内容进行审核，并在符合条件的情况下将其添加到我们的平台。"
  },
  {
    question: "平台多久更新一次新内容？",
    answer: "我们每天都会更新平台内容，添加新的 Veo3 生成视频。您可以在首页的统计信息中查看最近的更新时间和新增视频数量。我们致力于为用户提供最新、最优质的 AI 生成视频内容。"
  },
  {
    question: "如何使用 Veo3 模型创建自己的视频？",
    answer: "目前，Veo3 模型仍处于 Google 的内部开发和测试阶段，尚未对公众开放。我们的平台主要展示官方发布或授权的 Veo3 生成内容。随着技术的发展，我们会及时更新相关信息，当 Veo3 对外开放使用时，我们也会提供相关教程和指南。"
  }
];

export default function FAQSection() {
  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 max-w-4xl mx-auto"
        >
          <h2 className="font-noto-serif text-3xl font-bold">常见问题</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            关于 Veo3 视频聚合平台的一些常见问题解答，帮助您更好地了解和使用我们的服务。
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-noto-serif text-lg font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}