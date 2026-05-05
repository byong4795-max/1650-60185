let video;
let faceMesh;
let faces = [];

function setup() {
  createCanvas(windowWidth, windowHeight);

  video = createCapture(VIDEO, function () {
    console.log("camera started");
  });

  video.size(640, 480);
  video.hide();

  // ✅ 初始化 FaceMesh
  faceMesh = ml5.facemesh(video, () => {
    console.log("FaceMesh ready");
  });

  // ✅ 接收臉部資料
  faceMesh.on("predict", (results) => {
    faces = results;
  });

  video.elt.onloadeddata = () => {
    console.log("VIDEO READY");
  };

  video.elt.onerror = (err) => {
    console.log("CAMERA ERROR", err);
  };
}

function draw() {
  background(0);

  let boxW = 640;
  let boxH = 480;

  let x = (width - boxW) / 2;
  let y = (height - boxH) / 2;

  // 畫框
  stroke(255);
  noFill();
  rect(x, y, boxW, boxH);

  // 顯示鏡頭
  image(video, x, y, boxW, boxH);

  // 👉 畫臉部描邊
  drawFace(x, y);

  // 文字
  fill(255);
  noStroke();
  textSize(20);
  textAlign(CENTER, CENTER);
  text("414730050 曹苡萱", width / 2, y - 20);
}

function drawFace(offsetX, offsetY) {
  if (faces.length > 0) {
    let face = faces[0];
    let keypoints = face.scaledMesh;

    stroke(0, 255, 150);
    strokeWeight(1.5);
    noFill();

    // 👉 全臉輪廓（直接畫所有點）
    beginShape();
    for (let i = 0; i < keypoints.length; i++) {
      let [x, y] = keypoints[i];
      vertex(x + offsetX, y + offsetY);
    }
    endShape(CLOSE);

    // 👉 畫眼睛、嘴巴、鼻子（用點）
    for (let i = 0; i < keypoints.length; i++) {
      let [x, y] = keypoints[i];

      stroke(255, 100, 200);
      strokeWeight(2);
      point(x + offsetX, y + offsetY);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}