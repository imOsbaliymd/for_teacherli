import { useState, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { Card, Button, Space, Alert, Spin, Typography } from 'antd';
import { PlayCircleOutlined, ReloadOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { usePyodide } from '../../hooks/usePyodide';
import type { PyodideOutput } from '../../types';

const { Text } = Typography;

interface CodeEditorProps {
  initialCode?: string;
  height?: string;
  showOutput?: boolean;
  readOnly?: boolean;
}

export default function CodeEditor({
  initialCode = '# 在这里编写Python代码\nprint("Hello, 小码AI！")',
  height = '400px',
  showOutput = true,
  readOnly = false,
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<PyodideOutput | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const { isLoading, isReady, initPyodide, runPython } = usePyodide();

  const handleRun = useCallback(async () => {
    if (!isReady) {
      await initPyodide();
    }
    
    setIsRunning(true);
    setOutput(null);
    
    const result = await runPython(code);
    setOutput(result);
    setIsRunning(false);
  }, [code, isReady, initPyodide, runPython]);

  const handleReset = useCallback(() => {
    setCode(initialCode);
    setOutput(null);
  }, [initialCode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Editor Card */}
      <Card
        bodyStyle={{ padding: 0 }}
        style={{ borderRadius: 12, overflow: 'hidden', border: '2px solid #e2e8f0' }}
      >
        {/* Toolbar */}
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
              💻 Python 编辑器
            </Text>
            {isLoading && (
              <Space size={4}>
                <Spin size="small" />
                <Text type="secondary" style={{ fontSize: 12 }}>
                  正在加载Python环境...
                </Text>
              </Space>
            )}
            {isReady && (
              <Space size={4}>
                <CheckCircleOutlined style={{ color: '#10b981' }} />
                <Text type="success" style={{ fontSize: 12 }}>
                  就绪
                </Text>
              </Space>
            )}
          </Space>
          
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={handleReset}
              disabled={isRunning}
              size="small"
            >
              重置
            </Button>
            <Button
              type="primary"
              icon={<PlayCircleOutlined />}
              onClick={handleRun}
              loading={isRunning || isLoading}
              disabled={readOnly}
              size="small"
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                border: 'none',
              }}
            >
              {isRunning ? '运行中...' : '运行代码'}
            </Button>
          </Space>
        </div>

        {/* Monaco Editor */}
        <Editor
          height={height}
          language="python"
          value={code}
          onChange={(value) => setCode(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            readOnly: readOnly,
            automaticLayout: true,
            tabSize: 4,
            insertSpaces: true,
            folding: true,
            lineHeight: 22,
            padding: { top: 16, bottom: 16 },
          }}
          theme="vs-light"
          loading={
            <div style={{ padding: 40, textAlign: 'center' }}>
              <Spin />
              <div style={{ marginTop: 12, color: '#64748b' }}>加载编辑器...</div>
            </div>
          }
        />
      </Card>

      {/* Output Panel */}
      {showOutput && output && (
        <Card
          title={
            <Space>
              <span>{output.success ? '📤 运行结果' : '❌ 运行出错'}</span>
            </Space>
          }
          style={{
            borderRadius: 12,
            border: `2px solid ${output.success ? '#10b981' : '#ef4444'}`,
          }}
          headStyle={{
            background: output.success ? '#ecfdf5' : '#fef2f2',
            borderBottom: `1px solid ${output.success ? '#10b981' : '#ef4444'}`,
          }}
        >
          {output.success ? (
            <pre
              style={{
                margin: 0,
                padding: 16,
                background: '#f8fafc',
                borderRadius: 8,
                fontSize: 14,
                lineHeight: 1.6,
                overflow: 'auto',
                maxHeight: 300,
                fontFamily: 'monospace',
              }}
            >
              {output.output || '（无输出）'}
            </pre>
          ) : (
            <Alert
              message="代码执行出错啦"
              description={
                <div>
                  <p>{output.error}</p>
                  {output.output && (
                    <details>
                      <summary style={{ cursor: 'pointer', color: '#64748b' }}>
                        查看部分输出
                      </summary>
                      <pre
                        style={{
                          marginTop: 12,
                          padding: 12,
                          background: '#f1f5f9',
                          borderRadius: 6,
                          fontSize: 12,
                        }}
                      >
                        {output.output}
                      </pre>
                    </details>
                  )}
                </div>
              }
              type="error"
              showIcon
            />
          )}
        </Card>
      )}
    </div>
  );
}
