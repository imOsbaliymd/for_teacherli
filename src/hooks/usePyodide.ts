import { useState, useRef, useCallback } from 'react';
import type { PyodideOutput } from '../types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PyodideInstance = any;

export function usePyodide() {
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const pyodideRef = useRef<PyodideInstance | null>(null);

  const initPyodide = useCallback(async () => {
    if (pyodideRef.current) return;

    setIsLoading(true);
    setLoadError(null);
    try {
      const { loadPyodide } = await import('pyodide');
      const pyodide = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/',
      });

      // 预装常用包
      await pyodide.loadPackage(['numpy', 'matplotlib']);

      // 初始化 matplotlib 使用非交互后端
      await pyodide.runPythonAsync(`
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import sys
from io import StringIO
`);

      pyodideRef.current = pyodide;
      setIsReady(true);
    } catch (error) {
      console.error('Pyodide 加载失败:', error);
      setLoadError('Python 环境加载失败，请检查网络连接后刷新重试');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const runPython = useCallback(async (code: string): Promise<PyodideOutput> => {
    if (!pyodideRef.current) {
      await initPyodide();
    }

    if (!pyodideRef.current) {
      return {
        success: false,
        error: 'Python 环境未就绪，请等待加载完成后重试',
      };
    }

    try {
      // 将用户代码设为全局变量，避免字符串转义问题
      pyodideRef.current.globals.set('_user_code', code);

      // 用 Python 的 StringIO 捕获 stdout/stderr
      await pyodideRef.current.runPythonAsync(`
import sys, traceback
from io import StringIO

_output_buf = StringIO()
_old_stdout = sys.stdout
_old_stderr = sys.stderr
sys.stdout = _output_buf
sys.stderr = _output_buf

_exec_error = None
try:
    exec(_user_code, {})
except Exception as _e:
    _exec_error = traceback.format_exc()

sys.stdout = _old_stdout
sys.stderr = _old_stderr

_text_output = _output_buf.getvalue()

# 捕获 matplotlib 图像
_img_base64 = ''
try:
    import matplotlib.pyplot as plt
    if plt.get_fignums():
        import io as _io, base64
        _fig_buf = _io.BytesIO()
        plt.savefig(_fig_buf, format='png', bbox_inches='tight', dpi=100)
        _fig_buf.seek(0)
        _img_base64 = base64.b64encode(_fig_buf.read()).decode('utf-8')
        plt.close('all')
except Exception:
    pass
`);

      const textOutput: string = pyodideRef.current.globals.get('_text_output') ?? '';
      const imgBase64: string = pyodideRef.current.globals.get('_img_base64') ?? '';
      const execError: string | null = pyodideRef.current.globals.get('_exec_error');

      if (execError) {
        return {
          success: false,
          error: translateError(execError),
          output: textOutput || undefined,
        };
      }

      return {
        success: true,
        output: textOutput || '代码执行成功！（无输出）',
        image: imgBase64 || undefined,
      };
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      return {
        success: false,
        error: translateError(msg),
      };
    }
  }, [initPyodide]);

  return { isLoading, isReady, loadError, initPyodide, runPython };
}

function translateError(msg: string): string {
  if (msg.includes('ModuleNotFoundError')) return `找不到需要的模块，暂不支持该库\n\n${msg}`;
  if (msg.includes('SyntaxError')) return `代码语法错误，请检查代码格式\n\n${msg}`;
  if (msg.includes('NameError')) return `使用了未定义的变量\n\n${msg}`;
  if (msg.includes('IndentationError')) return `缩进错误，Python 对缩进要求很严格\n\n${msg}`;
  return msg;
}
