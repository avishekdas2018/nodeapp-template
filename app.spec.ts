import app from "./src/app";
import { calculasteDiscount } from "./src/utils";
import request from "supertest";
describe("App", () => {
  it("should return correct discount", () => {
    const discount = calculasteDiscount(100, 20);
    expect(discount).toBe(20);
  });

  it("should return statuscode 200", async () => {
    const response = await request(app).get("/").send();
    expect(response.statusCode).toBe(200);
  });
});
