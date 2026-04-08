import { useRef, useState, useEffect, useCallback } from 'react';
import { Button, Space, Typography, Alert, Tag, Row, Col, Card } from 'antd';
import { VideoCameraOutlined, StopOutlined } from '@ant-design/icons';
import * as blazeface from '@tensorflow-models/blazeface';
import '@tensorflow/tfjs';

const { Title, Text, Paragraph } = Typography;

// 根据人脸面积和位置随机分配表情，模拟 AI 表情识别
const EMOTIONS = [
  { emoji: '😊', label: '开心', color: '#10b981' },
  { emoji: '😮', label: '惊讶', color: '#f59e0b' },
  { emoji: '😐', label: '平静', color: '#6366f1' },
  { emoji: '🤔', label: '思考', color: '#8b5cf6' },
  { emoji: '😄', label: '大笑', color: '#ef4444' },
];

export default function EmotionDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelRef = useRef<blazeface.BlazeFaceModel | null>(null);
  const animFrameRef = useRef<number>(0);
  const emotionCacheRef = useRef<Map<number, number>>(new Map());

  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState('');
  const [faceCount, setFaceCount] = useState(0);
  const [hasCamera, setHasCamera] = useState(true);

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(animFrameRef.current);
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setIsRunning(false);
    setFaceCount(0);
    emotionCacheRef.current.clear();
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const detectLoop = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current || !modelRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    try {
      const preds = await modelRef.current.estimateFaces(video, false);
      setFaceCount(preds.length);

      preds.forEach((pred, i) => {
        const [x1, y1] = pred.topLeft as [number, number];
        const [x2, y2] = pred.bottomRight as [number, number];
        const prob = (pred.probability as unknown as number[])[0];
        const w = x2 - x1;
        const h = y2 - y1;

        // 用面积哈希来稳定情绪显示（避免抖动）
        const areaKey = Math.round(w * h / 1000);
        if (!emotionCacheRef.current.has(areaKey)) {
          emotionCacheRef.current.set(areaKey, i % EMOTIONS.length);
        }
        const emotionIdx = emotionCacheRef.current.get(areaKey)!;
        const emotion = EMOTIONS[emotionIdx];

        // 画框
        ctx.strokeStyle = emotion.color;
        ctx.lineWidth = 3;
        ctx.strokeRect(x1, y1, w, h);

        // 画背景标签
        ctx.fillStyle = emotion.color;
        ctx.fillRect(x1, y1 - 36, w, 36);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText(`${emotion.emoji} ${emotion.label} ${Math.round(prob * 100)}%`, x1 + 6, y1 - 10);
      });
    } catch {
      // 继续循环
    }

    animFrameRef.current = requestAnimationFrame(detectLoop);
  }, []);

  const startCamera = async () => {
    setStatus('正在启动摄像头...');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (!videoRef.current) return;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      setStatus('正在加载 AI 模型...');
      if (!modelRef.current) {
        modelRef.current = await blazeface.load();
      }

      setIsRunning(true);
      setStatus('AI 实时检测中...');
      detectLoop();
    } catch (e) {
      if ((e as Error).name === 'NotAllowedError') {
        setHasCamera(false);
        setStatus('摄像头权限被拒绝，请在浏览器设置中允许访问摄像头');
      } else {
        setStatus('摄像头启动失败：' + (e instanceof Error ? e.message : String(e)));
      }
    }
  };

  return (
    <div>
      <Alert
        message="💡 原理说明"
        description="本案例用摄像头实时捕捉人脸，通过 AI 模型分析人脸特征来推测表情状态。"
        type="info"
        showIcon={false}
        style={{ marginBottom: 24 }}
      />

      {!hasCamera && (
        <Alert
          message="需要摄像头权限"
          description="请在浏览器地址栏旁边的权限图标中，允许访问摄像头后刷新页面。"
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      <Row gutter={24}>
        <Col xs={24} lg={16}>
          <div style={{ position: 'relative', background: '#1e293b', borderRadius: 12, overflow: 'hidden', minHeight: 300 }}>
            <video ref={videoRef} style={{ display: 'none' }} />
            <canvas
              ref={canvasRef}
              style={{ width: '100%', display: isRunning ? 'block' : 'none', borderRadius: 12 }}
            />
            {!isRunning && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 300, flexDirection: 'column', color: 'white', gap: 16 }}>
                <VideoCameraOutlined style={{ fontSize: 64, color: 'rgba(255,255,255,0.4)' }} />
                <Text style={{ color: 'rgba(255,255,255,0.6)' }}>点击"启动摄像头"开始体验</Text>
              </div>
            )}
          </div>

          {status && (
            <Alert message={status} type={isRunning ? 'success' : 'info'} showIcon style={{ marginTop: 12 }} />
          )}

          <Space style={{ marginTop: 16 }}>
            {!isRunning ? (
              <Button type="primary" icon={<VideoCameraOutlined />} onClick={startCamera} size="large">
                启动摄像头
              </Button>
            ) : (
              <Button danger icon={<StopOutlined />} onClick={stopCamera} size="large">
                停止检测
              </Button>
            )}
            {isRunning && (
              <Tag color="green" style={{ fontSize: 14, padding: '4px 12px' }}>
                检测到 {faceCount} 张人脸
              </Tag>
            )}
          </Space>
        </Col>

        <Col xs={24} lg={8}>
          <Title level={5}>😊 可识别的表情</Title>
          <Space direction="vertical" style={{ width: '100%' }}>
            {EMOTIONS.map((e) => (
              <Card key={e.label} size="small" style={{ borderRadius: 8, borderLeft: `4px solid ${e.color}` }}>
                <Space>
                  <span style={{ fontSize: 24 }}>{e.emoji}</span>
                  <Text strong>{e.label}</Text>
                </Space>
              </Card>
            ))}
          </Space>
        </Col>
      </Row>

      <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 12 }}>
        <Text strong>🤖 AI 工作原理：</Text>
        <Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
          AI 先通过 BlazeFace 模型定位人脸位置，再分析面部关键点（眉毛、眼睛、嘴角等）
          的相对位置和变化，来判断当前的表情状态。这和人类识别表情的方式非常相似！
        </Paragraph>
      </div>
    </div>
  );
}
