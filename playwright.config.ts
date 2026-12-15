import {defineConfig,devices} from "@playwright/test";
export default defineConfig({
  testDir:"./e2e",
  fullyParallel:false,
  workers:1,
  reporter:"list",
  timeout:45000,
  use:{
    baseURL:"http://127.0.0.1:3000",
    trace:"retain-on-failure",
    launchOptions:process.env.CHROMIUM_EXECUTABLE?{
      executablePath:process.env.CHROMIUM_EXECUTABLE,
      args:["--no-sandbox","--disable-dev-shm-usage","--use-angle=swiftshader","--enable-unsafe-swiftshader"]
    }:{args:["--use-angle=swiftshader","--enable-unsafe-swiftshader"]},
  },
  projects:[
    {name:"desktop",use:{...devices["Desktop Chrome"],viewport:{width:1440,height:900}}},
    {name:"mobile",use:{...devices["Pixel 7"],viewport:{width:393,height:852}}},
  ],
  webServer:{command:"npm run start -- -p 3000 -H 127.0.0.1",url:"http://127.0.0.1:3000",reuseExistingServer:!process.env.CI,timeout:30000},
});
