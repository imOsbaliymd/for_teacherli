import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Typography, Space, Tag, Card, List, Tooltip, Alert, Tabs } from 'antd';
import {
  PlayCircleOutlined,
  LeftOutlined,
  BookOutlined,
  CodeOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  CopyOutlined,
  CheckCircleOutlined,
  ReloadOutlined,
  BulbOutlined,
} from '@ant-design/icons';
import Editor from '@monaco-editor/react';
import MainLayout from '../../components/Layout/MainLayout';
import { usePyodide } from '../../hooks/usePyodide';
import { lessons } from '../../data/lessons';
import type { PyodideOutput } from '../../types';

const { Title, Text } = Typography;

export default function EditorPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [output, setOutput] = useState<PyodideOutput | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [activeTab, setActiveTab] = useState('hint');
  const { isLoading, isReady, initPyodide, runPython } = usePyodide();

  const lesson = lessons.find((l) => l.id === lessonId);
  const chapters = lesson?.chapters || [];

  // 获取所有包含代码的章节
  const codeChapters = chapters.filter((ch) => ch.code);

  useEffect(() => {
    // 初始化时空代码
    setCode('# 在这里编写你的Python代码\n# 点击右侧"代码提醒"查看参考代码\n\nprint("Hello, 小码AI！")');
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

  const handleRun = async () => {
    if (!isReady) {
      await initPyodide();
    }
    setIsRunning(true);
    setOutput(null);
    const result = await runPython(code);
    setOutput(result);
    setIsRunning(false);
  };

  const handleCopyCode = (codeToCopy: string) => {
    navigator.clipboard.writeText(codeToCopy);
  };

  const handleLoadCode = (codeToLoad: string) => {
    setCode(codeToLoad);
  };

  return (
    <MainLayout>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          padding: '16px 24px',
        }}
      >
        <div style={{ maxWidth: '100%', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Space>
              <Button
                type="link"
                icon={<LeftOutlined />}
                onClick={() => navigate(`/lesson/${lessonId}`)}
                style={{ color: 'rgba(255,255,255,0.9)', padding: 0 }}
              >
                返回课程复习
              </Button>
              <Text style={{ color: 'rgba(255,255,255,0.5)' }}>|</Text>
              <Space>
                <CodeOutlined style={{ color: 'white', fontSize: 20 }} />
                <Title level={4} style={{ color: 'white', margin: 0 }}>
                  代码编辑器
                </Title>
              </Space>
              <Tag color="success" style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white' }}>
                {lesson.title}
              </Tag>
            </Space>

            <Space>
              <Button
                icon={showHint ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                onClick={() => setShowHint(!showHint)}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  color: 'white',
                }}
              >
                {showHint ? '隐藏代码提醒' : '显示代码提醒'}
              </Button>
              <Button
                type="primary"
                icon={<PlayCircleOutlined />}
                onClick={handleRun}
                loading={isRunning || isLoading}
                size="large"
                style={{
                  background: 'white',
                  color: '#10b981',
                  border: 'none',
                  fontWeight: 600,
                }}
              >
                {isRunning ? '运行中...' : '运行代码'}
              </Button>
            </Space>
          </div>
        </div>
      </div>

      {/* Main Editor Area */}
      <div style={{ display: 'flex', height: 'calc(100vh - 140px)' }}>
        {/* Left: Code Editor (Full Width or with Hint Panel) */}
        <div
          style={{
            flex: showHint ? 1.5 : 1,
            display: 'flex',
            flexDirection: 'column',
            borderRight: '1px solid #e2e8f0',
          }}
        >
          {/* Editor Toolbar */}
          <div
            style={{
              padding: '12px 16px',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Space>
              <Text strong style={{ color: '#64748b' }}>
                <CodeOutlined style={{ marginRight: 8 }} />
                main.py
              </Text>
              {isLoading && <Text type="secondary" style={{ fontSize: 12 }}>加载Python环境中...</Text>}
              {isReady && (
                <Tag icon={<CheckCircleOutlined />} color="success" style={{ fontSize: 12 }}>
                  Python就绪
                </Tag>
              )}
            </Space>
            <Space>
              <Tooltip title="重置代码">
                <Button
                  icon={<ReloadOutlined />}
                  size="small"
                  onClick={() => setCode('# 在这里编写你的Python代码\n\nprint("Hello, 小码AI！")')}
                >
                  重置
                </Button>
              </Tooltip>
            </Space>
          </div>

          {/* Monaco Editor */}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <Editor
              height="100%"
              language="python"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                minimap: { enabled: true },
                fontSize: 14,
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                insertSpaces: true,
                folding: true,
                lineHeight: 22,
                padding: { top: 16, bottom: 16 },
              }}
              theme="vs-light"
            />
          </div>

          {/* Output Panel */}
          {output && (
            <div
              style={{
                height: 200,
                borderTop: `2px solid ${output.success ? '#10b981' : '#ef4444'}`,
                background: output.success ? '#f0fdf4' : '#fef2f2',
                overflow: 'auto',
              }}
            >
              <div
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid #e2e8f0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text strong style={{ color: output.success ? '#059669' : '#dc2626' }}>
                  {output.success ? '📤 运行结果' : '❌ 运行出错'}
                </Text>
                <Button type="text" size="small" onClick={() => setOutput(null)}>
                  关闭
                </Button>
              </div>
              <div style={{ padding: 16 }}>
                {output.success ? (
                  <pre
                    style={{
                      margin: 0,
                      fontFamily: 'monospace',
                      fontSize: 14,
                      lineHeight: 1.6,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}
                  >
                    {output.output}
                  </pre>
                ) : (
                  <Alert
                    message={output.error}
                    type="error"
                    showIcon
                    style={{ border: 'none', background: 'transparent' }}
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right: Hint Panel */}
        {showHint && (
          <div
            style={{
              width: 450,
              background: '#f8fafc',
              borderLeft: '1px solid #e2e8f0',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              style={{ height: '100%' }}
              items={[
                {
                  key: 'hint',
                  label: (
                    <Space>
                      <BulbOutlined />
                      代码提醒
                    </Space>
                  ),
                  children: (
                    <div
                      style={{
                        padding: 16,
                        overflowY: 'auto',
                        height: 'calc(100vh - 200px)',
                      }}
                    >
                      <Alert
                        message="💡 使用提示"
                        description="点击下方的「加载到编辑器」按钮，可以将参考代码复制到编辑器中。你也可以直接复制代码片段。"
                        type="info"
                        showIcon={false}
                        style={{ marginBottom: 16 }}
                      />

                      <List
                        dataSource={codeChapters}
                        renderItem={(chapter) => (
                          <Card
                            key={chapter.id}
                            size="small"
                            title={chapter.title}
                            style={{ marginBottom: 12 }}
                            extra={
                              <Space>
                                <Tooltip title="复制代码">
                                  <Button
                                    icon={<CopyOutlined />}
                                    size="small"
                                    onClick={() => handleCopyCode(chapter.code || '')}
                                  />
                                </Tooltip>
                                <Button
                                  type="primary"
                                  size="small"
                                  onClick={() => handleLoadCode(chapter.code || '')}
                                >
                                  加载到编辑器
                                </Button>
                              </Space>
                            }
                          >
                            <pre
                              style={{
                                margin: 0,
                                padding: 12,
                                background: '#1e293b',
                                color: '#e2e8f0',
                                borderRadius: 8,
                                fontSize: 12,
                                lineHeight: 1.5,
                                overflow: 'auto',
                                maxHeight: 200,
                              }}
                            >
                              {chapter.code}
                            </pre>
                          </Card>
                        )}
                      />
                    </div>
                  ),
                },
                {
                  key: 'chapters',
                  label: (
                    <Space>
                      <BookOutlined />
                      课程章节
                    </Space>
                  ),
                  children: (
                    <div
                      style={{
                        padding: 16,
                        overflowY: 'auto',
                        height: 'calc(100vh - 200px)',
                      }}
                    >
                      <List
                        dataSource={chapters}
                        renderItem={(chapter, index) => (
                          <List.Item
                            style={{
                              padding: 12,
                              background: chapter.code ? '#f0fdf4' : 'transparent',
                              borderRadius: 8,
                              marginBottom: 8,
                              cursor: chapter.code ? 'pointer' : 'default',
                              border: chapter.code ? '1px solid #86efac' : '1px solid transparent',
                            }}
                            onClick={() => {
                              if (chapter.code) {
                                handleLoadCode(chapter.code);
                              }
                            }}
                          >
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text strong>
                                  {index + 1}. {chapter.title}
                                </Text>
                                {chapter.code && (
                                  <Tag color="success" style={{ fontSize: 11 }}>
                                    有代码
                                  </Tag>
                                )}
                              </div>
                              <Text type="secondary" style={{ fontSize: 12 }}>
                                {chapter.duration}
                              </Text>
                            </div>
                          </List.Item>
                        )}
                      />
                    </div>
                  ),
                },
              ]}
            />
          </div>
        )}
      </div>
    </MainLayout>
  );
}
