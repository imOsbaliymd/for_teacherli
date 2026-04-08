import { Card, Typography, Tag, Space, Button, Alert } from 'antd';
import { ClockCircleOutlined, EditOutlined, CheckCircleOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';
import type { Chapter } from '../../types';

const { Title, Text } = Typography;

interface ChapterContentProps {
  chapter: Chapter;
  chapterNumber: number;
  totalChapters: number;
  onPrevious: () => void;
  onNext: () => void;
}

export default function ChapterContent({
  chapter,
  chapterNumber,
  totalChapters,
  onPrevious,
  onNext,
}: ChapterContentProps) {
  return (
    <Card
      style={{
        borderRadius: 16,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
      bodyStyle={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: 24,
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <Space style={{ marginBottom: 12 }}>
          <Tag color="blue">第 {chapterNumber} 节</Tag>
          {chapter.hasExercise && (
            <Tag icon={<EditOutlined />} color="orange">
              动手练习
            </Tag>
          )}
        </Space>
        
        <Title level={3} style={{ margin: '0 0 8px' }}>
          {chapter.title}
        </Title>
        
        <Space>
          <ClockCircleOutlined style={{ color: '#94a3b8' }} />
          <Text type="secondary">预计学习时间：{chapter.duration}</Text>
        </Space>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '0 8px',
        }}
      >
        {chapter.content && (
          <div className="markdown-content">
            <ReactMarkdown
              components={{
                h2: ({ children }) => (
                  <h2 style={{ color: '#1e293b', marginTop: 24, marginBottom: 16 }}>
                    {children}
                  </h2>
                ),
                p: ({ children }) => (
                  <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: 16 }}>
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul style={{ color: '#475569', lineHeight: 1.8, paddingLeft: 24 }}>
                    {children}
                  </ul>
                ),
                li: ({ children }) => (
                  <li style={{ marginBottom: 8 }}>{children}</li>
                ),
                code: ({ children }) => (
                  <code
                    style={{
                      background: '#f1f5f9',
                      padding: '2px 6px',
                      borderRadius: 4,
                      fontFamily: 'monospace',
                      fontSize: 14,
                      color: '#6366f1',
                    }}
                  >
                    {children}
                  </code>
                ),
                blockquote: ({ children }) => (
                  <blockquote
                    style={{
                      borderLeft: '4px solid #6366f1',
                      margin: '16px 0',
                      padding: '12px 16px',
                      background: '#f8fafc',
                      borderRadius: '0 8px 8px 0',
                    }}
                  >
                    {children}
                  </blockquote>
                ),
              }}
            >
              {chapter.content}
            </ReactMarkdown>
          </div>
        )}

        {chapter.hasExercise && (
          <Alert
            message="🌟 动手练习时间"
            description="右侧是代码编辑器，请根据提示完成代码练习。完成后点击运行按钮查看结果！"
            type="info"
            showIcon={false}
            style={{ marginTop: 24, borderRadius: 12 }}
          />
        )}
      </div>

      {/* Navigation */}
      <div
        style={{
          marginTop: 24,
          paddingTop: 24,
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Button
          onClick={onPrevious}
          disabled={chapterNumber <= 1}
          size="large"
        >
          ← 上一节
        </Button>
        
        <Text type="secondary" style={{ alignSelf: 'center' }}>
          {chapterNumber} / {totalChapters}
        </Text>
        
        <Button
          type="primary"
          onClick={onNext}
          disabled={chapterNumber >= totalChapters}
          size="large"
          icon={chapterNumber === totalChapters ? <CheckCircleOutlined /> : undefined}
          style={
            chapterNumber === totalChapters
              ? {
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  border: 'none',
                }
              : {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                }
          }
        >
          {chapterNumber === totalChapters ? '完成课程' : '下一节 →'}
        </Button>
      </div>
    </Card>
  );
}
