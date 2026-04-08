import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Row, Col, Button, Typography, Space, Tag, Card, List, Progress, Tabs } from 'antd';
import {
  PlayCircleOutlined,
  VideoCameraOutlined,
  LeftOutlined,
  ClockCircleOutlined,
  BookOutlined,
  CodeOutlined,
  FilePptOutlined,
  SoundOutlined,
  FullscreenOutlined,
  EditOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import MainLayout from '../../components/Layout/MainLayout';
import PPTPlayer from '../../components/CoursePlayer/PPTPlayer';
import { lessons, videoChapters } from '../../data/lessons';

const { Title, Text } = Typography;

type ViewMode = 'review' | 'editor';

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>('review');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentVideoChapter, setCurrentVideoChapter] = useState(0);

  const lesson = lessons.find((l) => l.id === lessonId);
  const chapters = lesson?.chapters || [];

  useEffect(() => {
    setViewMode('review');
  }, [lessonId]);

  if (!lesson) {
    return (
      <MainLayout>
        <div style={{ padding: 48, textAlign: 'center' }}>
          <Title level={3}>课程不存在</Title>
          <Button type="primary" onClick={() => navigate('/')}>
            返回首页
          </Button>
        </div>
      </MainLayout>
    );
  }

  // 复习模式：显示课程内容和视频
  if (viewMode === 'review') {
    return (
      <MainLayout>
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '24px 48px',
          }}
        >
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <Button
                type="link"
                icon={<LeftOutlined />}
                onClick={() => navigate('/')}
                style={{ color: 'rgba(255,255,255,0.8)', padding: 0 }}
              >
                返回首页
              </Button>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <Space>
                    <BookOutlined style={{ color: 'white', fontSize: 24 }} />
                    <Title level={3} style={{ color: 'white', margin: 0 }}>
                      {lesson.title}：{lesson.subtitle}
                    </Title>
                    {lesson.status === 'trial' && (
                      <Tag color="success" style={{ marginLeft: 8 }}>
                        免费试听
                      </Tag>
                    )}
                  </Space>
                  <Space style={{ marginTop: 8 }}>
                    <ClockCircleOutlined style={{ color: 'rgba(255,255,255,0.7)' }} />
                    <Text style={{ color: 'rgba(255,255,255,0.7)' }}>
                      总时长：{lesson.duration}
                    </Text>
                  </Space>
                </div>
              </div>
            </Space>
          </div>
        </div>

        {/* Review Mode Content */}
        <div style={{ padding: 24, maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={24}>
            {/* Left: PPT Course Content */}
            <Col xs={24} lg={14}>
              <Tabs
                defaultActiveKey="ppt"
                items={[
                  {
                    key: 'ppt',
                    label: (
                      <Space>
                        <FilePptOutlined style={{ color: '#d946ef' }} />
                        PPT课件
                      </Space>
                    ),
                    children: (
                      <PPTPlayer
                        title={lesson.title}
                        subtitle={lesson.subtitle}
                        lessonId={lesson.id}
                        totalSlides={lesson.slideCount ?? 1}
                        pptxFilePath={lesson.pptFile ? `/${lesson.pptFile}` : undefined}
                      />
                    ),
                  },
                  {
                    key: 'outline',
                    label: (
                      <Space>
                        <BookOutlined style={{ color: '#6366f1' }} />
                        课程大纲
                      </Space>
                    ),
                    children: (
                      <Card style={{ borderRadius: 16 }}>
                        <List
                          dataSource={chapters}
                          renderItem={(chapter, index) => (
                            <List.Item>
                              <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <Text strong>
                                    {index + 1}. {chapter.title}
                                  </Text>
                                  <Text type="secondary">{chapter.duration}</Text>
                                </div>
                                {chapter.hasExercise && (
                                  <Tag color="orange" style={{ marginTop: 8 }}>
                                    <EditOutlined /> 动手练习
                                  </Tag>
                                )}
                              </div>
                            </List.Item>
                          )}
                        />
                      </Card>
                    ),
                  },
                ]}
              />

              {/* Enter Editor Button */}
              <Card
                style={{
                  borderRadius: 16,
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  border: 'none',
                }}
                bodyStyle={{ padding: 32 }}
              >
                <div style={{ textAlign: 'center', color: 'white' }}>
                  <CodeOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                  <Title level={3} style={{ color: 'white', margin: 0 }}>
                    准备好写代码了吗？
                  </Title>
                  <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, display: 'block', marginTop: 12 }}>
                    进入独立代码编辑器，开始动手实践
                  </Text>
                  <Button
                    type="primary"
                    size="large"
                    icon={<ArrowRightOutlined />}
                    onClick={() => setViewMode('editor')}
                    style={{
                      marginTop: 24,
                      height: 48,
                      padding: '0 48px',
                      fontSize: 18,
                      borderRadius: 24,
                      background: 'white',
                      color: '#10b981',
                      border: 'none',
                      fontWeight: 600,
                    }}
                  >
                    进入代码编辑器
                  </Button>
                </div>
              </Card>
            </Col>

            {/* Right: Video Playback */}
            <Col xs={24} lg={10}>
              <Card
                title={
                  <Space>
                    <VideoCameraOutlined style={{ color: '#f5576c' }} />
                    <span>视频回放</span>
                  </Space>
                }
                style={{ borderRadius: 16 }}
              >
                {/* Video Player UI */}
                <div
                  style={{
                    aspectRatio: '16/9',
                    background: '#1e293b',
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    cursor: 'pointer',
                    marginBottom: 16,
                  }}
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {!isPlaying && (
                    <div
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(10px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <PlayCircleOutlined style={{ fontSize: 28, color: 'white' }} />
                    </div>
                  )}
                  <Tag
                    color="success"
                    style={{ position: 'absolute', top: 12, left: 12 }}
                  >
                    试听课
                  </Tag>
                </div>

                {/* Video Controls */}
                <div style={{ marginBottom: 16 }}>
                  <Progress percent={30} showInfo={false} strokeColor="#f5576c" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                    <Space>
                      <Button
                        type="text"
                        icon={isPlaying ? <SoundOutlined /> : <PlayCircleOutlined />}
                        onClick={() => setIsPlaying(!isPlaying)}
                      />
                    </Space>
                    <Button type="text" icon={<FullscreenOutlined />} />
                  </div>
                </div>

                {/* Chapter List */}
                <List
                  size="small"
                  dataSource={videoChapters}
                  renderItem={(chapter, index) => (
                    <List.Item
                      style={{
                        cursor: 'pointer',
                        background: currentVideoChapter === index ? '#f8fafc' : 'transparent',
                        borderLeft: currentVideoChapter === index ? '3px solid #f5576c' : '3px solid transparent',
                        paddingLeft: 12,
                      }}
                      onClick={() => setCurrentVideoChapter(index)}
                    >
                      <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between' }}>
                        <Text strong={currentVideoChapter === index}>
                          {index + 1}. {chapter.title}
                        </Text>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {chapter.duration}
                        </Text>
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

  // 编辑器模式：跳转到独立编辑器页面
  if (viewMode === 'editor') {
    navigate(`/editor/${lessonId}`);
    return null;
  }

  return null;
}
