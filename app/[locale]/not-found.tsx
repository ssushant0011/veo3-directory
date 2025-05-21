"use client";

import { Link } from '@/i18n/navigation';
import { motion } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import { Home, Video } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="h-dynamic-screen flex items-center justify-center bg-muted/20">
      <div className="container max-w-lg text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Video className="h-20 w-20 text-muted-foreground opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">404</span>
              </div>
            </div>
          </div>
          
          <h1 className="font-noto-serif text-4xl font-bold">页面未找到</h1>
          
          <p className="text-muted-foreground text-lg">
            您请求的页面不存在或已被移除。
          </p>
          
          <div className="pt-4">
            <Link href="/">
              <Button className="gap-2">
                <Home className="h-4 w-4" />
                返回首页
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}