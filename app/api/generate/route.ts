import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import sharp from 'sharp';

const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY!;
const MAX_RETRIES = 30; // 最多轮询 30 次 (60秒)
const POLL_INTERVAL = 2000; // 每 2 秒轮询一次
const USE_VERCEL_BLOB = process.env.BLOB_READ_WRITE_TOKEN ? true : false;

interface DashScopeGenerationResponse {
  output: {
    task_id: string;
    task_status: string;
  };
  request_id: string;
}

interface DashScopeTaskResponse {
  output: {
    task_id: string;
    task_status: string;
    results?: Array<{
      url: string;
    }>;
    code?: string;
    message?: string;
  };
  request_id: string;
}

export async function POST(request: NextRequest) {
  try {
    // Step 1: 接收并上传文件到 Vercel Blob
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const styleIndex = parseInt(formData.get('styleIndex') as string) || 2; // 默认二次元

    if (!file) {
      return NextResponse.json(
        { error: '未提供文件' },
        { status: 400 }
      );
    }

    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { error: '请上传图片文件' },
        { status: 400 }
      );
    }

    console.log('选择的风格索引:', styleIndex);

    let blobUrl: string;
    let imageBase64: string;

    // 获取图片数据并压缩
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // 压缩图片到合理大小
    // 可调节参数：maxSize (最大尺寸), quality (质量 1-100)
    const maxSize = 1536; // 提高到 1536px，更高清！
    const quality = 85;    // 提高质量到 85%
    
    console.log('原始图片大小:', buffer.length, 'bytes');
    const compressedBuffer = await sharp(buffer)
      .resize(maxSize, maxSize, { 
        fit: 'inside',
        withoutEnlargement: true 
      })
      .jpeg({ quality })
      .toBuffer();
    console.log('压缩后大小:', compressedBuffer.length, 'bytes');
    
    // 转换为 Base64
    imageBase64 = `data:image/jpeg;base64,${compressedBuffer.toString('base64')}`;
    console.log('Base64 长度:', imageBase64.length);

    if (USE_VERCEL_BLOB) {
      // 使用 Vercel Blob 保存原图（用于前端显示）
      console.log('上传原图到 Vercel Blob:', file.name);
      const { put } = await import('@vercel/blob');
      const blob = await put(file.name, buffer, {
        access: 'public',
        addRandomSuffix: true,
      });
      blobUrl = blob.url;
      console.log('Blob URL:', blobUrl);
    } else {
      // 使用本地存储
      console.log('使用本地存储:', file.name);
      
      // 确保 public/uploads 目录存在
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      try {
        await mkdir(uploadsDir, { recursive: true });
      } catch (err) {
        // 目录可能已存在
      }

      // 生成唯一文件名
      const timestamp = Date.now();
      const fileName = `${timestamp}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const filePath = path.join(uploadsDir, fileName);

      // 保存原图文件
      await writeFile(filePath, buffer);

      // 返回本地 URL（用于前端显示）
      blobUrl = `/uploads/${fileName}`;
      
      // 转换为完整 URL
      const protocol = request.headers.get('x-forwarded-proto') || 'http';
      const host = request.headers.get('host') || 'localhost:3000';
      blobUrl = `${protocol}://${host}${blobUrl}`;
      console.log('本地图片 URL:', blobUrl);
    }

    // Step 2: 调用阿里云 DashScope API 创建异步任务
    // 使用压缩后的 Base64 图片避免下载超时
    const styleNames = ['复古漫画', '3D童话', '二次元', '小清新', '未来科技', '国画古风', '将军百战', '炫彩卡通', '清雅国风', '喜迎新年'];
    console.log(`调用阿里云 API，风格：${styleNames[styleIndex] || '未知'}（索引 ${styleIndex}）`);
    const generateResponse = await fetch(
      'https://dashscope.aliyuncs.com/api/v1/services/aigc/image-generation/generation',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${DASHSCOPE_API_KEY}`,
          'Content-Type': 'application/json',
          'X-DashScope-Async': 'enable', // 启用异步模式
        },
        body: JSON.stringify({
          model: 'wanx-style-repaint-v1',
          input: {
            image_url: imageBase64, // 使用压缩后的 Base64
            style_index: styleIndex, // 用户选择的风格
          },
          parameters: {},
        }),
      }
    );

    if (!generateResponse.ok) {
      const errorText = await generateResponse.text();
      console.error('DashScope API 错误:', errorText);
      return NextResponse.json(
        { error: 'AI 服务调用失败', details: errorText },
        { status: 500 }
      );
    }

    const generateData: DashScopeGenerationResponse = await generateResponse.json();
    const taskId = generateData.output.task_id;
    console.log('任务 ID:', taskId);

    // Step 3: 轮询任务状态
    const startTime = Date.now();
    let retries = 0;

    while (retries < MAX_RETRIES) {
      // 检查超时 (60秒)
      if (Date.now() - startTime > 60000) {
        return NextResponse.json(
          { error: '任务超时，请稍后重试' },
          { status: 408 }
        );
      }

      // 等待 2 秒
      await new Promise(resolve => setTimeout(resolve, POLL_INTERVAL));

      // 查询任务状态
      const taskResponse = await fetch(
        `https://dashscope.aliyuncs.com/api/v1/tasks/${taskId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${DASHSCOPE_API_KEY}`,
          },
        }
      );

      if (!taskResponse.ok) {
        const errorText = await taskResponse.text();
        console.error('查询任务状态失败:', errorText);
        return NextResponse.json(
          { error: '查询任务状态失败', details: errorText },
          { status: 500 }
        );
      }

      const taskData: DashScopeTaskResponse = await taskResponse.json();
      const status = taskData.output.task_status;

      console.log(`轮询 ${retries + 1}/${MAX_RETRIES}, 状态: ${status}`);

      if (status === 'SUCCEEDED') {
        // 任务成功，返回生成的图片 URL
        const resultUrl = taskData.output.results?.[0]?.url;
        if (!resultUrl) {
          return NextResponse.json(
            { error: '未获取到生成结果' },
            { status: 500 }
          );
        }

        console.log('生成成功:', resultUrl);
        return NextResponse.json({
          success: true,
          originalUrl: blobUrl,
          resultUrl: resultUrl,
        });
      } else if (status === 'FAILED') {
        // 任务失败
        return NextResponse.json(
          {
            error: '生成失败',
            code: taskData.output.code,
            message: taskData.output.message,
          },
          { status: 500 }
        );
      }

      // 状态为 PENDING 或 RUNNING，继续轮询
      retries++;
    }

    // 超过最大重试次数
    return NextResponse.json(
      { error: '任务超时，请稍后重试' },
      { status: 408 }
    );

  } catch (error) {
    console.error('服务器错误:', error);
    return NextResponse.json(
      { error: '服务器内部错误', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

