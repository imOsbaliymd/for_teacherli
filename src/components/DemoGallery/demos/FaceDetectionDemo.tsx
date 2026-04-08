import { useRef, useState } from 'react';
import { Button, Space, Typography, Alert, Spin, Tag, Upload } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import * as blazeface from '@tensorflow-models/blazeface';
import '@tensorflow/tfjs';

const { Title, Text, Paragraph } = Typography;

interface FaceResult {
  count: number;
  faces: Array<{ topLeft: [number, number]; bottomRight: [number, number]; probability: number }>;
}

export default function FaceDetectionDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [result, setResult] = useState<FaceResult | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const modelRef = useRef<blazeface.BlazeFaceModel | null>(null);

  const loadModel = async () => {
    if (modelRef.current) return;
    setStatus('正在加载 AI 模型...');
    modelRef.current = await blazeface.load();
    setStatus('模型加载完成！');
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageSrc(e.target?.result as string);
      setResult(null);
    };
    reader.readAsDataURL(file);
    return false;
  };

  const detect = async () => {
    if (!imageSrc || !imageRef.current || !canvasRef.current) return;
    setLoading(true);
    try {
      await loadModel();
      setStatus('AI 正在检测人脸...');

      const img = imageRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d')!;

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx.drawImage(img, 0, 0);

      const predictions = await modelRef.current!.estimateFaces(img, false);

      // 画检测框
      predictions.forEach((pred) => {
        const [x1, y1] = pred.topLeft as [number, number];
        const [x2, y2] = pred.bottomRight as [number, number];
        const prob = (pred.probability as unknown as number[])[0];

        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 3;
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

        ctx.fillStyle = '#00ff88';
        ctx.fillRect(x1, y1 - 28, x2 - x1, 28);
        ctx.fillStyle = '#000';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(`人脸 ${Math.round(prob * 100)}%`, x1 + 4, y1 - 8);
      });

      setResult({
        count: predictions.length,
        faces: predictions.map((p) => ({
          topLeft: p.topLeft as [number, number],
          bottomRight: p.bottomRight as [number, number],
          probability: (p.probability as unknown as number[])[0],
        })),
      });
      setStatus(`检测完成，找到 ${predictions.length} 张人脸`);
    } catch (e) {
      setStatus('检测失败：' + (e instanceof Error ? e.message : String(e)));
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImageSrc(null);
    setResult(null);
    setStatus('');
  };

  return (
    <div>
      <Alert
        message="💡 原理说明"
        description="本案例使用 Google 的 BlazeFace 模型，基于深度学习在图片中定位人脸位置，并给出置信度评分。"
        type="info"
        showIcon={false}
        style={{ marginBottom: 24 }}
      />

      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        {!imageSrc ? (
          <Upload.Dragger
            accept="image/*"
            showUploadList={false}
            beforeUpload={handleImageUpload}
            style={{ borderRadius: 12 }}
          >
            <p style={{ fontSize: 48, margin: 0 }}>🖼️</p>
            <Title level={5}>点击或拖拽上传图片</Title>
            <Paragraph type="secondary">支持 JPG、PNG 格式，建议使用含人脸的照片</Paragraph>
          </Upload.Dragger>
        ) : (
          <div style={{ position: 'relative' }}>
            {/* 隐藏的原始图片，用于 BlazeFace 推理 */}
            <img
              ref={imageRef}
              src={imageSrc}
              style={{ display: 'none' }}
              onLoad={() => {
                if (canvasRef.current && imageRef.current) {
                  const ctx = canvasRef.current.getContext('2d')!;
                  canvasRef.current.width = imageRef.current.naturalWidth;
                  canvasRef.current.height = imageRef.current.naturalHeight;
                  ctx.drawImage(imageRef.current, 0, 0);
                }
              }}
            />
            <canvas
              ref={canvasRef}
              style={{ width: '100%', borderRadius: 12, border: '2px solid #e2e8f0' }}
            />
          </div>
        )}

        {status && (
          <Alert
            message={status}
            type={result ? 'success' : 'info'}
            showIcon
          />
        )}

        {result && (
          <Space wrap>
            <Tag color="green" style={{ fontSize: 16, padding: '4px 12px' }}>
              共检测到 {result.count} 张人脸
            </Tag>
            {result.faces.map((f, i) => (
              <Tag key={i} color="blue">
                人脸 {i + 1}：置信度 {Math.round(f.probability * 100)}%
              </Tag>
            ))}
          </Space>
        )}

        <Space>
          {imageSrc && (
            <Button
              type="primary"
              icon={<SearchOutlined />}
              onClick={detect}
              loading={loading}
              size="large"
              disabled={loading}
            >
              {loading ? 'AI 检测中...' : '开始检测人脸'}
            </Button>
          )}
          {imageSrc && (
            <Button icon={<ReloadOutlined />} onClick={reset} size="large">
              换一张图
            </Button>
          )}
        </Space>

        {loading && <Spin tip="AI 模型加载中，首次需要约10秒..." size="large" />}
      </Space>

      <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 12 }}>
        <Text strong>🤖 AI 工作原理：</Text>
        <Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
          BlazeFace 是一个轻量级神经网络，专门设计用于快速人脸检测。
          它使用多尺度特征金字塔提取人脸特征，能在毫秒级别完成检测。
          绿色方框是 AI 预测的人脸区域，百分比表示 AI 的置信度。
        </Paragraph>
      </div>
    </div>
  );
}
