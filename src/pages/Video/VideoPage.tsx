import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Button, Typography, Card, List, Tag, Space, Progress } from 'antd';
import {
  PlayCircleOutlined,
  PauseCircleOutlined,
  LeftOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  FullscreenOutlined,
  SoundOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import MainLayout from '../../components/Layout/MainLayout';
import { lessons, videoChapters } from '../../data/lessons';

const { Title, Text } = Typography;

export default function VideoPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(0);

  const lesson = lessons.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <MainLayout>
        <div style={{ padding: 48, textAlign: 'center' }}>
          <Title level={3}>视频不存在</Title>
          <Button type="primary" onClick={() => navigate('/')}>
            返回首页
          </Button>
        </div>
      </MainLayout>
    );
  }

  const totalDuration = 67 * 60; // 67 minutes in seconds
  const progress = (currentTime / totalDuration) * 100;

  return (
    <MainLayout>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          padding: '24px 48px',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Button
            type="link"
            icon={<LeftOutlined />}
            onClick={() => navigate(`/lesson/${lessonId}`)}
            style={{ color: 'rgba(255,255,255,0.8)', padding: 0 }}
          >
            返回课程
          </Button>
          <Title level={3} style={{ color: 'white', margin: '8px 0 0' }}>
            <VideoCameraOutlined style={{ marginRight: 12 }} />
            {lesson.title}：{lesson.subtitle} - 试听课回放
          </Title>
        </div>
      </div>

      {/* Video Player */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
        <Row gutter={24}>
          <Col xs={24} lg={16}>
            {/* Video Player UI */}
            <Card
              style={{ borderRadius: 16, overflow: 'hidden' }}
              bodyStyle={{ padding: 0 }}
            >
              {/* Video Area */}
              <div
                style={{
                  aspectRatio: '16/9',
                  background: '#1e293b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                }}
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {/* Play Button Overlay */}
                {!isPlaying && (
                  <div
                    style={{
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(10px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <PlayCircleOutlined style={{ fontSize: 48, color: 'white' }} />
                  </div>
                )}

                {/* Trial Badge */}
                <Tag
                  color="success"
                  style={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    fontSize: 14,
                    padding: '4px 12px',
                  }}
                >
                  免费试听
                </Tag>

                {/* Time Display */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 16,
                    right: 16,
                    background: 'rgba(0,0,0,0.6)',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: 4,
                    fontSize: 14,
                  }}
                >
                  {Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')} / 67:30
                </div>
              </div>

              {/* Controls */}
              <div style={{ padding: 16, background: '#0f172a' }}>
                {/* Progress Bar */}
                <div style={{ marginBottom: 12 }}>
                  <Progress
                    percent={progress}
                    showInfo={false}
                    strokeColor="#f5576c"
                    trailColor="#334155"
                    strokeWidth={6}
                  />
                </div>

                {/* Control Buttons */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Space size={16}>
                    <Button
                      type="text"
                      icon={
                        isPlaying ? (
                          <PauseCircleOutlined style={{ fontSize: 32, color: 'white' }} />
                        ) : (
                          <PlayCircleOutlined style={{ fontSize: 32, color: 'white' }} />
                        )
                      }
                      onClick={() => setIsPlaying(!isPlaying)}
                      style={{ padding: 0, height: 'auto' }}
                    />
                    <Space>
                      <SoundOutlined style={{ color: 'white', fontSize: 20 }} />
                      <div
                        style={{
                          width: 80,
                          height: 4,
                          background: '#334155',
                          borderRadius: 2,
                        }}
                      >
                        <div
                          style={{
                            width: '60%',
                            height: '100%',
                            background: 'white',
                            borderRadius: 2,
                          }}
                        />
                      </div>
                    </Space>
                  </Space>

                  <Button
                    type="text"
                    icon={<FullscreenOutlined style={{ fontSize: 20, color: 'white' }} />}
                    style={{ padding: 0, height: 'auto' }}
                  />
                </div>
              </div>
            </Card>

            {/* Video Info */}
            <Card style={{ marginTop: 24, borderRadius: 16 }}>
              <Title level={4} style={{ margin: 0 }}>
                {lesson.title}：{lesson.subtitle}
              </Title>
              <Space style={{ marginTop: 12 }}>
                <Text type="secondary">讲师：AI编程老师</Text>
                <Text type="secondary">|</Text>
                <Text type="secondary">
                  <ClockCircleOutlined style={{ marginRight: 4 }} />
                  {lesson.duration}
                </Text>
                <Tag color="success">试听课</Tag>
              </Space>
            </Card>
          </Col>

          {/* Chapter List */}
          <Col xs={24} lg={8}>
            <Card
              title="课程章节"
              style={{ borderRadius: 16, height: '100%' }}
              bodyStyle={{ padding: 0 }}
            >
              <List
                dataSource={videoChapters}
                renderItem={(chapter, index) => (
                  <List.Item
                    style={{
                      padding: '16px 24px',
                      cursor: 'pointer',
                      background: currentChapter === index ? '#f8fafc' : 'transparent',
                      borderLeft:
                        currentChapter === index
                          ? '4px solid #f5576c'
                          : '4px solid transparent',
                    }}
                    onClick={() => setCurrentChapter(index)}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Text
                          strong={currentChapter === index}
                          style={{
                            color: currentChapter === index ? '#f5576c' : '#1e293b',
                          }}
                        >
                          {index + 1}. {chapter.title}
                        </Text>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {chapter.duration}
                        </Text>
                      </div>
                      <div style={{ marginTop: 4 }}>
                        {index < currentChapter ? (
                          <Tag icon={<CheckCircleOutlined />} color="success">
                            已观看
                          </Tag>
                        ) : index === currentChapter ? (
                          <Tag color="processing">
                            正在播放
                          </Tag>
                        ) : null}
                      </div>
                    </div>
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </MainLayout>
  );
}
