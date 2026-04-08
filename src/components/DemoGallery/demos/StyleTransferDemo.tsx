import { useRef, useState } from 'react';
import { Button, Typography, Alert, Upload, Row, Col, Card, Tag } from 'antd';
import { UploadOutlined, ReloadOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const STYLES = [
  {
    id: 'sketch',
    name: '素描风格',
    emoji: '✏️',
    color: '#475569',
    description: '模拟铅笔素描效果',
    apply: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      // 转灰度并增强对比度
      for (let i = 0; i < d.length; i += 4) {
        const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        const v = Math.min(255, gray * 1.4);
        d[i] = d[i + 1] = d[i + 2] = v;
      }
      ctx.putImageData(imageData, 0, 0);
      // 叠加轻微模糊模拟铅笔质感
      ctx.filter = 'blur(0.5px) contrast(1.5)';
      ctx.drawImage(ctx.canvas, 0, 0);
      ctx.filter = 'none';
    },
  },
  {
    id: 'vintage',
    name: '复古胶片',
    emoji: '📷',
    color: '#92400e',
    description: '模拟老式胶片相机效果',
    apply: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        d[i] = Math.min(255, r * 0.9 + g * 0.3 + b * 0.1 + 30);
        d[i + 1] = Math.min(255, r * 0.15 + g * 0.85 + b * 0.1 + 10);
        d[i + 2] = Math.min(255, r * 0.05 + g * 0.1 + b * 0.7);
      }
      ctx.putImageData(imageData, 0, 0);
    },
  },
  {
    id: 'oil',
    name: '油画风格',
    emoji: '🎨',
    color: '#7c3aed',
    description: '模拟油画笔触效果',
    apply: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      // 增加饱和度
      for (let i = 0; i < d.length; i += 4) {
        const avg = (d[i] + d[i + 1] + d[i + 2]) / 3;
        d[i] = Math.min(255, avg + (d[i] - avg) * 2.2);
        d[i + 1] = Math.min(255, avg + (d[i + 1] - avg) * 2.2);
        d[i + 2] = Math.min(255, avg + (d[i + 2] - avg) * 2.2);
      }
      ctx.putImageData(imageData, 0, 0);
      ctx.filter = 'blur(1px)';
      ctx.drawImage(ctx.canvas, 0, 0);
      ctx.filter = 'none';
    },
  },
  {
    id: 'watercolor',
    name: '水彩风格',
    emoji: '🌊',
    color: '#0284c7',
    description: '模拟水彩画晕染效果',
    apply: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.filter = 'blur(2px) saturate(1.8) brightness(1.1)';
      ctx.drawImage(ctx.canvas, 0, 0);
      ctx.filter = 'none';
      // 淡化边缘
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      for (let i = 0; i < d.length; i += 4) {
        d[i + 3] = Math.min(255, d[i + 3] * 0.95 + 10);
      }
      ctx.putImageData(imageData, 0, 0);
    },
  },
  {
    id: 'neon',
    name: '赛博霓虹',
    emoji: '🌆',
    color: '#ec4899',
    description: '模拟赛博朋克霓虹灯风格',
    apply: (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        d[i] = Math.min(255, r * 0.2 + b * 1.5);
        d[i + 1] = Math.min(255, g * 0.3 + r * 0.5);
        d[i + 2] = Math.min(255, b * 0.3 + r * 0.8 + 40);
      }
      ctx.putImageData(imageData, 0, 0);
      ctx.filter = 'contrast(1.5) brightness(1.2)';
      ctx.drawImage(ctx.canvas, 0, 0);
      ctx.filter = 'none';
    },
  },
];

export default function StyleTransferDemo() {
  const originalCanvasRef = useRef<HTMLCanvasElement>(null);
  const resultCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [activeStyle, setActiveStyle] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target?.result as string;
      setImageSrc(src);
      setActiveStyle(null);
      // 画到原图 canvas
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        const canvas = originalCanvasRef.current!;
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext('2d')!.drawImage(img, 0, 0);
        // 同步到结果 canvas
        const resultCanvas = resultCanvasRef.current!;
        resultCanvas.width = img.width;
        resultCanvas.height = img.height;
        resultCanvas.getContext('2d')!.drawImage(img, 0, 0);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
    return false;
  };

  const applyStyle = async (styleId: string) => {
    if (!imgRef.current || !resultCanvasRef.current) return;
    setProcessing(true);
    setActiveStyle(styleId);

    await new Promise((r) => setTimeout(r, 50)); // 让 UI 先更新

    const canvas = resultCanvasRef.current;
    const ctx = canvas.getContext('2d')!;
    canvas.width = imgRef.current.width;
    canvas.height = imgRef.current.height;
    ctx.drawImage(imgRef.current, 0, 0);

    const style = STYLES.find((s) => s.id === styleId)!;
    style.apply(ctx, canvas.width, canvas.height);

    setProcessing(false);
  };

  const reset = () => {
    if (!imgRef.current || !resultCanvasRef.current) return;
    const canvas = resultCanvasRef.current;
    canvas.getContext('2d')!.drawImage(imgRef.current, 0, 0);
    setActiveStyle(null);
  };

  return (
    <div>
      <Alert
        message="💡 原理说明"
        description="真实的风格迁移使用深度神经网络提取艺术风格，这里通过像素级算法模拟不同风格效果，帮助理解风格迁移的基本概念。"
        type="info"
        showIcon={false}
        style={{ marginBottom: 24 }}
      />

      {!imageSrc ? (
        <Upload.Dragger accept="image/*" showUploadList={false} beforeUpload={handleUpload} style={{ borderRadius: 12 }}>
          <p style={{ fontSize: 48, margin: 0 }}>🎨</p>
          <Title level={5}>上传一张图片来体验风格迁移</Title>
          <Paragraph type="secondary">支持 JPG、PNG，建议使用风景或人像照片</Paragraph>
        </Upload.Dragger>
      ) : (
        <>
          {/* 风格选择按钮 */}
          <Title level={5}>选择艺术风格</Title>
          <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
            {STYLES.map((style) => (
              <Col key={style.id} xs={12} sm={8} md={4}>
                <Card
                  hoverable
                  size="small"
                  onClick={() => applyStyle(style.id)}
                  style={{
                    textAlign: 'center',
                    borderRadius: 12,
                    border: activeStyle === style.id ? `2px solid ${style.color}` : '2px solid #e2e8f0',
                    background: activeStyle === style.id ? `${style.color}15` : 'white',
                    cursor: processing ? 'wait' : 'pointer',
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{style.emoji}</div>
                  <Text strong style={{ fontSize: 12 }}>{style.name}</Text>
                </Card>
              </Col>
            ))}
          </Row>

          {/* 图片对比 */}
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>原图</Text>
              <canvas
                ref={originalCanvasRef}
                style={{ width: '100%', borderRadius: 12, border: '2px solid #e2e8f0' }}
              />
            </Col>
            <Col xs={24} sm={12}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <Text type="secondary">
                  {activeStyle ? STYLES.find(s => s.id === activeStyle)?.name : '效果预览'}
                  {activeStyle && <Tag color="blue" style={{ marginLeft: 8 }}>{STYLES.find(s => s.id === activeStyle)?.description}</Tag>}
                </Text>
                {activeStyle && (
                  <Button size="small" icon={<ReloadOutlined />} onClick={reset}>还原</Button>
                )}
              </div>
              <canvas
                ref={resultCanvasRef}
                style={{
                  width: '100%',
                  borderRadius: 12,
                  border: '2px solid #e2e8f0',
                  opacity: processing ? 0.5 : 1,
                  transition: 'opacity 0.2s',
                }}
              />
            </Col>
          </Row>

          <Button
            style={{ marginTop: 16 }}
            icon={<UploadOutlined />}
            onClick={() => { setImageSrc(null); setActiveStyle(null); imgRef.current = null; }}
          >
            换一张图
          </Button>
        </>
      )}

      <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 12 }}>
        <Text strong>🤖 真实 AI 风格迁移原理：</Text>
        <Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
          真实的神经风格迁移（Neural Style Transfer）使用卷积神经网络提取图片的
          「内容特征」和「风格特征」，通过优化算法将目标图片的风格迁移到内容图片上。
          代表性论文是 2015 年 Gatys 等人发表的《A Neural Algorithm of Artistic Style》。
        </Paragraph>
      </div>
    </div>
  );
}
