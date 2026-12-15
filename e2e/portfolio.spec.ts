import {test,expect} from "@playwright/test";
test("portfolio sections, navigation, skills and motion controls",async({page},testInfo)=>{
  const errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading",{level:1})).toContainText("Building");
  await expect(page.locator("[data-render-state]")).toHaveAttribute("data-render-state",/ready|fallback/,{timeout:30000});
  await expect(page.getByRole("button",{name:"Knot",exact:true})).toHaveAttribute("aria-pressed","true");
  await page.getByRole("button",{name:"Orbit",exact:true}).click();
  await expect(page.getByRole("button",{name:"Orbit",exact:true})).toHaveAttribute("aria-pressed","true");
  await page.getByRole("button",{name:"Pause animations"}).click();
  await expect(page.getByRole("button",{name:"Resume animations"})).toBeVisible();
  await page.getByRole("button",{name:"Change accent to ice blue"}).click();
  await expect(page.locator("html")).toHaveAttribute("data-accent","ice");
  if(testInfo.project.name==="mobile"){
    await page.getByRole("button",{name:"Open navigation"}).click();
    await page.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Skills"}).click();
    await expect(page.getByRole("button",{name:"Open navigation"})).toBeVisible();
  }else await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Skills"}).click();
  await expect(page).toHaveURL(/#skills$/);
  await page.getByRole("button",{name:/3D & motion/}).click();
  await expect(page.getByText("React Three Fiber",{exact:true})).toBeVisible();
  await page.getByRole("link",{name:"Read case study: AXIOM"}).click();
  await expect(page).toHaveURL(/projects\/axiom$/);
  await expect(page.getByRole("heading",{level:1})).toContainText("AXIOM");
  await expect(page.getByRole("link",{name:"All projects"})).toBeVisible();
  expect(errors).toEqual([]);
});
test("contact validation and preview mode",async({page,context})=>{
  await context.grantPermissions(["clipboard-read","clipboard-write"]);
  await page.goto("/#contact");
  await expect(page.getByRole("button",{name:"Copy message"})).toBeEnabled();
  await page.getByRole("button",{name:"Copy message"}).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Subject",{exact:true}).fill("Portfolio enquiry");
  await page.getByLabel("Your message").fill("I would like to discuss a project with you.");
  await page.getByRole("button",{name:"Copy message"}).click();
  await expect(page.getByRole("status")).toContainText(/Message copied|Select and copy/);
});
test("responsive layout has no horizontal overflow",async({page})=>{
  await page.goto("/");
  const {width,scrollWidth}=await page.evaluate(()=>({width:window.innerWidth,scrollWidth:document.documentElement.scrollWidth}));
  expect(scrollWidth).toBeLessThanOrEqual(width+1);
});
test("contact API validates input and reports missing delivery config",async({request})=>{
  const status=await request.get("/api/contact");expect(await status.json()).toEqual({enabled:false});
  const invalid=await request.post("/api/contact",{data:{name:"A"}});expect(invalid.status()).toBe(400);
  const valid=await request.post("/api/contact",{data:{name:"Test Person",email:"test@example.com",subject:"Hello",message:"This is a valid enquiry.",website:""}});
  expect(valid.status()).toBe(503);
});
test("reduced-motion preference and WebGL fallback",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,type:string,...args:unknown[]){
      if(type==="webgl2")return null;
      // Preserve all other context types.
      return Reflect.apply(original,this,[type,...args]);
    } as typeof original;
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion","paused");
  await expect(page.locator("[data-render-state]")).toHaveAttribute("data-render-state","fallback");
  await expect(page.getByRole("button",{name:"Motion minimized by system preference"})).toBeDisabled();
  await page.getByRole("button",{name:"Orbit",exact:true}).click();
  await expect(page.getByRole("button",{name:"Orbit",exact:true})).toHaveAttribute("aria-pressed","true");
});
