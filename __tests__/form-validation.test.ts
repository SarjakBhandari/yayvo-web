import { consumerSchema } from "../app/(auth)/_schema/consumer.schema";
import { retailerSchema } from "../app/(auth)/_schema/retailer.schema";
import { loginSchema } from "../app/(auth)/_schema/login.schema";
import { CreateProductFormSchema } from "../app/retailer/_schemas/product.schema";
import { reviewFormSchema } from "../app/consumer/_schemas/review-form.schema";

describe("frontend form validation", () => {
  it("trims registration text and rejects whitespace-only names", () => {
    const consumer = consumerSchema.safeParse({
      fullName: "   ",
      username: "jane",
      phoneNumber: "+977 9800000000",
      email: " jane@example.com ",
      dob: "",
      gender: "Female",
      country: "Nepal",
      password: "password1",
      confirmPassword: "password1",
    });

    expect(consumer.success).toBe(false);
    expect(
      consumerSchema.parse({
        fullName: " Jane Doe ",
        username: " jane ",
        phoneNumber: "+977 9800000000",
        email: " jane@example.com ",
        dob: "",
        gender: "Female",
        country: " Nepal ",
        password: "password1",
        confirmPassword: "password1",
      }),
    ).toMatchObject({
      fullName: "Jane Doe",
      username: "jane",
      email: "jane@example.com",
      country: "Nepal",
    });
  });

  it("uses the same eight-character password rule on registration", () => {
    const retailer = retailerSchema.safeParse({
      ownerName: "Owner",
      organizationName: "Store",
      email: "owner@example.com",
      username: "store",
      phoneNumber: "12345",
      password: "short",
      confirmPassword: "short",
    });

    expect(retailer.success).toBe(false);
  });

  it("validates login email but only requires a nonempty existing password", () => {
    expect(loginSchema.parse({ email: " user@example.com ", password: "secret" })).toEqual({
      email: "user@example.com",
      password: "secret",
    });
    expect(loginSchema.safeParse({ email: "not-an-email", password: "secret" }).success).toBe(false);
  });

  it("rejects whitespace-only product and review titles", () => {
    expect(
      CreateProductFormSchema.safeParse({ title: " ", description: "", targetSentiment: [] }).success,
    ).toBe(false);
    expect(
      reviewFormSchema.safeParse({ title: " ", description: "", productName: "", sentiments: [] }).success,
    ).toBe(false);
  });
});
