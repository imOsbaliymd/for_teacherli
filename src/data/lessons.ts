import type { Lesson, Demo } from '../types';

export const lessons: Lesson[] = [
  {
    id: 'lesson-5-1',
    title: '第5课（上）',
    subtitle: '调用AI实现人脸识别 - 人脸检测',
    status: 'trial',
    description: '使用PyTorch和深度学习，完成人脸检测的小项目（试听课上）',
    duration: '45分钟',
    pptFile: '第5课（5-1）：调用AI实现人脸识别.pptx',
    slideCount: 9,
    chapters: [
      {
        id: 'ch-0',
        title: '课程导入',
        duration: '5分钟',
        content: `## 什么是「人脸检测」？什么是「人脸识别」？

- **人脸检测（Face Detection）**：
  在一张图片里，找到「哪里有脸」，用一个个小框框框出来。
  👉 只回答："这里有一张脸 / 这里没有脸"。

- **人脸识别（Face Recognition）**：
  在已经知道「哪里有脸」的前提下，进一步判断：
  👉 "这张脸是谁？是我们认识的人吗？"

一个简单的类比：
- 人脸检测：在一张班级合影里，找到所有「人」的位置。
- 人脸识别：在这些人里，分辨出"张三、李四、王五"。`,
      },
      {
        id: 'ch-1',
        title: '环境准备',
        duration: '10分钟',
        content: `## 基础导入与设备检测

首先，我们需要导入必要的库，并检查是否有GPU可用。`,
        code: `# 导入必要的库
import torch
from torchvision import transforms
from PIL import Image
import matplotlib.pyplot as plt
import numpy as np

# 从 facenet_pytorch 导入 MTCNN 和 InceptionResnetV1
from facenet_pytorch import MTCNN, InceptionResnetV1

# 打印 PyTorch 版本
print("PyTorch 版本：", torch.__version__)
print("是否可用 GPU：", torch.cuda.is_available())

# 设置设备（优先使用GPU）
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print("当前设备：", device)`,
      },
      {
        id: 'ch-2',
        title: '初始化模型',
        duration: '10分钟',
        content: `## 初始化人脸检测和识别模型

MTCNN 是一个强大的人脸检测模型，FaceNet 用于提取人脸特征。`,
        code: `# 人脸检测 + 对齐模型（MTCNN）
mtcnn = MTCNN(
    image_size=160,   # 输出人脸大小（160x160）
    margin=20,        # 在检测框基础上向外扩一点
    keep_all=True,    # 返回图片中的所有人脸
    device=device
)

# 人脸特征模型（FaceNet：InceptionResnetV1）
facenet = InceptionResnetV1(pretrained='vggface2').eval().to(device)

print("MTCNN 与 FaceNet 模型已加载完成。")`,
      },
      {
        id: 'ch-3',
        title: '读取图片',
        duration: '5分钟',
        content: `## 读取一张示例合照图片并显示`,
        code: `# 图片路径（请确保图片存在）
img_path = "data/images/group1.jpg"

# 使用 Image.open 打开图片，并转换为 RGB 格式
img = Image.open(img_path).convert("RGB")

# 显示图片
plt.figure(figsize=(12, 8))
plt.imshow(img)
plt.axis("off")
plt.show()`,
      },
      {
        id: 'ch-4',
        title: '动手练习1：人脸检测',
        duration: '15分钟',
        content: `## 使用 MTCNN 做人脸检测

### 🌟【动手练习 1】

请补全下面函数中的 **TODO 部分**：

- 使用 \`Rectangle((x1, y1), w, h, ...)\` 创建矩形
- 使用 \`ax.text(x1, y1, score_text, ...)\` 写上置信度

> 小提示：
> - \`boxes\` 的每一行是 \`[x1, y1, x2, y2]\`
> - 宽度 \`w = x2 - x1\`，高度 \`h = y2 - y1\``,
        code: `from matplotlib.patches import Rectangle

# 使用 mtcnn.detect 检测人脸
boxes, probs = mtcnn.detect(img)

print("检测到的人脸数量：", 0 if boxes is None else len(boxes))
if boxes is not None and len(boxes) > 0:
    print("第 1 张人脸框坐标：", boxes[0])
    print("第 1 张人脸置信度：", probs[0])

# 定义画框函数
def plot_face_boxes_on_image(image_pil, boxes, probs=None):
    """
    在图片上画出人脸框
    """
    plt.figure(figsize=(12, 8))
    plt.imshow(image_pil)
    ax = plt.gca()
    
    if boxes is None or len(boxes) == 0:
        plt.title("没有检测到人脸")
        plt.axis("off")
        plt.show()
        return
    
    for i, box in enumerate(boxes):
        x1, y1, x2, y2 = box
        w = x2 - x1
        h = y2 - y1
        
        # === TODO: 请补全代码 ===
        # 1. 创建矩形对象
        rect = Rectangle(
            (x1, y1),   # 左上角坐标
            w,          # 宽度
            h,          # 高度
            fill=False,
            linewidth=2,
            edgecolor="red"
        )
        ax.add_patch(rect)
        
        # 2. 写上置信度
        if probs is not None:
            score_text = f"{probs[i]:.2f}"
            ax.text(
                x1,           # x 坐标
                y1 - 5,       # y 坐标（稍微往上一点）
                score_text,   # 文本内容
                color="yellow",
                fontsize=8,
                backgroundcolor="black"
            )
        # === TODO 结束 ===
    
    plt.axis("off")
    plt.show()

# 调用函数显示结果
plot_face_boxes_on_image(img, boxes, probs)`,
        hasExercise: true,
      },
    ],
  },
  {
    id: 'lesson-5-2',
    title: '第5课（下）',
    subtitle: '调用AI实现人脸识别 - 人脸识别',
    status: 'trial',
    description: '使用PyTorch和深度学习，完成人脸识别的小项目（试听课下）',
    duration: '45分钟',
    pptFile: '第5课（5-2）：调用AI实现人脸识别.pptx',
    slideCount: 9,
    chapters: [
      {
        id: 'ch-5',
        title: '动手练习2：置信度阈值',
        duration: '15分钟',
        content: `## 调节"置信度阈值"：越严谨还是越"大胆"？

MTCNN 会给每个框一个置信度 \`prob\`（0~1）。
我们可以设置一个阈值，比如 0.9：

- \`prob >= 0.9\` -> 我非常肯定这是脸，保留
- \`prob < 0.9\` -> 不是很确定，丢掉

### 🌟【动手练习 2】

观察不同阈值下：
- 框的数量会发生什么变化？
- 框的"质量"会发生什么变化？`,
        code: `import numpy as np

def detect_faces_with_threshold(image_pil, prob_threshold=0.9):
    """
    用 MTCNN 检测人脸，并且只保留置信度 >= prob_threshold 的框
    """
    boxes, probs = mtcnn.detect(image_pil)
    if boxes is None:
        return None, None
    
    # 转换为 numpy 数组
    probs = np.array(probs)
    boxes = np.array(boxes)
    
    # 根据阈值过滤
    mask = probs >= prob_threshold
    return boxes[mask], probs[mask]

# TODO：修改这个阈值，观察效果变化
# 可以尝试：0.95, 0.9, 0.85, 0.75, 0.65, 0.5
threshold = 0.9

boxes_high, probs_high = detect_faces_with_threshold(img, prob_threshold=threshold)
print(f"阈值 = {threshold} 时，保留的人脸数量：", 
      0 if boxes_high is None else len(boxes_high))

plot_face_boxes_on_image(img, boxes_high, probs_high)

# 思考：
# - 当阈值非常高（例如 0.99）时会怎样？
# - 当阈值很低（例如 0.3）时又会怎样？
# - 实际项目里，应该如何在"漏检"和"误检"之间做平衡？`,
        hasExercise: true,
      },
      {
        id: 'ch-6',
        title: '人脸识别原理',
        duration: '15分钟',
        content: `## 人脸识别原理

将人脸转换为特征向量，通过比较向量相似度来判断是否为同一个人。`,
        code: `# 提取人脸特征
def get_face_embedding(face_img):
    """
    获取人脸的特征向量（embedding）
    """
    # 预处理
    face_tensor = transforms.ToTensor()(face_img).unsqueeze(0).to(device)
    
    # 使用 FaceNet 提取特征
    with torch.no_grad():
        embedding = facenet(face_tensor)
    
    return embedding.cpu().numpy()

# 测试：提取第一张人脸的特征
if boxes is not None and len(boxes) > 0:
    # 裁剪第一张人脸
    x1, y1, x2, y2 = boxes[0].astype(int)
    face = img.crop((x1, y1, x2, y2))
    
    # 提取特征
    embedding = get_face_embedding(face)
    print(f"人脸特征向量维度：{embedding.shape}")
    print(f"特征向量前5个值：{embedding[0][:5]}")`,
      },
      {
        id: 'ch-7',
        title: '人脸比对',
        duration: '10分钟',
        content: `## 人脸比对

计算两个人脸特征向量的相似度。`,
        code: `import numpy as np

def compare_faces(embedding1, embedding2):
    """
    比较两张人脸的相似度
    返回：距离（越小越相似）和相似度分数
    """
    # 计算欧氏距离
    distance = np.linalg.norm(embedding1 - embedding2)
    
    # 转换为相似度分数（0-1，越接近1越相似）
    similarity = 1 / (1 + distance)
    
    return distance, similarity

# 示例：比较两张人脸
if boxes is not None and len(boxes) >= 2:
    # 提取两张人脸
    face1 = img.crop(tuple(boxes[0].astype(int)))
    face2 = img.crop(tuple(boxes[1].astype(int)))
    
    emb1 = get_face_embedding(face1)
    emb2 = get_face_embedding(face2)
    
    distance, similarity = compare_faces(emb1, emb2)
    print(f"人脸距离：{distance:.4f}")
    print(f"相似度：{similarity:.4f}")
    print(f"是否为同一人：{'是' if similarity > 0.6 else '否'}")`,
      },
      {
        id: 'ch-8',
        title: '课程总结',
        duration: '5分钟',
        content: `## 本课程总结 🎉

今天我们学习了：

1. **人脸检测**：使用MTCNN检测图片中的人脸位置
2. **置信度阈值**：调节检测的严格程度
3. **人脸识别**：将人脸转换为特征向量
4. **人脸比对**：通过向量相似度判断是否为同一人

### 下节课预告
继续探索更多AI应用，如表情识别、年龄估计等！

继续加油！💪`,
      },
    ],
  },
  {
    id: 'lesson-1',
    title: '第1课',
    subtitle: 'Python基础入门',
    status: 'locked',
    description: '从零开始学习Python编程基础',
    duration: '60分钟',
  },
  {
    id: 'lesson-2',
    title: '第2课',
    subtitle: '图像处理基础',
    status: 'locked',
    description: '学习使用PIL和OpenCV处理图像',
    duration: '75分钟',
  },
  {
    id: 'lesson-3',
    title: '第3课',
    subtitle: '神经网络初探',
    status: 'locked',
    description: '了解神经网络的基本原理',
    duration: '80分钟',
  },
  {
    id: 'lesson-4',
    title: '第4课',
    subtitle: '卷积神经网络',
    status: 'locked',
    description: '深入学习CNN的工作原理',
    duration: '90分钟',
  },
];

export const demos: Demo[] = [
  {
    id: 'demo-1',
    title: '人脸识别小侦探',
    description: '上传照片，AI帮你找出所有人脸！',
    icon: '🔍',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    id: 'demo-2',
    title: '表情识别大师',
    description: '识别开心、惊讶、生气等各种表情',
    icon: '😊',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    id: 'demo-3',
    title: '手写数字识别',
    description: '画一个数字，让AI猜猜是什么',
    icon: '✏️',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  },
  {
    id: 'demo-4',
    title: '图像风格迁移',
    description: '把照片变成油画或卡通风格',
    icon: '🎨',
    color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },
];

export const videoChapters = [
  { id: 'v-1', title: '课程介绍与目标', time: '00:00', duration: '03:30' },
  { id: 'v-2', title: '什么是人脸检测', time: '03:30', duration: '05:30' },
  { id: 'v-3', title: 'MTCNN模型介绍', time: '09:00', duration: '08:20' },
  { id: 'v-4', title: '环境准备与库导入', time: '17:20', duration: '10:00' },
  { id: 'v-5', title: '动手实践：检测人脸', time: '27:20', duration: '12:00' },
  { id: 'v-6', title: '动手实践：画人脸框', time: '39:20', duration: '15:00' },
  { id: 'v-7', title: '置信度阈值调节', time: '54:20', duration: '10:00' },
  { id: 'v-8', title: '课程总结与作业', time: '64:20', duration: '03:10' },
];
