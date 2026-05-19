let hands;
let detections = [];
let capture;

function setup() {
  createCanvas(640, 480);
  
  // 初始化 p5 攝影機
  capture = createCapture(VIDEO);
  capture.size(640, 480);
  capture.hide();

  // 初始化 MediaPipe Hands
  hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
  });

  hands.setOptions({
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5
  });

  // 當偵測到結果時更新變數
  hands.onResults((results) => {
    detections = results.multiHandLandmarks;
  });

  // 啟動 MediaPipe 相機輔助工具
  const camera = new Camera(capture.elt, {
    onFrame: async () => {
      await hands.send({ image: capture.elt });
    },
    width: 640,
    height: 480
  });
  camera.start();
}

function draw() {
  // 鏡像處理：讓操作更像照鏡子
  translate(width, 0);
  scale(-1, 1);
  
  // 繪製背景影像
  image(capture, 0, 0, width, height);

  // 繪製偵測到的手部關節
  if (detections && detections.length > 0) {
    fill(0, 255, 0);
    noStroke();
    for (const hand of detections) {
      for (const landmark of hand) {
        // 將 0.0-1.0 的座標轉換為畫布像素座標
        ellipse(landmark.x * width, landmark.y * height, 10, 10);
      }
    }
  }
}
