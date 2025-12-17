import express from "express";
import chalk from "chalk";
import figlet from "figlet";
import gradient from "gradient-string";
import chalkAnimation from "chalk-animation";

const app = express();
// 환경 변수 PORT가 없으면 3000번 포트를 사용합니다.
const port = process.env.PORT || 3000;

// 🌈 메인 페이지 라우트
app.get("/", (req, res) => {
  const version = process.env.APP_VERSION || "1.0.0";
  
  res.send(`
    <html>
      <head>
        <title>Deployment Status</title>
        <style>
          body { font-family: sans-serif; text-align: center; margin-top: 100px; background-color: #f4f4f4; }
          .container { border: 5px solid #0078D4; padding: 40px; border-radius: 15px; display: inline-block; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
          h1 { color: #0078D4; font-size: 2.5em; }
          .message { font-size: 1.5em; color: #28a745; margin-bottom: 20px; }
          .version { font-size: 1.1em; color: #6c757d; }
          .helm-aks { margin-top: 15px; font-weight: bold; color: #dc3545; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🚀 배포 성공!</h1>
          <div class="message">✨ Node.js App Deployed Successfully >_< ✨</div>
          <div class="version">Running Version: <strong>${version}</strong></div>
          <div class="helm-aks">Powered by Helm & AKS</div>
        </div>
      </body>
    </html>
  `);
});

// 🌟 서버 실행 시 콘솔 출력
app.listen(port, "0.0.0.0", () => {
  console.clear();
  
  // figlet으로 만든 텍스트에 무지개 애니메이션 적용
  const titleText = figlet.textSync("WEB APP", { horizontalLayout: "default" });
  const rainbow = chalkAnimation.rainbow(titleText);
  rainbow.start();

  // 1초 후 애니메이션 종료 및 서버 정보 출력
  setTimeout(() => {
    rainbow.stop();
    console.log(gradient.pastel(`\n🚀 Server is running at http://localhost:${port}`));
    console.log(chalk.yellowBright("✨ Ready for AKS Deployment ✨"));
  }, 1500);
});