// utils/testData.ts
export const userData = {
  validUser: {
    email: "e38@yopmail.com",password: "Test@123"
  },
  // invalidUser: {
  //   email: "wrong",
  //   password: "wrong123"
  // },
  //  invalidEmails: [
  //   { email: "", password: "Test@123" },
  //   { email: " ", password: "Test@123" },
  //   { email: "testgmail.com", password: "Test@123" },
  //   { email: "test@@gmail.com", password: "Test@123" },
  //   { email: "@gmail.com", password: "Test@123" },
  //   { email: "test@", password: "Test@123" },
  //   { email: ".first@gmail.com", password: "Test@123" },
  //   { email: "last.@gmail.com", password: "Test@123" },
  //   { email: "test..email@gmail.com", password: "Test@123" },
  //   { email: "test@gmail", password: "Test@123" },
  //   { email: "test@gmail.c", password: "Test@123" },
  //   { email: "test@gmail,com", password: "Test@123" },
  //   { email: "t€st@gmail.com", password: "Test@123" }
  // ],
  //  invalidPasswords: [
  //   { email: "test@gmail.com", password: "short1@" },        // less than 8
  //   { email: "test@gmail.com", password: "VeryLong@12345" }, // more than 12
  //   { email: "test@gmail.com", password: "test@123" },       // no uppercase
  //   { email: "test@gmail.com", password: "TEST@123" },       // no lowercase
  //   { email: "test@gmail.com", password: "Test@@@@@" },      // no digit
  //   { email: "test@gmail.com", password: "Test1234" },       // no special char
  //   { email: "test@gmail.com", password: "" }
  // ],

  // emptyUser: {
  //   email: "",
  //   password: ""
  // }
};

// Utils/randomData.ts

export function randomUser() {
  const num = Math.floor(Math.random() * 10000);

  return {
    name: `TestUser${num}`,
    email: `test${num}@yopmail.com`,
    mobile: `98${Math.floor(10000000 + Math.random() * 89999999)}`,
    password: 'Test@123',
    address: 'Surat Gujarat'
  };
}