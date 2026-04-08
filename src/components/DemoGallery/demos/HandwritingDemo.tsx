import { useRef, useState, useEffect } from 'react';
import { Button, Space, Typography, Alert, Progress, Spin, Row, Col } from 'antd';
import { ClearOutlined, SearchOutlined } from '@ant-design/icons';
import * as tf from '@tensorflow/tfjs';

const { Title, Text, Paragraph } = Typography;

const CANVAS_SIZE = 280;
const MODEL_URL = 'https://storage.googleapis.com/tfjs-examples/mnist/dist/model/model.json';

export default function HandwritingDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const modelRef = useRef<tf.LayersModel | null>(null);

  const [loading, setLoading] = useState(false);
  const [modelLoading, setModelLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [predictions, setPredictions] = useState<Array<{ digit: number; prob: number }>>([]);

  useEffect(() => {
    initCanvas();
    loadModel();
  }, []);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const loadModel = async () => {
    setModelLoading(true);
    setStatus('正在加载手写识别模型...');
    try {
      modelRef.current = await tf.loadLayersModel(MODEL_URL);
      setStatus('模型加载完成，请在左侧写一个数字（0-9）');
    } catch {
      setStatus('模型加载失败，请检查网络连接后刷新重试');
    } finally {
      setModelLoading(false);
    }
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawingRef.current = true;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const pos = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const pos = getPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDraw = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    initCanvas();
    setPredictions([]);
    setStatus('已清除，请重新绘制');
  };

  const recognize = async () => {
    if (!modelRef.current || !canvasRef.current) {
      setStatus('模型未加载，请等待...');
      return;
    }
    setLoading(true);
    setStatus('AI 识别中...');

    try {
      const result = tf.tidy(() => {
        const canvas = canvasRef.current!;
        // 预处理：缩放到 28x28，归一化
        const tensor = tf.browser
          .fromPixels(canvas, 1)
          .resizeBilinear([28, 28])
          .toFloat()
          .div(255)
          .reshape([1, 28, 28, 1]);

        const output = modelRef.current!.predict(tensor) as tf.Tensor;
        return output.dataSync();
      });

      const probs = Array.from(result as Float32Array);
      const sorted = probs
        .map((p, i) => ({ digit: i, prob: p }))
        .sort((a, b) => b.prob - a.prob);

      setPredictions(sorted.slice(0, 4));
      setStatus(`AI 认为你写的是：${sorted[0].digit}（置信度 ${Math.round(sorted[0].prob * 100)}%）`);
    } catch (e) {
      setStatus('识别失败：' + (e instanceof Error ? e.message : String(e)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Alert
        message="💡 使用方法"
        description="在左侧黑色画布上用鼠标（或手指）写一个数字 0-9，然后点击「AI 识别」。"
        type="info"
        showIcon={false}
        style={{ marginBottom: 24 }}
      />

      {modelLoading && <Spin tip="正在加载 MNIST 手写识别模型..." style={{ display: 'block', marginBottom: 16 }} />}
      {status && <Alert message={status} type="info" showIcon style={{ marginBottom: 16 }} />}

      <Row gutter={32} align="top">
        <Col xs={24} sm={12}>
          <Title level={5}>✏️ 在这里写数字</Title>
          <canvas
            ref={canvasRef}
            width={CANVAS_SIZE}
            height={CANVAS_SIZE}
            style={{
              border: '2px solid #6366f1',
              borderRadius: 12,
              cursor: 'crosshair',
              touchAction: 'none',
              width: '100%',
              maxWidth: CANVAS_SIZE,
              display: 'block',
            }}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={stopDraw}
          />
          <Space style={{ marginTop: 12 }}>
            <Button type="primary" icon={<SearchOutlined />} onClick={recognize} loading={loading} disabled={modelLoading}>
              AI 识别
            </Button>
            <Button icon={<ClearOutlined />} onClick={clearCanvas}>
              清除
            </Button>
          </Space>
        </Col>

        <Col xs={24} sm={12}>
          <Title level={5}>📊 识别结果</Title>
          {predictions.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', background: '#f8fafc', borderRadius: 12 }}>
              <Text type="secondary">写完数字后点击「AI 识别」</Text>
            </div>
          ) : (
            <Space direction="vertical" style={{ width: '100%' }} size={12}>
              {predictions.map(({ digit, prob }, i) => (
                <div key={digit}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text strong style={{ fontSize: i === 0 ? 20 : 16, color: i === 0 ? '#6366f1' : undefined }}>
                      {i === 0 ? '🎯 ' : ''}数字 {digit}
                    </Text>
                    <Text style={{ color: i === 0 ? '#6366f1' : '#64748b' }}>
                      {Math.round(prob * 100)}%
                    </Text>
                  </div>
                  <Progress
                    percent={Math.round(prob * 100)}
                    showInfo={false}
                    strokeColor={i === 0 ? '#6366f1' : '#94a3b8'}
                    size="small"
                  />
                </div>
              ))}
            </Space>
          )}
        </Col>
      </Row>

      <div style={{ marginTop: 24, padding: 16, background: '#f8fafc', borderRadius: 12 }}>
        <Text strong>🤖 AI 工作原理：</Text>
        <Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
          这个模型使用 MNIST 数据集训练，该数据集包含 70,000 张手写数字图片。
          模型通过卷积神经网络（CNN）提取笔画特征，然后输出 0-9 每个数字的概率，
          概率最高的就是模型的预测结果。
        </Paragraph>
      </div>
    </div>
  );
}
