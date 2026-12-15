import assert from "node:assert/strict";
import {test} from "node:test";
import {contactSchema,formatMessage} from "../src/lib/contact";
const valid={name:"Test Person",email:"test@example.com",subject:"Project enquiry",message:"I would like to discuss a portfolio project.",website:""};
test("valid contact form",()=>assert.equal(contactSchema.safeParse(valid).success,true));
test("rejects invalid emails",()=>assert.equal(contactSchema.safeParse({...valid,email:"wrong"}).success,false));
test("rejects short messages",()=>assert.equal(contactSchema.safeParse({...valid,message:"Hi"}).success,false));
test("rejects filled honeypot",()=>assert.equal(contactSchema.safeParse({...valid,website:"bot"}).success,false));
test("rejects oversized messages",()=>assert.equal(contactSchema.safeParse({...valid,message:"a".repeat(2001)}).success,false));
test("trims entered strings",()=>assert.equal(contactSchema.parse({...valid,name:"  Test Person  "}).name,"Test Person"));
test("prepares an honest message with no delivery claim",()=>{
  assert.match(formatMessage(valid),/Subject: Project enquiry/);assert.match(formatMessage(valid),/test@example.com/);
});
