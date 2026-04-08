import { useState } from 'react';
import { Card, Button, Space, Typography, Progress, Tooltip, Badge } from 'antd';
import {
  LeftOutlined,
  RightOutlined,
  FullscreenOutlined,
  FilePptOutlined,
  DownloadOutlined,
} from '@ant-design/icons';

const { Text, Title } = Typography;

interface PPTPlayerProps {
  title: string;
  subtitle?: string;
  totalSlides: number;
  lessonId?: string;
  currentSlide?: number;
  onSlideChange?: (slide: number) => void;
  pptxFilePath?: string;
}

export default function PPTPlayer({
  title,
  subtitle,
  totalSlides = 10,
  lessonId,
  currentSlide: propCurrentSlide,
  onSlideChange,
  pptxFilePath,
}: PPTPlayerProps) {
  const [currentSlide, setCurrentSlide] = useState(propCurrentSlide || 1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePrev = () => {
    if (currentSlide > 1) {
      const newSlide = currentSlide - 1;
      setCurrentSlide(newSlide);
      onSlideChange?.(newSlide);
    }
  };

  const handleNext = () => {
    if (currentSlide < totalSlides) {
      const newSlide = currentSlide + 1;
      setCurrentSlide(newSlide);
      onSlideChange?.(newSlide);
    }
  };

  const handleDownload = () => {
    if (pptxFilePath) {
      const link = document.createElement('a');
      link.href = pptxFilePath;
      link.download = pptxFilePath.split('/').pop() || 'slide.pptx';
      link.click();
    }
  };

  // Build slide image URL: /slides/{lessonId}/{lessonId}.{pad3}.png
  const getSlideImageUrl = (slideNum: number): string | null => {
    if (!lessonId) return null;
    const padded = String(slideNum).padStart(3, '0');
    return `/slides/${lessonId}/${lessonId}.${padded}.png`;
  };

  const slideImageUrl = getSlideImageUrl(currentSlide);
  const progress = (currentSlide / totalSlides) * 100;

  return (
    <Card
      title={
        <Space>
          <FilePptOutlined style={{ color: '#d946ef', fontSize: 20 }} />
          <div>
            <Title level={5} style={{ margin: 0 }}>
              {title}
            </Title>
            {subtitle && (
              <Text type="secondary" style={{ fontSize: 12 }}>
                {subtitle}
              </Text>
            )}
          </div>
        </Space>
      }
      extra={
        pptxFilePath && (
          <Tooltip title="下载PPT课件">
            <Button
              icon={<DownloadOutlined />}
              size="small"
              onClick={handleDownload}
            >
              下载课件
            </Button>
          </Tooltip>
        )
      }
      style={{ borderRadius: 16, height: '100%' }}
      styles={{ body: { padding: 0 } }}
    >
      {/* Slide Display Area */}
      <div
        style={{
          aspectRatio: '16/9',
          background: '#1e293b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          cursor: isFullscreen ? 'zoom-out' : 'default',
        }}
      >
        {/* Slide Number Badge */}
        <Badge
          count={`${currentSlide} / ${totalSlides}`}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 10,
          }}
        />

        {/* Slide Image or Fallback */}
        {slideImageUrl ? (
          <img
            src={slideImageUrl}
            alt={`第 ${currentSlide} 页`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
            }}
            onError={(e) => {
              // If image fails to load, show fallback
              (e.currentTarget as HTMLImageElement).style.display = 'none';
              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
        ) : null}

        {/* Fallback placeholder (shown when no lessonId or image fails) */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: slideImageUrl ? 'none' : 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            padding: 40,
            textAlign: 'center',
            background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          }}
        >
          <FilePptOutlined style={{ fontSize: 80, color: '#d946ef', marginBottom: 24 }} />
          <Title level={3} style={{ color: 'white', margin: 0 }}>
            第 {currentSlide} 页
          </Title>
          <Text style={{ color: 'rgba(255,255,255,0.6)', marginTop: 16 }}>
            PPT课件展示区域
          </Text>
        </div>

        {/* Navigation Overlay */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            justifyContent: 'space-between',
            padding: '0 16px',
            pointerEvents: 'none',
          }}
        >
          <Button
            shape="circle"
            icon={<LeftOutlined />}
            onClick={handlePrev}
            disabled={currentSlide <= 1}
            style={{
              pointerEvents: 'auto',
              background: 'rgba(0,0,0,0.4)',
              border: 'none',
              color: 'white',
            }}
          />
          <Button
            shape="circle"
            icon={<RightOutlined />}
            onClick={handleNext}
            disabled={currentSlide >= totalSlides}
            style={{
              pointerEvents: 'auto',
              background: 'rgba(0,0,0,0.4)',
              border: 'none',
              color: 'white',
            }}
          />
        </div>
      </div>

      {/* Controls */}
      <div style={{ padding: 16, background: '#f8fafc' }}>
        <Progress
          percent={progress}
          showInfo={false}
          strokeColor="#d946ef"
          trailColor="#e2e8f0"
          style={{ marginBottom: 12 }}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text type="secondary" style={{ fontSize: 12 }}>
            {currentSlide} / {totalSlides} 页
          </Text>

          <Space>
            <Button
              icon={<LeftOutlined />}
              onClick={handlePrev}
              disabled={currentSlide <= 1}
              size="small"
            >
              上一页
            </Button>
            <Button
              icon={<RightOutlined />}
              onClick={handleNext}
              disabled={currentSlide >= totalSlides}
              size="small"
            >
              下一页
            </Button>
            <Tooltip title="全屏">
              <Button
                icon={<FullscreenOutlined />}
                size="small"
                onClick={() => setIsFullscreen(!isFullscreen)}
              />
            </Tooltip>
          </Space>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div
        style={{
          padding: 12,
          background: '#fff',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
        }}
      >
        {Array.from({ length: totalSlides }, (_, i) => i + 1).map((slideNum) => {
          const thumbUrl = getSlideImageUrl(slideNum);
          return (
            <div
              key={slideNum}
              onClick={() => {
                setCurrentSlide(slideNum);
                onSlideChange?.(slideNum);
              }}
              style={{
                minWidth: 80,
                height: 45,
                background:
                  slideNum === currentSlide
                    ? 'linear-gradient(135deg, #d946ef 0%, #a855f7 100%)'
                    : '#f1f5f9',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                border:
                  slideNum === currentSlide
                    ? '2px solid #d946ef'
                    : '1px solid #e2e8f0',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {thumbUrl && (
                <img
                  src={thumbUrl}
                  alt={`缩略图 ${slideNum}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: slideNum === currentSlide ? 0.8 : 1,
                  }}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
              )}
              <Text
                style={{
                  position: 'absolute',
                  color: slideNum === currentSlide ? 'white' : '#64748b',
                  fontSize: 12,
                  fontWeight: slideNum === currentSlide ? 600 : 400,
                  textShadow: thumbUrl ? '0 1px 3px rgba(0,0,0,0.8)' : 'none',
                }}
              >
                {slideNum}
              </Text>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
